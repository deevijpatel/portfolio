import React from 'react';
import { TOOLS } from '../data/portfolioData';

export function About() {
  return (
    <section className="block about" id="about" tabIndex={-1} aria-labelledby="about-title">
      <p className="eyebrow">About me</p>
      <h2 id="about-title" className="title">I solve problems where finance, strategy and execution meet.</h2>
      <div id="skills" tabIndex={-1}>
        <h3 className="title">My stack</h3>
        <ul className="stack">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
