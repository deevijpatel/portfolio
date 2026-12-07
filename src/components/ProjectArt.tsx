import React, { useRef, useState } from 'react';
import { ProjectCaseStudy } from '../types';
import { useInView } from '../lib/motion';

type ArtProps = { live: boolean };
const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

function Receipt(_: ArtProps) {
  const steps = ['Capture', 'Classify', 'Tag', 'Summarise'];
  const teeth = Array.from({ length: 16 }, (_, i) => `L${340 - (i + 1) * 20} ${i % 2 ? 560 : 576}`).join(' ');
  return (
    <svg viewBox="0 0 600 640" role="img" aria-label="A receipt listing the four steps of ReceiptWise: capture, classify, tag and summarise.">
      <line x1="90" y1="48" x2="510" y2="48" className="art-line art-line--heavy" />
      <svg x="0" y="50" width="600" height="590" viewBox="0 0 600 590">
        <g transform="translate(120 0)"><g className="art-receipt">
          <path d={`M20 0 H340 V560 ${teeth} Z`} className="art-paper" />
          <text x="48" y="78" className="art-title">ReceiptWise</text>
          <line x1="48" y1="112" x2="312" y2="112" className="art-ink" strokeDasharray="5 5" />
          {steps.map((s, i) => (
            <g key={s} className="art-pop" style={order(i * 3 + 14)}>
              <text x="48" y={178 + i * 72} className="art-mono">{s}</text>
              <text x="312" y={178 + i * 72} className="art-mono" textAnchor="end">{i + 1}</text>
            </g>
          ))}
          <line x1="48" y1="446" x2="312" y2="446" className="art-ink" strokeDasharray="5 5" />
          <text x="48" y="502" className="art-mono">Status</text>
          <text x="312" y="502" className="art-mono" textAnchor="end">Live demo</text>
        </g></g>
      </svg>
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
  const steps: [number, string][] = [[90, 'Challenge'], [310, 'Approach'], [520, 'Execution'], [710, 'Learning']];
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label="A tangled line that straightens as it passes through challenge, approach, execution and learning.">
      <path pathLength={1} className="art-draw art-draw--thread" d="M10 250 C30 40 190 60 170 220 S10 420 70 450 S270 320 210 180 S60 120 90 290 S250 480 300 380 S270 170 340 180 S430 390 400 400 S330 290 420 280 S480 330 530 280 L800 280" />
      {steps.map(([x, s], i) => (
        <g key={s} className="art-pop" style={order(i * 6 + 4)}>
          <line x1={x} y1="490" x2={x} y2="506" className="art-line" />
          <text x={x} y="542" textAnchor="middle" className="art-mono">{s}</text>
        </g>
      ))}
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
      <text x="26" y="548" className="art-mono">{at ? `Firm ${at[0] + 1}, ${years[at[1]]}: one observation` : '7 firms × 9 years = 63 observations'}</text>
    </svg>
  );
}

const ART = { receiptwise: Receipt, tresvista: Entities, '32bytes': Thread, research: Observations };
const NOTE: Partial<Record<ProjectCaseStudy['interactiveType'], string>> = {
  tresvista: 'Illustrative: 6 funds, 4 holding companies, 50 SPVs. Links do not show actual ownership.',
};

/** Artwork drawn from a project's own facts. `live` lets the pointer explore it. */
export function ProjectArt({ type, live = false }: { type: ProjectCaseStudy['interactiveType']; live?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, '0px 0px -20% 0px');
  const Art = ART[type];
  return (
    <div className="art" ref={ref}>
      <Art live={live} />
      {NOTE[type] && <p className="art__note">{NOTE[type]}</p>}
    </div>
  );
}
