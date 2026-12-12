import React, { useState } from 'react';
import { Icon } from './Icon';
import { Story } from './Story';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';

/** Longer pieces of work, each with its deck. More will join as they finish. */
export function Cases() {
  const [open, setOpen] = useState<CaseStudy | null>(null);
  return (
    <section className="block cases" id="cases" tabIndex={-1} aria-labelledby="cases-title">
      <h2 id="cases-title" className="title">Case studies.</h2>
      <ul className="cases__list">
        {CASE_STUDIES.map((c) => (
          <li key={c.id}>
            <button type="button" className="case" aria-haspopup="dialog" aria-label={`${c.title}, ${c.org}: ${c.line} Open the case study`} onClick={() => setOpen(c)}>
              <span className="case__cover"><img src={c.cover} alt="" width={1280} height={720} loading="lazy" decoding="async" /><span className="case__badge">{c.badge}</span></span>
              <span className="case__body">
                <span className="case__org">{c.org} · {c.year}</span>
                <b className="case__title">{c.title}</b>
                <span className="case__line">{c.line}</span>
                <span className="grid__stats">{c.stats.map((s) => <span key={s.label}><b>{s.value}</b>{s.label}</span>)}</span>
                <span className="grid__meta"><span>{c.role}</span>{c.focus.map((f) => <span className="grid__tag" key={f}>{f}</span>)}</span>
                <span className="grid__more">Open the case study <Icon name="plus" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && <Story key={open.id} title={open.title} role={open.role} focus={open.focus} stats={open.stats} detail={open.detail} heading="In brief" onClose={() => setOpen(null)} />}
    </section>
  );
}
