import React from 'react';
import { Count } from './Count';
import { ProjectArt } from './ProjectArt';
import { Settle } from './Type';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { caseHref } from '../lib/router';
import { playUiSound } from '../utils/sound';

export function CaseStudy({ project }: { project: Project }) {
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  return (
    <article className="case">
      <div className="case__head wrap">
        <a className="case__back text-link" href="#work">All work</a>
        <h1 tabIndex={-1} data-page-title><Settle text={project.title} /></h1>
        <p className="case__sub">{project.line}</p>
      </div>
      <div className={`case__plate panel--${project.id}`}><ProjectArt id={project.id} live /></div>
      <dl className="case__stats wrap">
        {project.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd><Count value={s.value} /></dd></div>)}
      </dl>
      <ul className="case__did wrap">
        {project.did.map((d) => <li key={d}><Settle text={d} /></li>)}
      </ul>
      <a className="case__next" href={caseHref(next.id)} data-cursor="Open case" onClick={() => playUiSound('open')}>
        <span className="wrap"><small>Next</small><span>{next.title}</span></span>
      </a>
    </article>
  );
}
