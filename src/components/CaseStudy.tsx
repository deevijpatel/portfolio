import React from 'react';
import { ProjectArt } from './ProjectArt';
import { Settle } from './Type';
import { SELECTED_PROJECTS } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';
import { caseHref } from '../lib/router';
import { playUiSound } from '../utils/sound';

const Part = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="part">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
);
const List = ({ items }: { items: string[] }) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export function CaseStudy({ project }: { project: ProjectCaseStudy }) {
  const { sections: s } = project;
  const next = SELECTED_PROJECTS[(SELECTED_PROJECTS.indexOf(project) + 1) % SELECTED_PROJECTS.length];
  const links = s.evidence.documentsOrLinks ?? [];
  return (
    <article className="case">
      <div className="case__head wrap">
        <a className="case__back text-link" href="#work">All work</a>
        <h1 tabIndex={-1} data-page-title><Settle text={project.displayTitle} /></h1>
        <p className="case__sub">{project.subtitle}</p>
      </div>
      <div className={`case__plate panel--${project.interactiveType}`}>
        <ProjectArt type={project.interactiveType} live />
      </div>
      <div className="wrap">
        <p className="case__overview">{s.overview}</p>
        {project.stats && (
          <dl className="case__stats">
            {project.stats.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd><dd>{x.context}</dd></div>)}
          </dl>
        )}
        <Part title="The problem"><p>{s.problem}</p></Part>
        <Part title="My role"><p>{s.role}</p></Part>
        <Part title="Approach"><List items={s.approach} /></Part>
        <Part title="What came of it"><List items={s.output} /></Part>
        <Part title="What I learned"><List items={s.learned} /></Part>
        {links.length > 0 && (
          <Part title="Evidence">
            <ul>
              {links.map((l) => (
                <li key={l.title}>
                  {l.url ? <a className="text-link" href={l.url} target="_blank" rel="noreferrer">{l.title}<span className="sr-only"> (opens in a new tab)</span></a> : l.title}
                  <br /><small>{l.note}</small>
                </li>
              ))}
            </ul>
          </Part>
        )}
      </div>
      <a className="case__next" href={caseHref(next.id)} data-cursor="Open case" onClick={() => playUiSound('open')}>
        <span className="wrap"><small>Next case</small><span>{next.displayTitle}</span></span>
      </a>
    </article>
  );
}
