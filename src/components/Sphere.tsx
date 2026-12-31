import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const COUNT = 1000;
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** One dot for each of the first thousand patients, turning. The pointer tilts it. */
export function Sphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext('2d')!;
    const still = prefersReducedMotion();
    let raf = 0, turn = 0, tilt = 0.3, aim = 0.3, spin = 0.005;
    const draw = () => {
      const s = el.clientWidth, dpr = Math.min(devicePixelRatio, 2);
      if (el.width !== s * dpr) el.width = el.height = s * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, s, s);
      ctx.fillStyle = getComputedStyle(el).color;
      const [ct, st, cx, sx] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
      for (const [x, y, z] of POINTS) {
        const x1 = x * ct + z * st, z1 = z * ct - x * st;
        const y1 = y * cx - z1 * sx, z2 = z1 * cx + y * sx;
        ctx.globalAlpha = 0.12 + (z2 + 1) * 0.44;
        const r = 0.6 + (z2 + 1) * 0.75;
        ctx.fillRect(s / 2 + x1 * s * 0.46, s / 2 + y1 * s * 0.46, r, r);
      }
    };
    const tick = () => { turn += spin; spin += (0.005 - spin) * 0.03; tilt += (aim - tilt) * 0.06; draw(); raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); aim = ((e.clientY - r.top) / r.height - 0.5) * 1.6; spin = ((e.clientX - r.left) / r.width - 0.5) * 0.07; };
    const observer = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { if (still) draw(); else tick(); } });
    observer.observe(el);
    if (!still) el.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); el.removeEventListener('pointermove', move); };
  }, []);

  return <canvas className="sphere" ref={ref} role="img" aria-label="A sphere of one thousand dots, one for each patient." />;
}
