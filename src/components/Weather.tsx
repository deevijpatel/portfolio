import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const SCENES = ['clouds', 'sun', 'rain'];

/** The sky behind the hero: clouds, then sun, then rain. */
export function Weather() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState(0);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || prefersReducedMotion()) return;
    const id = window.setInterval(() => setScene((s) => (s + 1) % SCENES.length), 9000);
    return () => clearInterval(id);
  }, [seen]);

  useEffect(() => {
    if (SCENES[scene] !== 'rain' || !seen) return;
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const { width: w, height: h } = el.getBoundingClientRect();
    el.width = w; el.height = h;
    ctx.strokeStyle = getComputedStyle(el).color;
    const drops = Array.from({ length: Math.round(w / 12) }, () => ({ x: Math.random() * w, y: Math.random() * h, l: 6 + Math.random() * 10, v: 5 + Math.random() * 6 }));
    let raf = requestAnimationFrame(function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (const d of drops) {
        d.y += d.v; d.x -= d.v * 0.08;
        if (d.y > h) { d.y = -20; d.x = Math.random() * w * 1.1; }
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * 0.08, d.y + d.l);
      }
      ctx.stroke();
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [scene, seen]);

  return (
    <div className={`weather weather--${SCENES[scene]}`} ref={root} aria-hidden="true" data-paused={!seen}>
      <div className="weather__sky" /><div className="weather__sun" />
      <div className="weather__clouds">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</div>
      <canvas className="weather__rain" ref={canvas} />
    </div>
  );
}
