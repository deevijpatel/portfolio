import React, { useEffect, useState } from 'react';
import { Avatar } from './Avatar';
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
    <section className="hero" id="home" tabIndex={-1}>
      <Weather />
      <div className="hero__left">
        <h1><span className="sr-only">Deevij Patel: {PROFILE.roles.join(', ')}</span><Vapor phrases={PROFILE.roles} /></h1>
        <div className="hero__buttons">
          <a className="btn btn--liquid" href="#about"><span>About me</span></a>
          <a className="btn btn--shine" href="#work">See my work <Icon name="out" /></a>
        </div>
      </div>
      <Avatar />
      <ul className="hero__intro">
        {PROFILE.intro.map((item, i) => (
          <li key={item.title} className={open === i ? 'is-open' : ''}>
            <button type="button" aria-expanded={open === i} onClick={() => { setTouched(true); setOpen(i); }}>{item.title}</button>
            <div className="fold" inert={open !== i}><p>{item.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
