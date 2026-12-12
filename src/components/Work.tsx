import React, { useState } from 'react';
import { Icon } from './Icon';
import { ProjectArt } from './ProjectArt';
import { Story } from './Story';
import { DETAILS, PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

const Plate = ({ p }: { p: Project }) => <div className={`plate plate--${p.id}`}><div className="plate__card"><ProjectArt id={p.id} /></div></div>;

/** Every project at once. Each card opens its full story. */
export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section className="block work" id="work" tabIndex={-1} aria-labelledby="work-title">
      <h2 id="work-title" className="title">Works.</h2>
      <ul className="grid">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <button type="button" className="grid__open" aria-haspopup="dialog" aria-label={`${p.title}: ${p.line} See the full story`} onClick={() => setOpen(p)}>
              <Plate p={p} />
              <span className="grid__body">
                <span className="grid__head"><b>{p.title}</b><small>{p.year}</small></span>
                <span className="grid__line">{p.line}</span>
                <span className="grid__stats">{p.stats.slice(0, 3).map((s) => <span key={s.label}><b>{s.value}</b>{s.label}</span>)}</span>
                <span className="grid__meta"><span>{p.role}</span>{p.focus.map((f) => <span className="grid__tag" key={f}>{f}</span>)}</span>
                <span className="grid__more">See the full story <Icon name="plus" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && <Story key={open.id} {...open} detail={DETAILS[open.id]} art={<Plate p={open} />} heading={open.id === 'research' ? 'The paper in brief' : undefined} onClose={() => setOpen(null)} />}
    </section>
  );
}
