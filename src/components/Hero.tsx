import React, { useEffect, useRef, useState } from 'react';
import { FlexType } from './Type';
import { HERO_DATA } from '../data/portfolioData';
import { FORMS, Form, NumeralField } from '../lib/numeralField';
import { ScrollTrigger, gsap, prefersReducedMotion, useMotion } from '../lib/motion';
import { THEME_EVENT } from '../lib/theme';
import { playUiSound } from '../utils/sound';

/** HERO_DATA.headline, with its three nouns as controls for the numeral field. */
const LEAD = 'I work on problems that sit between';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<NumeralField | null>(null);
  const timers = useRef<number[]>([]);
  const [form, setForm] = useState<Form>('numbers');

  const show = (next: Form) => { setForm(next); field.current?.setForm(next); };
  const choose = (next: Form) => {
    timers.current.forEach(clearTimeout);
    if (next === form) return;
    playUiSound('pop');
    show(next);
  };

  useEffect(() => {
    const el = canvas.current!;
    const hero = root.current!;
    const still = prefersReducedMotion();
    const f = (field.current = new NumeralField(el, still));
    const resize = new ResizeObserver(() => f.resize());
    const seen = new IntersectionObserver(([e]) => f.setVisible(e.isIntersecting));
    const move = (e: PointerEvent) => f.setPointer({ x: e.clientX, y: e.clientY });
    const leave = () => f.setPointer(null);
    const recolor = () => f.recolor();
    resize.observe(el);
    seen.observe(el);
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', leave);
    hero.addEventListener('pointercancel', leave);
    window.addEventListener(THEME_EVENT, recolor);
    // Tell the sentence once, then rest until asked.
    if (!still) timers.current = [4600, 7800].map((ms, i) => window.setTimeout(() => show(FORMS[i + 1]), ms));
    return () => {
      timers.current.forEach(clearTimeout);
      resize.disconnect();
      seen.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      hero.removeEventListener('pointercancel', leave);
      window.removeEventListener(THEME_EVENT, recolor);
      f.destroy();
    };
  }, []);

  useMotion(root, () => {
    const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
    ScrollTrigger.create({ ...scrub, onUpdate: (self) => field.current?.setScatter(self.progress) });
    gsap.to('.hero__copy', { yPercent: -60, ease: 'none', scrollTrigger: scrub });
  });

  const word = (f: Form) => (
    <button type="button" className="mark" aria-pressed={form === f} onClick={() => choose(f)} onPointerEnter={(e) => e.pointerType === 'mouse' && choose(f)}>
      {f}
    </button>
  );

  return (
    <section className="hero" id="top" tabIndex={-1} ref={root}>
      <canvas className="hero__field" ref={canvas} aria-hidden="true" />
      <div className="hero__copy">
        <p className="hero__line">{LEAD} {word('numbers')}, {word('people')} and {word('execution')}.</p>
        <p className="hero__status">{HERO_DATA.tagline}<br />{HERO_DATA.currentStatus}</p>
      </div>
      <div className="hero__foot">
        <a className="hero__cue" href="#work">See the work<span aria-hidden="true" /></a>
        <h1 className="hero__name"><FlexType text="Deevij Patel" /></h1>
      </div>
    </section>
  );
}
