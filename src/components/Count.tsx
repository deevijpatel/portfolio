import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

/** A figure such as "₹2L+" or "9.01" whose number runs up when first seen. */
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const match = value.match(/[0-9.]+/);
    if (!match || prefersReducedMotion()) return;
    const decimals = match[0].split('.')[1]?.length ?? 0;
    const state = { n: 0 };
    let tween: gsap.core.Tween | undefined;
    const render = () => { el.textContent = value.replace(match[0], state.n.toFixed(decimals)); };
    render();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      tween = gsap.to(state, { n: Number(match[0]), duration: 1.6, ease: 'power3.out', onUpdate: render });
    }, { rootMargin: '0px 0px -10% 0px' });
    observer.observe(el);
    return () => { observer.disconnect(); tween?.kill(); el.textContent = value; };
  }, [value]);

  return <><span className="sr-only">{value}</span><span className="count" ref={ref} aria-hidden="true">{value}</span></>;
}
