import React, { useEffect, useRef } from 'react';
import { SKILLS } from '../data/portfolioData';
import { prefersReducedMotion } from '../lib/motion';

interface Node { name: string; hub: number; root: boolean; p: number[]; x: number; y: number; z: number }

/** Skills as a slowly turning constellation. Hovering a hub lights what hangs off it. */
export function Graph() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext('2d')!;
    const still = prefersReducedMotion();
    const hubs = Object.keys(SKILLS);
    const total = hubs.length + Object.values(SKILLS).flat().length;
    const nodes: Node[] = [];
    const home = [[-0.75, 0.05, 0.4], [0.15, -0.65, -0.4], [0.75, 0.1, 0.35], [-0.05, 0.65, -0.35]];
    let k = 0;
    hubs.forEach((hub, h) => {
      nodes.push({ name: hub, hub: h, root: true, p: home[h], x: 0, y: 0, z: 0 });
      SKILLS[hub].forEach((name) => {
        const y = 1 - (2 * (k + 0.5)) / (total - hubs.length), a = k++ * 2.4, r = Math.sqrt(1 - y * y);
        const s = [Math.cos(a) * r, y, Math.sin(a) * r];
        nodes.push({ name, hub: h, root: false, p: s.map((v, i) => v * 0.6 + home[h][i] * 0.5), x: 0, y: 0, z: 0 });
      });
    });
    const dust = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random()]);
    let raf = 0, turn = 0.4, speed = 1, pointer: { x: number; y: number } | null = null;

    const draw = () => {
      const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) { el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const ink = getComputedStyle(el).color;
      ctx.fillStyle = ctx.strokeStyle = ink;
      const rx = w * 0.36, ry = h * 0.4, c = Math.cos(turn), s = Math.sin(turn);
      for (const n of nodes) {
        const x = n.p[0] * c + n.p[2] * s;
        n.z = n.p[2] * c - n.p[0] * s;
        n.x = w / 2 + x * rx; n.y = h / 2 + n.p[1] * ry;
      }
      let lit = -1, best = 70;
      if (pointer) for (const n of nodes) { const d = Math.hypot(n.x - pointer.x, n.y - pointer.y); if (d < best) { best = d; lit = n.hub; } }
      for (const d of dust) { ctx.globalAlpha = 0.15 + d[2] * 0.3; ctx.fillRect(((d[0] + turn * 0.01 * (1 + d[2])) % 1) * w, d[1] * h, 1.5, 1.5); }
      const roots = nodes.filter((n) => n.root);
      ctx.lineWidth = 1;
      for (const n of nodes) {
        for (const r of roots) {
          if (n === r || (!n.root && n.hub !== r.hub)) continue;
          ctx.globalAlpha = lit === r.hub && !n.root ? 0.7 : lit >= 0 ? 0.05 : n.root ? 0.06 : 0.2;
          ctx.beginPath(); ctx.moveTo(r.x, r.y);
          ctx.quadraticCurveTo((r.x + n.x) / 2, (r.y + n.y) / 2 - 24, n.x, n.y);
          ctx.stroke();
        }
      }
      const tight = w < 600;
      ctx.textAlign = 'center';
      for (const n of [...nodes].sort((a, b) => a.z - b.z)) {
        const on = lit < 0 || lit === n.hub;
        ctx.globalAlpha = (n.root ? 1 : 0.35 + (n.z + 1) * 0.3) * (on ? 1 : 0.2);
        ctx.beginPath(); ctx.arc(n.x, n.y, n.root ? 6 : 3, 0, 7); ctx.fill();
        if (!n.root && tight && lit !== n.hub) continue;
        ctx.font = n.root ? '600 16px "TikTok Sans Variable", sans-serif' : '400 12px "TikTok Sans Variable", sans-serif';
        ctx.fillText(n.name, n.x, n.y + (n.root ? 24 : 17));
      }
      ctx.globalAlpha = 1;
    };
    const tick = () => { speed += ((pointer ? 0.15 : 1) - speed) * 0.06; turn += 0.0022 * speed; draw(); raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; if (still) draw(); };
    const leave = () => { pointer = null; if (still) draw(); };
    const observer = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { if (still) draw(); else tick(); } });
    observer.observe(el);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerdown', move);
    el.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move); el.removeEventListener('pointerleave', leave); };
  }, []);

  return (
    <section className="block graph" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <h2 id="skills-title" className="sr-only">Skills</h2>
      <canvas ref={ref} aria-hidden="true" />
      <ul className="sr-only">{Object.entries(SKILLS).map(([hub, list]) => <li key={hub}>{hub}: {list.join(', ')}</li>)}</ul>
    </section>
  );
}
