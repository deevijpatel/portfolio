import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CaseSheet } from './CaseSheet';
import { CASE_STUDIES } from '../data/portfolioData';
import { prefersReducedMotion, useInView } from '../lib/motion';
import { CaseStudy } from '../types';

const TILT = ['-1.1deg', '0.9deg', '-0.5deg'];
const TAPE = ['rgb(244 245 247 / 0.72)', 'rgb(214 217 223 / 0.76)', 'rgb(232 234 238 / 0.7)'];

function Card({ c, i, onOpen }: { c: CaseStudy; i: number; onOpen: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  useInView(ref, '0px');
  return (
    <li ref={ref} style={{ '--i': i } as React.CSSProperties}>
      <button type="button" className="case tape" aria-haspopup="dialog" onClick={onOpen} style={{ '--tilt': TILT[i % TILT.length], '--tape': TAPE[i % TAPE.length] } as React.CSSProperties}>
        <span className="case__media"><img src={c.cover} alt="" loading="lazy" decoding="async" /></span>
        <span className="case__copy">
          <span className="case__eyebrow">{c.category}</span>
          <span className="case__title">{c.title}</span>
          <span className="case__blurb">{c.line}</span>
          <span className="case__arrow" aria-hidden="true">↗</span>
        </span>
      </button>
    </li>
  );
}

/** Taped black cards in a snapping row. The counter, bar, arrows and pill all read the real scroll position. */
export function Cases() {
  const total = CASE_STUDIES.length;
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<CaseStudy | null>(null);
  const [row, setRow] = useState({ max: 0, left: 0, more: 0 });

  const measure = useCallback(() => {
    const el = track.current!;
    const max = el.scrollWidth - el.clientWidth;
    const edge = el.getBoundingClientRect().right;
    const hidden = [...el.children].filter((li) => li.getBoundingClientRect().right > edge + 2).length;
    setRow({ max, left: el.scrollLeft, more: el.scrollLeft >= max - 2 ? 0 : Math.max(1, hidden) });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, [measure]);

  const step = (way: number) => {
    const el = track.current!;
    const card = el.firstElementChild as HTMLElement;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: way * (card.offsetWidth + gap), behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  };

  const scrolls = row.max > 2;
  const atStart = row.left <= 2;
  const atEnd = row.left >= row.max - 2;
  const progress = !scrolls || atStart ? 0 : atEnd ? 1 : row.left / row.max;
  const two = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="block cases" id="cases" tabIndex={-1} aria-labelledby="cases-title">
      <header className="cases__head">
        <h2 id="cases-title">Case studies</h2>
        {scrolls && (
          <div className="cases__controls">
            <span className="cases__count">{two(Math.round(progress * (total - 1)) + 1)} / {two(total)}</span>
            <span className="cases__bar" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></span>
            <button type="button" aria-label="Previous case studies" aria-disabled={atStart} onClick={() => !atStart && step(-1)}>←</button>
            <button type="button" aria-label="Next case studies" aria-disabled={atEnd} onClick={() => !atEnd && step(1)}>→</button>
          </div>
        )}
      </header>
      <div className="cases__view">
        <ul className="cases__track" ref={track} onScroll={measure} tabIndex={scrolls ? 0 : undefined} aria-label="Case studies" style={{ '--fit': Math.max(3, total) } as React.CSSProperties}>
          {CASE_STUDIES.map((c, i) => <Card key={c.id} c={c} i={i} onOpen={() => setOpen(c)} />)}
        </ul>
        {row.more > 0 && (
          <>
            <i className="cases__fade" aria-hidden="true" />
            <button type="button" className="cases__more" aria-label={`Show ${row.more} more`} onClick={() => step(1)}>+{row.more} more <i aria-hidden="true"><span>→</span></i></button>
          </>
        )}
      </div>
      {open && <CaseSheet key={open.id} c={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
