import React, { useEffect, useState } from 'react';
import { Icon, IconName, Pill } from './Icon';
import { PROFILE } from '../data/portfolioData';
import { useTheme } from '../lib/theme';

const ITEMS: [string, string, IconName][] = [
  ['home', 'Home', 'home'],
  ['work', 'Work', 'work'],
  ['cases', 'Case studies', 'deck'],
  ['about', 'About', 'user'],
  ['skills', 'Skills', 'layers'],
];

/** The floating dock, the theme button and the section marks on the left edge. */
export function Dock() {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState('home');
  const [compact, setCompact] = useState(true);

  useEffect(() => {
    const update = () => {
      setCompact(window.scrollY < window.innerHeight * 0.5);
      let now = 'home';
      for (const [id] of ITEMS) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.5) now = id;
      setActive(now);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const at = ITEMS.findIndex(([id]) => id === active);
  return (
    <header>
      <div className={compact ? 'dock is-compact' : 'dock'}>
        <nav className="dock__nav glass" aria-label="Main">
          {ITEMS.map(([id, label, icon]) => (
            <a key={id} href={`#${id}`} data-tip={label} aria-current={active === id ? 'true' : undefined}>
              <Icon name={icon} /><span className="dock__label"><span>{label}</span></span>
            </a>
          ))}
        </nav>
        <Pill href={`mailto:${PROFILE.email}`}>Let’s talk</Pill>
      </div>
      <button type="button" className="theme glass" aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'} onClick={(e) => toggle(e.currentTarget)}><Icon name="moon" /></button>
      <div className="marks" aria-hidden="true">{ITEMS.map(([id], i) => <i key={id} className={i === at ? 'is-on' : ''} style={{ width: [34, 22, 15, 10, 8][Math.abs(i - at)] }} />)}</div>
    </header>
  );
}
