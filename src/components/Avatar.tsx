import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/** A line portrait drawn after the photo. The eyes follow the pointer. */
export function Avatar() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, d / 220);
      el.style.setProperty('--ex', `${(dx / d) * reach * 5}px`);
      el.style.setProperty('--ey', `${(dy / d) * reach * 4}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <svg className="avatar" ref={ref} viewBox="0 0 400 410" role="img" aria-label="Line drawing of Deevij Patel">
      <path className="av-coat" d="M18 408c4-62 18-92 58-106l78-28h92l78 28c40 14 54 44 58 106" />
      <path className="av-skin" d="M166 232v46l34 42 34-42v-46z" />
      <path className="av-shirt" d="m156 268 44 52 44-52 22 24-48 116h-36l-48-116z" />
      <path className="av-shirt" d="m158 266-12 28 30 36 24-20zM242 266l12 28-30 36-24-20z" />
      <path className="av-coat" d="m140 280-34 24 22 20-16 16 72 68M260 280l34 24-22 20 16 16-72 68" />
      <path className="av-line" d="M72 408c-2-28 0-44 6-60M328 408c2-28 0-44-6-60" />
      <circle className="av-line av-dotted" cx="200" cy="348" r="2" />
      <ellipse className="av-skin" cx="106" cy="160" rx="14" ry="24" /><ellipse className="av-skin" cx="294" cy="160" rx="14" ry="24" />
      <path className="av-skin" d="M114 112c0-30 30-56 86-56s86 26 86 56v56c0 52-38 90-86 90s-86-38-86-90z" />
      <path className="av-hair" d="M110 152c-10-34-16-68 2-92 8-12 20-14 28-20 22-18 60-28 98-18 32 8 54 30 56 64 2 22-2 44-6 66-6-14-8-32-10-46-12-6-22-16-28-26-32 10-84 10-112-2-8 14-18 24-24 40z" />
      <path className="av-shade" d="M122 196c8 38 40 60 78 60s70-22 78-60c-12 20-22 24-34 22-14-6-28-8-44-8s-30 2-44 8c-12 2-22-2-34-22z" />
      <path className="av-brow" d="M136 124c10-8 28-9 42-3M222 121c14-6 32-5 42 3" />
      <circle className="av-lens" cx="158" cy="156" r="31" /><circle className="av-lens" cx="242" cy="156" r="31" />
      <path className="av-line" d="M189 151c7-6 15-6 22 0M127 152l-13-5M273 152l13-5" />
      <g className="av-eyes"><circle cx="158" cy="156" r="9" /><circle cx="242" cy="156" r="9" /></g>
      <path className="av-line" d="M202 168c-2 12-10 18-8 24 2 5 9 5 14 3" />
      <path className="av-line av-mouth" d="M176 226c14 10 34 10 48 0" />
    </svg>
  );
}
