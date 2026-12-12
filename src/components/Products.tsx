import React from 'react';

/** Ten product silhouettes for the Allyourss shelf. Each sits on y=160 of a 100 by 160 box. */
const SHAPES: React.ReactNode[] = [
  <><path d="M26 60h48v100H26z" /><path d="M44 36h12v24H44zM30 28h30v9H30z" /></>,
  <><path d="M18 96h64v64H18z" /><path d="M14 78h72v14H14z" /></>,
  <><path d="M32 40h36l6 106H26z" /><path d="M34 148h32v12H34z" /></>,
  <rect x="6" y="118" width="88" height="42" rx="14" />,
  <><path d="M28 84h44v76H28z" /><path d="M40 60h20v20H40z" /><circle cx="50" cy="46" r="13" /></>,
  <><path d="M34 70h32l12 24v66H22V94z" /><path d="M38 48h24v18H38z" /></>,
  <><circle cx="50" cy="118" r="42" /></>,
  <><path d="M20 112h60v48H20z" /><path d="M26 98h48v10H26z" /><path d="M48 74h4v22h-4z" /><path d="M50 50c10 12 8 22 0 24-8-2-10-12 0-24z" /></>,
  <><path d="M36 22h28v138H36z" /><path d="M36 6h28v12H36z" /></>,
  <><rect x="10" y="132" width="80" height="28" rx="8" /><rect x="18" y="102" width="64" height="26" rx="8" /></>,
];

/** Soft colours, in the spirit of the brand's candles and bath salts. */
const COLORS = ['#7fa37a', '#f29fb3', '#b6a1e6', '#f3bd5c', '#83cfb4', '#f5a27c', '#8fb7ea', '#e98aa0', '#a5c97a', '#d9a7e8'];

export function Products() {
  return (
    <div className="shelf" aria-hidden="true">
      {SHAPES.map((shape, i) => (
        <span className="shelf__spot" key={i}>
          <span className="shelf__item"><svg viewBox="0 0 100 160" style={{ color: COLORS[i] }}>{shape}</svg></span>
        </span>
      ))}
    </div>
  );
}
