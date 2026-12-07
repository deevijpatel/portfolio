export type Form = 'numbers' | 'people' | 'execution';
export const FORMS: Form[] = ['numbers', 'people', 'execution'];

interface Target { x: number; y: number; a: number }
interface Numeral {
  x: number; y: number; vx: number; vy: number;
  a: number; digit: number;
  target: Target; next: Target | null; at: number;
  sx: number; sy: number;
}

const FONT = '"IBM Plex Mono", ui-monospace, monospace';
const REACH = 110;

/** Paints a form in a unit square. Alpha becomes the tone of the numeral in that cell. */
function paint(ctx: CanvasRenderingContext2D, form: Form) {
  const tone = (a: number) => { ctx.fillStyle = ctx.strokeStyle = `rgba(0,0,0,${a})`; };
  if (form === 'numbers') {
    [0.2, 0.31, 0.27, 0.46, 0.41, 0.66, 0.92].forEach((h, i) => {
      tone(i === 6 ? 1 : 0.38 + i * 0.07);
      ctx.fillRect(0.02 + i * 0.14, 0.98 - h, 0.105, h);
    });
    return;
  }
  if (form === 'people') {
    const person = (x: number, head: number, r: number, body: number, rx: number) => {
      ctx.beginPath(); ctx.arc(x, head, r, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, 0.98, rx, 0.98 - body, 0, Math.PI, 0); ctx.fill();
    };
    tone(0.42);
    person(0.16, 0.43, 0.095, 0.57, 0.16);
    person(0.84, 0.43, 0.095, 0.57, 0.16);
    ctx.globalCompositeOperation = 'destination-out';
    tone(1);
    person(0.5, 0.25, 0.19, 0.45, 0.33);
    ctx.globalCompositeOperation = 'source-over';
    person(0.5, 0.25, 0.155, 0.49, 0.29);
    return;
  }
  tone(1);
  ctx.lineWidth = 0.15;
  ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(0.3, 0.14); ctx.lineTo(0.86, 0.14); ctx.lineTo(0.86, 0.7); ctx.stroke();
  tone(0.55);
  ctx.beginPath(); ctx.moveTo(0.08, 0.92); ctx.lineTo(0.76, 0.24); ctx.stroke();
}

/** A field of numerals that assembles into a form, yields to the pointer, and sleeps when still. */
export class NumeralField {
  private ctx: CanvasRenderingContext2D;
  private numerals: Numeral[] = [];
  private forms = {} as Record<Form, Target[]>;
  private form: Form = 'numbers';
  private w = 0; private h = 0; private dpr = 1;
  private cellW = 8; private cellH = 11;
  private atlas = document.createElement('canvas');
  private raf = 0; private last = 0;
  private visible = true;
  private scatter = 0;
  private pointer: { x: number; y: number } | null = null;

  constructor(private canvas: HTMLCanvasElement, private still: boolean) {
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    document.fonts.load(`500 12px ${FONT}`).then(() => this.recolor(), () => {});
  }

  destroy() { cancelAnimationFrame(this.raf); this.raf = 0; this.visible = false; }

  setVisible(visible: boolean) { this.visible = visible; if (visible) this.wake(); }
  setScatter(amount: number) { if (!this.still && amount !== this.scatter) { this.scatter = amount; this.wake(); } }

  /** Position in client coordinates, or null when the pointer leaves. */
  setPointer(client: { x: number; y: number } | null) {
    if (this.still) return;
    if (client) {
      const r = this.canvas.getBoundingClientRect();
      client = { x: client.x - r.left, y: client.y - r.top };
    }
    if (!client && !this.pointer) return;
    this.pointer = client;
    this.wake();
  }

  setForm(form: Form) {
    this.form = form;
    const now = performance.now();
    this.numerals.forEach((n, i) => {
      n.next = this.forms[form][i];
      n.at = now + Math.random() * 380;
    });
    if (this.still) this.settle(); else this.wake();
  }

  recolor() {
    const ink = getComputedStyle(this.canvas).color;
    const gw = Math.ceil(this.cellW * this.dpr), gh = Math.ceil(this.cellH * this.dpr);
    this.atlas.width = gw * 10; this.atlas.height = gh * 2;
    const a = this.atlas.getContext('2d')!;
    a.font = `500 ${gh * 0.98}px ${FONT}`;
    a.textAlign = 'center'; a.textBaseline = 'middle';
    [ink, '#0a0a0a'].forEach((color, row) => {
      a.fillStyle = color;
      for (let d = 0; d < 10; d++) a.fillText(String(d), gw * (d + 0.5), gh * (row + 0.54));
    });
    if (this.still) this.draw(); else this.wake();
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || (r.width === this.w && r.height === this.h)) return;
    const first = !this.w;
    this.w = r.width; this.h = r.height;
    this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = this.w * this.dpr; this.canvas.height = this.h * this.dpr;

    const narrow = this.w < 900;
    const size = narrow ? Math.min(this.w * 0.82, this.h * 0.28) : Math.min(this.w * 0.42, this.h * 0.54);
    const left = narrow ? (this.w - size) / 2 : this.w * 0.93 - size;
    const top = narrow ? this.h * 0.36 : this.h * 0.1;
    this.cellH = Math.max(8, Math.min(13, size / 42));
    this.cellW = this.cellH * 0.72;

    for (const form of FORMS) this.forms[form] = this.sample(form, left, top, size);
    const loose = narrow ? 12 : 45;
    const count = Math.max(...FORMS.map((f) => this.forms[f].length)) + loose;
    for (const form of FORMS) {
      const shape = this.forms[form];
      const used = shape.length;
      // A little loose change drifts around the form; the rest waits unseen behind it.
      while (shape.length < count) {
        const spare = shape[shape.length % used];
        shape.push(shape.length - used < loose
          ? { x: left - size * 0.1 + Math.random() * size * 1.2, y: top - size * 0.08 + Math.random() * size * 1.16, a: 0.14 }
          : { ...spare, a: 0 });
      }
    }
    const now = performance.now();
    this.numerals = this.forms[this.form].map((target, i) => {
      const old = this.numerals[i];
      return {
        x: old?.x ?? target.x + (Math.random() - 0.5) * this.w * 0.5,
        y: old?.y ?? -Math.random() * this.h * 0.9,
        vx: 0, vy: 0, a: old?.a ?? 0, digit: (Math.random() * 10) | 0,
        target: first ? { ...target, y: -40 - Math.random() * this.h * 0.5, a: 0 } : target,
        next: target, at: first ? now + 150 + Math.random() * 900 : now,
        sx: Math.random() - 0.5, sy: Math.random() - 0.5,
      };
    });
    this.recolor();
    if (this.still) this.settle();
  }

  private sample(form: Form, left: number, top: number, size: number): Target[] {
    const cols = Math.floor(size / this.cellW), rows = Math.floor(size / this.cellH);
    const c = document.createElement('canvas');
    c.width = cols; c.height = rows;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.scale(cols, rows);
    paint(ctx, form);
    const px = ctx.getImageData(0, 0, cols, rows).data;
    const out: Target[] = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const a = px[(y * cols + x) * 4 + 3] / 255;
      if (a > 0.25) out.push({ x: left + x * this.cellW, y: top + y * this.cellH, a });
    }
    for (let i = out.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  private settle() {
    for (const n of this.numerals) {
      if (n.next) n.target = n.next;
      n.next = null; n.x = n.target.x; n.y = n.target.y; n.a = n.target.a;
    }
    this.draw();
  }

  private wake() {
    if (this.still || this.raf || !this.visible) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const dt = Math.max(0.2, Math.min((now - this.last) / 16.67, 2));
    this.last = now;
    const damp = Math.pow(0.8, dt);
    const s = this.scatter;
    let energy = 0;
    for (const n of this.numerals) {
      if (n.next) {
        energy = 1;
        if (now >= n.at) { n.target = n.next; n.next = null; }
      }
      const tx = n.target.x + n.sx * s * this.w * 1.1;
      const ty = n.target.y + n.sy * s * this.h * 0.9 + s * this.h * 0.15;
      n.vx += (tx - n.x) * 0.042 * dt;
      n.vy += (ty - n.y) * 0.042 * dt;
      if (this.pointer) {
        const dx = n.x - this.pointer.x, dy = n.y - this.pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < REACH && d > 0.1) {
          const f = ((1 - d / REACH) ** 2 * 5 * dt) / d;
          n.vx += dx * f; n.vy += dy * f;
          if (Math.random() < 0.06) n.digit = (Math.random() * 10) | 0;
        }
      }
      n.vx *= damp; n.vy *= damp;
      n.x += n.vx * dt; n.y += n.vy * dt;
      n.a += (n.target.a * (1 - s * 0.75) - n.a) * Math.min(1, 0.09 * dt);
      const speed = Math.abs(n.vx) + Math.abs(n.vy);
      if (speed > 4 && Math.random() < 0.08) n.digit = (Math.random() * 10) | 0;
      energy = Math.max(energy, speed, Math.abs(tx - n.x) * 0.1);
    }
    this.draw();
    const awake = this.visible && energy > 0.06;
    this.raf = awake ? requestAnimationFrame(this.tick) : 0;
  };

  private draw() {
    const { ctx, dpr, cellW, cellH } = this;
    const gw = this.atlas.width / 10, gh = this.atlas.height / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.fillStyle = '#adfa1d';
    for (const n of this.numerals) {
      if (n.a < 0.02 || n.y < -20 || n.y > this.h + 20) continue;
      const lit = this.pointer !== null && Math.hypot(n.x - this.pointer.x, n.y - this.pointer.y) < REACH * 0.95 && n.a > 0.2;
      ctx.globalAlpha = lit ? 1 : n.a;
      if (lit) ctx.fillRect(n.x, n.y, cellW, cellH);
      ctx.drawImage(this.atlas, n.digit * gw, lit ? gh : 0, gw, gh, n.x, n.y, cellW, cellH);
    }
    ctx.globalAlpha = 1;
  }
}
