import React, { useEffect, useRef, useState } from 'react';
import { pauseScroll } from '../lib/motion';
import { useTheme } from '../lib/theme';
import { playUiSound, toggleSound } from '../utils/sound';

const LINKS = [
  ['work', 'Work'],
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

function useActiveSection(onCase: boolean) {
  const [active, setActive] = useState('');
  useEffect(() => {
    setActive('');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((now) => (now === e.target.id ? '' : now));
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [onCase]);
  return active;
}

export function Header({ onCase }: { onCase: boolean }) {
  const { theme, toggle } = useTheme();
  const [sound, setSound] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const active = useActiveSection(onCase);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px)');
    const close = () => menu.current?.close();
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const links = LINKS.map(([id, label]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => { playUiSound('tick'); pauseScroll(false); menu.current?.close(); }}>
      {label}
    </a>
  ));

  return (
    <header className={active === 'contact' ? 'header is-inverse' : 'header'}>
      <a className="header__home" href="#top" onClick={() => playUiSound('tick')}>Deevij Patel</a>
      <nav className="header__nav" aria-label="Main">{links}</nav>
      <div className="header__tools">
        <button type="button" className="header__sound" onClick={() => { setSound(toggleSound()); playUiSound('pop'); }}>
          {sound ? 'Sound on' : 'Sound off'}
        </button>
        <button type="button" onClick={(e) => { playUiSound('click'); toggle(e.currentTarget); }}>
          {theme === 'dark' ? 'Light theme' : 'Dark theme'}
        </button>
        <button type="button" className="header__menu" aria-haspopup="dialog" onClick={() => { menu.current?.showModal(); pauseScroll(true); playUiSound('open'); }}>
          Menu
        </button>
      </div>
      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => pauseScroll(false)} data-lenis-prevent>
        <button type="button" className="menu__close" onClick={() => menu.current?.close()}>Close</button>
        <nav aria-label="Menu">{links}</nav>
      </dialog>
    </header>
  );
}
