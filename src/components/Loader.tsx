import React, { useEffect, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

const KEYS = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];

/** A line-drawn calculator that counts the page in. Once per visit, and brief. */
export function Loader() {
  const [n, setN] = useState(0);
  const [stage, setStage] = useState(() => {
    try { if (sessionStorage.getItem('seen')) return 'gone'; } catch { /* Storage can be blocked. */ }
    return prefersReducedMotion() ? 'gone' : 'on';
  });

  useEffect(() => {
    if (stage === 'gone') return;
    const state = { n: 0 };
    const tween = gsap.to(state, { n: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setN(Math.round(state.n)), onComplete: () => setStage('off') });
    const end = window.setTimeout(() => setStage('gone'), 1700);
    try { sessionStorage.setItem('seen', '1'); } catch { /* As above. */ }
    return () => { tween.kill(); clearTimeout(end); };
    // Runs once, on load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (stage === 'gone') return null;
  return (
    <div className={`loader loader--${stage}`} data-theme="dark" aria-hidden="true">
      <div className="calc"><output>{String(n).padStart(3, '0')}</output>{KEYS.map((k, i) => <i key={k} className={Math.floor(n / 7) % 16 === (i * 5) % 16 ? 'is-down' : ''}>{k}</i>)}</div>
    </div>
  );
}
