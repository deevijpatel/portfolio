import React, { useEffect, useRef, useState } from 'react';
import { Icon, IconName, Pill } from './Icon';
import { PROFILE } from '../data/portfolioData';

const ITEMS: [string, string, IconName][] = [
  ['home', 'Home', 'home'],
  ['work', 'Work', 'work'],
  ['cases', 'Case studies', 'deck'],
  ['campus', 'At MU', 'campus'],
  ['about', 'About', 'user'],
  ['skills', 'Skills', 'layers'],
];

/** Whether a dark section sits behind this height of the screen. */
const darkAt = (y: number) => [...document.querySelectorAll('.hero, .campus, .foot')].some((el) => {
  const { top, bottom } = el.getBoundingClientRect();
  return top <= y && bottom > y;
});

/** The floating dock and the section marks on the left edge. Both take the tone of the section behind them. */
export function Dock() {
  const dock = useRef<HTMLDivElement>(null);
  const [dockDark, setDockDark] = useState(true);
  const [marksDark, setMarksDark] = useState(true);
  const [active, setActive] = useState('home');
  const [compact, setCompact] = useState(true);

  useEffect(() => {
    const update = () => {
      setCompact(window.scrollY < window.innerHeight * 0.5);
      let now = 'home';
      for (const [id] of ITEMS) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.5) now = id;
      setActive(now);
      const box = dock.current!.getBoundingClientRect();
      setDockDark(darkAt(box.top + box.height / 2));
      setMarksDark(darkAt(window.innerHeight * 0.5));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const at = ITEMS.findIndex(([id]) => id === active);
  return (
    <header>
      <div className={compact ? 'dock is-compact' : 'dock'} ref={dock} data-theme={dockDark ? 'dark' : undefined}>
        <nav className="dock__nav glass" aria-label="Main">
          {ITEMS.map(([id, label, icon]) => (
            <a key={id} href={`#${id}`} data-tip={label} aria-current={active === id ? 'true' : undefined}>
              <Icon name={icon} /><span className="dock__label"><span>{label}</span></span>
            </a>
          ))}
        </nav>
        <Pill href={`mailto:${PROFILE.email}`}>Let’s talk</Pill>
      </div>
      <div className="marks" data-theme={marksDark ? 'dark' : undefined} aria-hidden="true">{ITEMS.map(([id], i) => <i key={id} className={i === at ? 'is-on' : ''} style={{ width: [34, 22, 15, 10, 8, 8][Math.abs(i - at)] }} />)}</div>
    </header>
  );
}
