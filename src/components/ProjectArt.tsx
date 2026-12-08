import React, { useRef, useState } from 'react';
import { Products } from './Products';
import { Project } from '../types';
import { useInView } from '../lib/motion';

type ArtProps = { live: boolean };
const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

const Shelf = (_: ArtProps) => <Products />;

/** One dot for each of the first thousand patients. */
function Patients(_: ArtProps) {
  return (
    <svg viewBox="0 0 800 420" role="img" aria-label="One thousand dots, one for each patient reached.">
      {Array.from({ length: 20 }, (_, row) => (
        <g key={row} className="art-wave" style={order(row)}>
          {Array.from({ length: 50 }, (_, col) => <circle key={col} cx={12 + col * 15.85} cy={14 + row * 20.6} r="5" />)}
        </g>
      ))}
    </svg>
  );
}

function Entities({ live }: ArtProps) {
  const [hold, setHold] = useState<number | null>(null);
  const holds = Array.from({ length: 4 }, (_, i) => ({ x: 130 + i * 180, y: 260 }));
  const funds = Array.from({ length: 6 }, (_, i) => ({ x: 90 + i * 124, y: 70, h: Math.floor((i * 4) / 6) }));
  const spvs = Array.from({ length: 50 }, (_, i) => ({ x: 40 + (i % 25) * 30, y: 450 + Math.floor(i / 25) * 44, h: Math.floor(((i % 25) * 4) / 25) }));
  const cls = (h: number) => (hold === null ? '' : hold === h ? 'is-lit' : 'is-dim');
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label="Illustrative diagram of six funds, four holding companies and fifty special purpose vehicles." onPointerLeave={() => setHold(null)}>
      {funds.map((f, i) => <path key={i} pathLength={1} style={order(i)} className={`art-draw ${cls(f.h)}`} d={`M${f.x} ${f.y} C${f.x} 165 ${holds[f.h].x} 165 ${holds[f.h].x} 260`} />)}
      {spvs.map((s, i) => <path key={i} pathLength={1} style={order(8 + (i % 25) / 2)} className={`art-draw ${cls(s.h)}`} d={`M${holds[s.h].x} 260 C${holds[s.h].x} 365 ${s.x} 350 ${s.x} ${s.y}`} />)}
      {funds.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r="15" style={order(i)} className={`art-node art-pop ${cls(f.h)}`} />)}
      {holds.map((h, i) => <rect key={i} x={h.x - 20} y={h.y - 20} width="40" height="40" style={order(i + 6)} className={`art-node art-node--open art-pop ${cls(i)}`} />)}
      {spvs.map((s, i) => <rect key={i} x={s.x - 6} y={s.y - 6} width="12" height="12" style={order(12 + (i % 25) / 2)} className={`art-node art-pop ${cls(s.h)}`} />)}
      {live && holds.map((h, i) => <rect key={i} x={h.x - 90} y="0" width="180" height="560" fill="transparent" onPointerEnter={() => setHold(i)} onPointerDown={() => setHold(i)} />)}
    </svg>
  );
}

function Thread(_: ArtProps) {
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label="A tangled line that straightens out.">
      <path pathLength={1} className="art-draw art-draw--thread" d="M10 250 C30 40 190 60 170 220 S10 420 70 450 S270 320 210 180 S60 120 90 290 S250 480 300 380 S270 170 340 180 S430 390 400 400 S330 290 420 280 S480 330 530 280 L800 280" />
    </svg>
  );
}

function Observations({ live }: ArtProps) {
  const [at, setAt] = useState<[number, number] | null>(null);
  const years = Array.from({ length: 9 }, (_, i) => 2014 + i);
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label="A grid of 63 squares: seven firms by nine years, 2014 to 2022." onPointerLeave={() => setAt(null)}>
      {Array.from({ length: 63 }, (_, i) => {
        const row = Math.floor(i / 9), col = i % 9;
        const state = !at ? '' : at[0] === row && at[1] === col ? 'is-here' : at[0] === row || at[1] === col ? 'is-lit' : '';
        const pick = live ? () => setAt([row, col]) : undefined;
        return <rect key={i} x={26 + col * 84} y={6 + row * 66} width="76" height="58" style={order(row + col)} className={`art-cell art-pop ${state}`} onPointerEnter={pick} onPointerDown={pick} />;
      })}
      {years.map((y, i) => <text key={y} x={64 + i * 84} y="500" textAnchor="middle" className="art-mono">{y}</text>)}
      <text x="26" y="548" className="art-mono">{at ? `Firm ${at[0] + 1}, ${years[at[1]]}: one observation` : '7 firms × 9 years'}</text>
    </svg>
  );
}

const ART: Record<Project['id'], (props: ArtProps) => React.ReactNode> = { allyourss: Shelf, tresvista: Entities, '32bytes': Thread, meds2village: Patients, research: Observations };

/** Artwork drawn from a project's own facts. `live` lets the pointer explore it. */
export function ProjectArt({ id, live = false }: { id: Project['id']; live?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, '0px 0px -20% 0px');
  const Art = ART[id];
  return (
    <div className="art" ref={ref}>
      <Art live={live} />
      {id === 'tresvista' && <p className="art__note">Illustrative structure</p>}
    </div>
  );
}
