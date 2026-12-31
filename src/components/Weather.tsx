import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const SCENES = ['clouds', 'sun'];

/** The sky behind the hero: clouds, then sun. */
export function Weather() {
  const root = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || prefersReducedMotion()) return;
    const id = window.setInterval(() => setScene((s) => (s + 1) % SCENES.length), 9000);
    return () => clearInterval(id);
  }, [seen]);

  return (
    <div className={`weather weather--${SCENES[scene]}`} ref={root} aria-hidden="true" data-paused={!seen}>
      <div className="weather__sky" /><div className="weather__sun" />
      <div className="weather__clouds">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</div>
    </div>
  );
}
