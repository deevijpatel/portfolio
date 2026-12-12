import React from 'react';

const PATHS = {
  home: 'M3 11 12 4l9 7v9h-6v-6H9v6H3z',
  bag: 'M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2',
  work: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3-7 8-7s8 3 8 7',
  layers: 'm12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  moon: 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z',
  replay: 'M4 12a8 8 0 1 0 3-6M4 4v5h5',
  up: 'M12 20V5M5 12l7-7 7 7',
  out: 'M7 17 17 7M8 7h9v9',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  deck: 'M3 5h18v11H3zM12 16v4M8 20h8',
  left: 'M15 5l-7 7 7 7',
  right: 'm9 5 7 7-7 7',
};
export type IconName = keyof typeof PATHS;

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>
);

const DOTS = [[2, 2], [5, 5], [8, 8], [5, 11], [2, 14]];
/** A dark pill led by a dot-matrix arrow that marches on hover. */
export const Pill = ({ children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className="pill" {...rest}>
    <span className="pill__dot" aria-hidden="true"><svg viewBox="-3 0 16 16">{DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.3" style={{ '--i': Math.abs(i - 2) } as React.CSSProperties} />)}</svg></span>
    {children}
  </a>
);
