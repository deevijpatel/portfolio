import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const HOLD = 3400;
const OUT = 1100;

/** Cycles phrases whose letters condense out of vapour, then drift away again. */
export function Vapor({ phrases }: { phrases: string[] }) {
  const [at, setAt] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const out = window.setTimeout(() => setLeaving(true), HOLD);
    const next = window.setTimeout(() => { setLeaving(false); setAt((n) => (n + 1) % phrases.length); }, HOLD + OUT);
    return () => { clearTimeout(out); clearTimeout(next); };
  }, [at, phrases.length]);

  let n = 0;
  return (
    <span key={at} className={leaving ? 'vapor is-leaving' : 'vapor'} aria-hidden="true">
      {phrases[at].split(' ').map((word, w) => (
        <React.Fragment key={w}>
          {w > 0 && ' '}
          <span className="vapor__word">
            {[...word].map((letter) => {
              const i = n++;
              // Irregular but repeatable, so the letters never march in step.
              return <span key={i} className="vapor__letter" style={{ '--d': `${i * 22 + ((i * 73) % 120)}ms` } as React.CSSProperties}>{letter}</span>;
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
}
