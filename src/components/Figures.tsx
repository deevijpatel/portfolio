import React, { useRef } from 'react';
import { PROOF_POINTS } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';

/** The key numbers, travelling sideways as one long line on wide screens. */
export function Figures() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDListElement>(null);

  useMotion(root, ({ wide }) => {
    if (!wide) return;
    const el = track.current!;
    const distance = () => Math.max(0, el.scrollWidth - document.documentElement.clientWidth);
    gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1 },
    });
  });

  return (
    <section className="figures" ref={root} aria-label="Key figures">
      <dl className="figures__track" ref={track}>
        {PROOF_POINTS.map((p) => (
          <div className="figure" key={p.label}>
            <dt>{p.label}<small>{p.sublabel}</small></dt>
            <dd>{p.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
