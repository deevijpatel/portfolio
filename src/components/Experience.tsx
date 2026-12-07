import React, { useRef } from 'react';
import { Settle } from './Type';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.utils.toArray<HTMLElement>('.role').forEach((role) => {
      gsap.fromTo(role.querySelector('.role__rule'), { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: role, start: 'top 95%', end: 'top 45%', scrub: true } });
    });
  });

  return (
    <section className="experience wrap" id="experience" tabIndex={-1} aria-labelledby="experience-title" ref={root}>
      <h2 id="experience-title" className="display display--s"><Settle text="Experience" /></h2>
      <ol className="roles">
        {EXPERIENCE_TIMELINE.map((item) => (
          <li className="role" key={item.id}>
            <span className="role__rule" aria-hidden="true" />
            <p className="role__period">{item.period}</p>
            <div className="role__who">
              <h3>{item.organization}</h3>
              <p>{item.role}</p>
            </div>
            <div className="role__what">
              <p>{item.summary}</p>
              <ul>{item.bulletPoints.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
