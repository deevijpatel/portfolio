import React, { useRef, useState } from 'react';
import { Count } from './Count';
import { Icon } from './Icon';
import { useInView } from '../lib/motion';

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

function Receipt() {
  const rows = [['Products', '10+'], ['Time', '2 months'], ['Margin', '46%']];
  return (
    <div className="receipt">
      <div className="receipt__slot"><span>Allyourss</span><i /></div>
      <div className="receipt__window"><div className="receipt__paper">
        <b>Sales</b>
        {rows.map(([a, b]) => <p key={a}><span>{a}</span><span>{b}</span></p>)}
        <p className="receipt__total"><span>Total</span><span>₹2L+</span></p>
        <svg viewBox="0 0 120 24" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <rect key={i} x={i * 4} width={1 + ((i * 7) % 3)} height="24" />)}</svg>
      </div></div>
    </div>
  );
}

function Gauge() {
  return (
    <div className="card gauge">
      <p>Gross margin</p>
      <div className="gauge__glass"><div className="gauge__level"><svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V20H0z" /></svg></div><b><Count value="46%" /></b></div>
      <p><span>Allyourss</span></p>
    </div>
  );
}

function Rating() {
  return (
    <div className="card rating">
      <p>TresVista rating</p>
      <svg viewBox="0 0 200 200" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <circle key={i} cx={10 + (i % 10) * 20} cy={10 + Math.floor(i / 10) * 20} r="6" style={order((i % 10) + Math.floor(i / 10))} className={i === 9 ? 'is-top' : ''} />)}</svg>
      <b>Top 1%</b>
    </div>
  );
}

function Turnaround() {
  const bars: [string, number, string][] = [['32bytes', 75, '25%'], ['Accounting files', 80, '20%'], ['Expenses', 80, '20%']];
  return (
    <div className="card turn">
      <p>Turnaround time cut</p>
      {bars.map(([name, width, cut], i) => (
        <div className="turn__row" key={name} style={order(i)}><span>{name}</span><i><u style={{ '--w': `${width}%` } as React.CSSProperties} /></i><b>−{cut}</b></div>
      ))}
    </div>
  );
}

function Lanes() {
  const lanes: [string, string[]][] = [['Idea', ['Find products', 'Pick a niche']], ['Build', ['Website', 'Meta ads']], ['Sell', ['Pop-up stalls', '₹2L+ revenue']]];
  return (
    <div className="lanes">
      {lanes.map(([lane, cards], l) => (
        <div key={lane}><p>{lane}</p>{cards.map((c, i) => <span className="lanes__card" key={c} style={order(l * 2 + i)}><i />{c}</span>)}</div>
      ))}
    </div>
  );
}

function Tile({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  useInView(ref);
  return (
    <div className={wide ? 'tile tile--wide' : 'tile'} ref={ref}>
      <button type="button" className="tile__replay" aria-label={`Replay ${label}`} onClick={() => setRun(run + 1)}><Icon name="replay" /></button>
      <React.Fragment key={run}>{children}</React.Fragment>
    </div>
  );
}

export function Wall() {
  return (
    <section className="block wall" aria-labelledby="wall-title">
      <h2 id="wall-title" className="statement">I read the numbers like an analyst and move like a founder.</h2>
      <div className="wall__grid">
        <Tile label="the Allyourss receipt"><Receipt /></Tile>
        <Tile label="the margin gauge"><Gauge /></Tile>
        <Tile label="the rating"><Rating /></Tile>
        <Tile label="the turnaround chart" wide><Turnaround /></Tile>
        <Tile label="the launch board" wide><Lanes /></Tile>
      </div>
    </section>
  );
}
