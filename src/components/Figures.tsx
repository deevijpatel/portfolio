import React, { useRef } from 'react';
import { FIGURES } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';

/** The key numbers, travelling sideways on wide screens and swelling as they reach the middle. */
export function Figures() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDListElement>(null);

  useMotion(root, ({ wide }) => {
    const thin = { '--wght': 250, '--wdth': 78 };
    const full = { '--wght': 750, '--wdth': 100, ease: 'none' };
    const numbers = gsap.utils.toArray<HTMLElement>('.figure dd');
    if (!wide) {
      numbers.forEach((n) => gsap.fromTo(n, thin, { ...full, scrollTrigger: { trigger: n, start: 'top 95%', end: 'top 50%', scrub: true } }));
      return;
    }
    const el = track.current!;
    const distance = () => Math.max(0, el.scrollWidth - document.documentElement.clientWidth);
    const slide = gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    numbers.slice(1).forEach((n) => gsap.fromTo(n, thin, { ...full, scrollTrigger: { trigger: n.parentElement, containerAnimation: slide, start: 'left 100%', end: 'left 35%', scrub: true } }));
  });

  return (
    <section className="figures" ref={root} aria-label="Key figures">
      <dl className="figures__track" ref={track}>
        {FIGURES.map((f) => <div className="figure" key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
    </section>
  );
}
