import React, { useRef, useState } from 'react';
import { Settle } from './Type';
import portrait from '../assets/deevij-patel.jpg';
import { ABOUT_NARRATIVE, HOW_I_THINK } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';
import { playUiSound } from '../utils/sound';

export function About() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const thought = HOW_I_THINK[step];

  useMotion(root, () => {
    gsap.fromTo('.about__quote [data-word]', { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: '.about__quote', start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
    const reveal = { trigger: '.about__portrait', start: 'top 95%', end: 'top 35%', scrub: true };
    gsap.fromTo('.about__portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: reveal });
    gsap.fromTo('.about__portrait img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { ...reveal, end: 'bottom 30%' } });
  });

  return (
    <section className="about wrap" id="about" tabIndex={-1} aria-labelledby="about-title" ref={root}>
      <h2 id="about-title" className="sr-only">About me</h2>
      <p className="about__quote">
        <span className="sr-only">{ABOUT_NARRATIVE.quote}</span>
        <span aria-hidden="true">
          {ABOUT_NARRATIVE.quote.split(' ').map((w, i) => <React.Fragment key={i}><span data-word>{w}</span> </React.Fragment>)}
        </span>
      </p>
      <div className="about__body">
        <div className="about__portrait">
          <img src={portrait} alt="Portrait of Deevij Patel" width={1200} height={1800} loading="lazy" decoding="async" />
        </div>
        <div className="about__story">
          {ABOUT_NARRATIVE.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <dl className="about__traits">
        {ABOUT_NARRATIVE.traits.map((t) => <div key={t.title}><dt>{t.title}</dt><dd>{t.desc}</dd></div>)}
      </dl>
      <div className="think">
        <h3 className="display display--s"><Settle text="How I think" /></h3>
        <p className="think__line">
          {HOW_I_THINK.map((t, i) => (
            <React.Fragment key={t.number}>
              <button type="button" className="mark" aria-pressed={i === step} aria-controls="thought" onClick={() => { playUiSound('tick'); setStep(i); }}>
                {t.title}.
              </button>{' '}
            </React.Fragment>
          ))}
        </p>
        <div className="think__note" id="thought" aria-live="polite">
          <p key={`s${step}`}>{thought.statement}</p>
          <p key={`e${step}`}>{thought.elaboration}</p>
        </div>
      </div>
    </section>
  );
}
