import React, { useRef } from 'react';
import portrait from '../assets/deevij-patel.jpg';
import { Count } from './Count';
import { JOURNEY, TOOLS } from '../data/portfolioData';
import { useInView } from '../lib/motion';

function Photo() {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref);
  return (
    <div className="photo" ref={ref}>
      <img src={portrait} alt="Portrait of Deevij Patel" width={1200} height={1800} loading="lazy" decoding="async" />
      <div className="photo__tiles" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--i': (i * 7) % 24 } as React.CSSProperties} />)}</div>
    </div>
  );
}

/** A table tennis rally, for the tournament winner. */
function Rally() {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref);
  return (
    <div className="rally" ref={ref}>
      <p>Table tennis champion, 2026</p>
      <div className="rally__table" aria-hidden="true"><i className="rally__net" /><span className="rally__x"><i className="rally__ball" /></span></div>
    </div>
  );
}

export function About() {
  return (
    <section className="block about" id="about" tabIndex={-1} aria-labelledby="about-title">
      <p className="eyebrow">About me</p>
      <h2 id="about-title" className="title">I solve problems where finance, strategy and execution meet.</h2>
      <div className="mosaic">
        <Rally />
        <Photo />
        <div className="fact"><b><Count value="9.01" /></b>CGPA in finance</div>
        <i className="mosaic__blank" aria-hidden="true" />
        <div className="fact fact--dark"><b><Count value="10" /><small>/94</small></b>top ten, GoStops challenge</div>
      </div>
      <h3 className="title">Journey</h3>
      <ol className="journey">
        {JOURNEY.map((j) => <li key={j.place}><b>{j.role}</b><span>{j.place}</span><span>{j.city}</span><span>{j.years}</span></li>)}
      </ol>
      <div id="skills" tabIndex={-1}>
        <h3 className="title">My stack</h3>
        <ul className="stack">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
