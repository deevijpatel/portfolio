import React, { useRef } from 'react';
import { Settle } from './Type';
import { TIMELINE } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';

const START = 2016;
const SPAN = 12;
const at = (year: number) => `${((year - START) / SPAN) * 100}%`;
const YEARS = [2016, 2018, 2020, 2022, 2024, 2026];

/** Every chapter as a bar on one shared calendar. */
export function Experience() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.utils.toArray<HTMLElement>('.time__row').forEach((row) => {
      gsap.fromTo(row.querySelector('.time__bar'), { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 72%', scrub: 0.4 } });
    });
  });

  return (
    <section className="experience wrap" id="experience" tabIndex={-1} aria-labelledby="experience-title" ref={root}>
      <h2 id="experience-title" className="display display--s"><Settle text="So far" /></h2>
      <div className="time">
        <div className="time__axis" aria-hidden="true"><span className="time__track">{YEARS.map((y) => <span key={y} style={{ left: at(y) }}>{y}</span>)}</span></div>
        <ol>
          {TIMELINE.map((t) => (
            <li className={t.highlight ? 'time__row is-mark' : 'time__row'} key={t.name}>
              <div className="time__who"><h3>{t.name}</h3><p>{t.note}</p></div>
              <p className="time__period">{t.period}</p>
              <span className="time__track" aria-hidden="true"><i className="time__bar" style={{ left: at(t.from), width: `${((t.to - t.from) / SPAN) * 100}%` }} /></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
