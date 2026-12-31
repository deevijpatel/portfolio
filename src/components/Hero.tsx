import React, { useEffect, useState } from 'react';
import portrait from '../assets/deevij-cutout.webp';
import { HeroQuote } from './Close';
import { Network } from './Graph';
import { Icon } from './Icon';
import { Vapor } from './Vapor';
import { Weather } from './Weather';
import { PROFILE } from '../data/portfolioData';
import { prefersReducedMotion } from '../lib/motion';

export function Hero() {
  const [open, setOpen] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched || prefersReducedMotion()) return;
    const id = window.setInterval(() => setOpen((n) => (n + 1) % PROFILE.intro.length), 5000);
    return () => clearInterval(id);
  }, [touched]);

  return (
    <section className="hero" data-theme="dark" id="home" tabIndex={-1}>
      <Weather />
      <Network />
      <div className="hero__left">
        <h1><span className="sr-only">Deevij Patel: {PROFILE.roles.join(', ')}</span><Vapor phrases={PROFILE.roles} /></h1>
        <div className="hero__buttons">
          <a className="btn btn--liquid" href="#about"><span>About me</span></a>
          <a className="btn btn--shine" href="#work">See my work <Icon name="out" /></a>
        </div>
        <ul className="hero__intro">
          {PROFILE.intro.map((item, i) => (
            <li key={item.title} className={open === i ? 'is-open' : ''}>
              <button type="button" aria-expanded={open === i} onClick={() => { setTouched(true); setOpen(i); }}>{item.title}</button>
              <div className="fold" inert={open !== i}><p>{item.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <figure className="hero__photo">
        <img src={portrait} alt="Deevij Patel" width={506} height={960} fetchPriority="high" decoding="async" />
      </figure>
      <HeroQuote />
    </section>
  );
}
