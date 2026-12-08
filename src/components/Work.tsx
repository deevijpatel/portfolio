import React, { useRef } from 'react';
import { Count } from './Count';
import { ProjectArt } from './ProjectArt';
import { PROJECTS } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';
import { caseHref } from '../lib/router';
import { playUiSound } from '../utils/sound';

export function Work() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.utils.toArray<HTMLElement>('.panel').forEach((panel) => {
      const scrollTrigger = { trigger: panel, start: 'top 92%', end: 'top 18%', scrub: true };
      gsap.fromTo(panel.querySelector('.panel__plate'), { clipPath: 'inset(22% 14% 22% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger });
      gsap.fromTo(panel.querySelector('.panel__title'), { yPercent: 40 }, { yPercent: 0, ease: 'none', scrollTrigger });
    });
  });

  return (
    <section className="work" id="work" tabIndex={-1} aria-labelledby="work-title" ref={root}>
      <h2 id="work-title" className="sr-only">Selected work</h2>
      {PROJECTS.slice(1).map((p) => (
        <article className={`panel panel--${p.id}`} key={p.id}>
          <a className="panel__link" href={caseHref(p.id)} data-cursor="Open case" onClick={() => playUiSound('open')}>
            <div className="panel__text">
              <h3 className="panel__title">{p.title}</h3>
              <p className="panel__stat"><strong><Count value={p.stats[0].value} /></strong> {p.stats[0].label}</p>
            </div>
            <div className="panel__plate"><ProjectArt id={p.id} /></div>
          </a>
        </article>
      ))}
    </section>
  );
}
