import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { Count } from './Count';
import { Icon, IconName } from './Icon';
import { ProjectArt } from './ProjectArt';
import { PROJECTS } from '../data/portfolioData';
import { ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { Focus, Project } from '../types';

type View = 'Showcase' | 'Grid' | 'Deck';
const VIEWS: [View, IconName][] = [['Showcase', 'list'], ['Grid', 'grid'], ['Deck', 'layers']];
const FILTERS: ('All' | Focus)[] = ['All', 'Finance', 'Founder’s Office'];

const Plate = ({ p }: { p: Project }) => <div className={`plate plate--${p.id}`}><div className="plate__card"><ProjectArt id={p.id} /></div></div>;

function Showcase({ p }: { p: Project }) {
  return (
    <article className="show">
      <h3>{p.title}. <span>{p.line}</span></h3>
      <p className="show__tags">{p.focus.map((f) => <span key={f}>#{f.replace(/[^a-z]/gi, '')}</span>)}</p>
      <div className="show__main">
        <Plate p={p} />
        <div className="show__side">
          <div className="show__hero"><strong><Count value={p.stats[0].value} /></strong>{p.stats[0].label}</div>
          <p><span>{p.role}</span><span>{p.year}</span></p>
        </div>
      </div>
      <dl className="show__stats">{p.stats.slice(1).map((s) => <div key={s.label}><dt>{s.label}</dt><dd><Count value={s.value} /></dd></div>)}</dl>
    </article>
  );
}

function Deck({ items }: { items: Project[] }) {
  const [top, setTop] = useState(0);
  const n = items.length;
  return (
    <div className="deck">
      <button type="button" className="deck__stack" onClick={() => setTop((top + 1) % n)} aria-label={`${items[top % n].title}. Show the next project`}>
        {items.map((p, i) => {
          const depth = (i - top + n) % n;
          return (
            <span className={depth === n - 1 && n > 1 ? 'deck__card is-back' : 'deck__card'} key={p.id} style={{ '--depth': depth, zIndex: n - depth } as React.CSSProperties}>
              <Plate p={p} /><span className="deck__text"><b>{p.title}</b><span>{p.stats[0].value} {p.stats[0].label}</span></span>
            </span>
          );
        })}
      </button>
      <p className="eyebrow">Tap the deck to shuffle</p>
    </div>
  );
}

export function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [view, setView] = useState<View>('Showcase');
  const has = (f: (typeof FILTERS)[number]) => PROJECTS.filter((p) => f === 'All' || p.focus.includes(f));
  const items = has(filter);

  const change = (apply: () => void) => {
    const go = () => { flushSync(apply); ScrollTrigger.refresh(); };
    if (document.startViewTransition && !prefersReducedMotion()) {
      document.documentElement.dataset.swap = '';
      document.startViewTransition(go).finished.finally(() => { delete document.documentElement.dataset.swap; });
    } else go();
  };

  return (
    <section className="block work" id="work" tabIndex={-1} aria-labelledby="work-title">
      <h2 id="work-title" className="title">Works.</h2>
      <div className="work__bar">
        <div className="seg" role="group" aria-label="Filter">
          {FILTERS.map((f) => <button type="button" key={f} aria-pressed={f === filter} onClick={() => change(() => setFilter(f))}>{f}<sup>{has(f).length}</sup></button>)}
        </div>
        <div className="seg" role="group" aria-label="View">
          {VIEWS.map(([v, icon]) => <button type="button" key={v} aria-pressed={v === view} onClick={() => change(() => setView(v))}><Icon name={icon} /><span>{v}</span></button>)}
        </div>
      </div>
      {view === 'Showcase' && items.map((p) => <React.Fragment key={p.id}><Showcase p={p} /></React.Fragment>)}
      {view === 'Grid' && (
        <ul className="grid">
          {items.map((p) => <li key={p.id}><Plate p={p} /><h3>{p.title}<small>{p.year}</small></h3><p><b>{p.stats[0].value}</b> {p.stats[0].label}</p></li>)}
        </ul>
      )}
      {view === 'Deck' && <Deck key={filter} items={items} />}
    </section>
  );
}
