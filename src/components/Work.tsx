import React, { useRef } from 'react';
import { ProjectArt } from './ProjectArt';
import { Settle } from './Type';
import { SELECTED_PROJECTS } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';
import { caseHref } from '../lib/router';
import { playUiSound } from '../utils/sound';

export function Work() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.utils.toArray<HTMLElement>('.panel').forEach((panel) => {
      gsap.fromTo(panel.querySelector('.panel__plate'),
        { clipPath: 'inset(22% 14% 22% 14%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 18%', scrub: true } });
      gsap.fromTo(panel.querySelector('.panel__title'), { yPercent: 40 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 18%', scrub: true } });
    });
  });

  return (
    <section className="work" id="work" tabIndex={-1} aria-labelledby="work-title" ref={root}>
      <div className="work__intro wrap">
        <h2 id="work-title" className="display"><Settle text="Selected work" /></h2>
        <ol className="work__index">
          {SELECTED_PROJECTS.map((p) => (
            <li key={p.id}>
              <a href={caseHref(p.id)} data-cursor="Open case" onClick={() => playUiSound('open')}>
                <span>{p.displayTitle}</span><span>{p.category}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="stack">
        {SELECTED_PROJECTS.map((p) => (
          <article className={`panel panel--${p.interactiveType}`} key={p.id}>
            <a className="panel__link" href={caseHref(p.id)} data-cursor="Open case" aria-label={`${p.displayTitle}: read the case`} onClick={() => playUiSound('open')}>
              <div className="panel__text">
                <h3 className="panel__title">{p.displayTitle}</h3>
                <p className="panel__lead">{p.cardCopy}</p>
                <p><span className="mark-text">Read the case</span></p>
              </div>
              <div className="panel__plate"><ProjectArt type={p.interactiveType} /></div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
