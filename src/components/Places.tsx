import React, { useEffect, useRef } from 'react';
import { PLACES } from '../data/portfolioData';
import { gsap, prefersReducedMotion } from '../lib/motion';

/** Coins that drift sideways along the inside of a bowl: smaller in the middle, larger at the rims. */
export function Places() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) return;
    const coins = [...el.children] as HTMLElement[];
    el.classList.add('is-live');
    let width = 0, size = 0, gap = 0, shift = 0, speed = 1, seen = false;
    const measure = () => { width = el.clientWidth; size = coins[0].offsetWidth; gap = Math.max(size * 1.05, width / (coins.length - 1.5)); };
    const tick = (_t: number, dt: number) => {
      if (!seen) return;
      speed += ((el.matches(':hover') ? 0.15 : 1) - speed) * 0.06;
      const total = gap * coins.length;
      shift = (shift + dt * 0.045 * speed) % total;
      coins.forEach((coin, i) => {
        const x = ((((i * gap - shift) % total) + total) % total) - gap;
        const bend = (x + size / 2 - width / 2) / (width / 2);
        coin.style.transform = `translate(${x}px, ${-bend * bend * 20}px) scale(${0.8 + Math.min(1.2, bend * bend) * 0.22})`;
      });
    };
    measure();
    const resize = new ResizeObserver(measure);
    const observer = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    resize.observe(el);
    observer.observe(el);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); resize.disconnect(); observer.disconnect(); el.classList.remove('is-live'); coins.forEach((c) => { c.style.transform = ''; }); };
  }, []);

  return (
    <section className="places" aria-labelledby="places-title">
      <h2 id="places-title" className="eyebrow">Where I’ve learned and led</h2>
      <ul ref={ref}>{PLACES.map((p) => <li key={p.name} style={{ background: p.tint }}>{p.logo ? <img src={p.logo} alt={p.name} decoding="async" /> : <b>{p.name}</b>}</li>)}</ul>
    </section>
  );
}
