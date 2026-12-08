import React, { useRef } from 'react';
import portrait from '../assets/deevij-patel.jpg';
import { PROFILE, SKILLS, TOOLS } from '../data/portfolioData';
import { gsap, useInView, useMotion } from '../lib/motion';

/** A table tennis rally, for the tournament winner. */
function Rally() {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref);
  return (
    <div className="rally" ref={ref}>
      <div className="rally__table" aria-hidden="true"><i className="rally__net" /><span className="rally__x"><i className="rally__ball" /></span></div>
      <p>Also: Masters’ Union table tennis champion, 2026</p>
    </div>
  );
}

const Row = ({ items, className }: { items: string[]; className: string }) => (
  <ul className={className}>{items.map((s) => <li key={s}>{s}</li>)}</ul>
);

export function About() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.fromTo('.about__quote [data-word]', { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: '.about__top', start: 'top 75%', end: 'top 5%', scrub: true },
    });
    const reveal = { trigger: '.about__portrait', start: 'top 95%', end: 'top 35%', scrub: true };
    gsap.fromTo('.about__portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: reveal });
    gsap.fromTo('.about__portrait img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { ...reveal, end: 'bottom 30%' } });
    const strip = { trigger: '.strip', start: 'top bottom', end: 'bottom top', scrub: 0.4 };
    const spare = (i: number, el: HTMLElement) => -Math.max(0, el.scrollWidth - innerWidth);
    gsap.fromTo('.strip__row--a', { x: 0 }, { x: spare, ease: 'none', scrollTrigger: { ...strip, invalidateOnRefresh: true } });
    gsap.fromTo('.strip__row--b', { x: spare }, { x: 0, ease: 'none', scrollTrigger: { ...strip, invalidateOnRefresh: true } });
  });

  return (
    <section className="about" id="about" tabIndex={-1} aria-labelledby="about-title" ref={root}>
      <h2 id="about-title" className="sr-only">About me</h2>
      <div className="about__top wrap">
        <div className="about__portrait">
          <img src={portrait} alt="Portrait of Deevij Patel" width={1200} height={1800} loading="lazy" decoding="async" />
        </div>
        <p className="about__quote">
          <span className="sr-only">{PROFILE.quote}</span>
          <span aria-hidden="true">
            {PROFILE.quote.split(' ').map((w, i) => <React.Fragment key={i}><span data-word>{w}</span> </React.Fragment>)}
          </span>
        </p>
      </div>
      <div className="strip">
        <h3 className="sr-only">Skills and tools</h3>
        <Row items={SKILLS} className="strip__row strip__row--a" />
        <Row items={TOOLS} className="strip__row strip__row--b" />
      </div>
      <div className="wrap"><Rally /></div>
    </section>
  );
}
