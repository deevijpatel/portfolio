import React, { useState } from 'react';
import { Settle } from './Type';
import { FOUNDERS_OFFICE_FIT } from '../data/portfolioData';
import { ScrollTrigger } from '../lib/motion';
import { playUiSound } from '../utils/sound';

export function Expertise() {
  const [open, setOpen] = useState<string | null>(FOUNDERS_OFFICE_FIT[0].id);
  return (
    <section className="expertise wrap" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
      <h2 id="expertise-title" className="display display--s"><Settle text="Where I add value" /></h2>
      <ul className="skills" onTransitionEnd={(e) => e.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}>
        {FOUNDERS_OFFICE_FIT.map((area) => {
          const isOpen = open === area.id;
          return (
            <li className={`skill ${isOpen ? 'is-open' : ''}`} key={area.id}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`skill-${area.id}`} onClick={() => { playUiSound('click'); setOpen(isOpen ? null : area.id); }}>
                  {area.title}
                </button>
              </h3>
              <div className="skill__body" id={`skill-${area.id}`} inert={!isOpen}>
                <div>
                  <p>{area.shortDesc}</p>
                  <ul>{area.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
