import React, { useEffect, useRef } from 'react';
import { DUR, gsap, hasFinePointer, prefersReducedMotion } from '../lib/motion';

/** A marker that trails the real cursor and names what a target does (data-cursor="Open case"). */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const x = gsap.quickTo(el, 'x', { duration: DUR.base, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: DUR.base, ease: 'power3' });
    const label = el.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      if (!el.classList.contains('is-on')) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        el.classList.add('is-on');
      }
      x(e.clientX);
      y(e.clientY);
      const text = (e.target as Element).closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? '';
      if (text) label.textContent = text;
      el.classList.toggle('is-label', !!text);
    };
    const leave = () => el.classList.remove('is-on');
    const hide = () => el.classList.remove('is-label');
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('click', hide);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('click', hide);
      document.documentElement.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(el);
    };
  }, []);

  return <div className="cursor" ref={ref} aria-hidden="true"><span /></div>;
}
