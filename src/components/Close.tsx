import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { prefersReducedMotion, useInView } from '../lib/motion';
import { FORMS, Form, NumeralField } from '../lib/numeralField';
import { THEME_EVENT } from '../lib/theme';

/** The handwritten line, with a field of numerals that draws whichever word is chosen. */
export function Quote() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<NumeralField | null>(null);
  const [form, setForm] = useState<Form>('numbers');
  const [touched, setTouched] = useState(false);
  const [seen, setSeen] = useState(false);
  useInView(root, '0px 0px -30% 0px');

  useEffect(() => {
    const el = canvas.current!;
    let f: NumeralField | null = null;
    const resize = new ResizeObserver(() => f?.resize());
    // Built on arrival, so the numerals fall into place in view.
    const observer = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting && !f) { f = field.current = new NumeralField(el, prefersReducedMotion()); resize.observe(el); }
      f?.setVisible(e.isIntersecting);
    });
    const move = (e: PointerEvent) => f?.setPointer({ x: e.clientX, y: e.clientY });
    const leave = () => f?.setPointer(null);
    const recolor = () => f?.recolor();
    observer.observe(el);
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    window.addEventListener(THEME_EVENT, recolor);
    return () => {
      observer.disconnect(); resize.disconnect();
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave);
      window.removeEventListener(THEME_EVENT, recolor);
      f?.destroy(); field.current = null;
    };
  }, []);

  useEffect(() => { field.current?.setForm(form); }, [form]);
  useEffect(() => {
    if (!seen || touched || prefersReducedMotion()) return;
    const id = window.setInterval(() => setForm((f) => FORMS[(FORMS.indexOf(f) + 1) % FORMS.length]), 4500);
    return () => clearInterval(id);
  }, [seen, touched]);

  const word = (f: Form) => <button type="button" aria-pressed={form === f} onClick={() => { setTouched(true); setForm(f); }}>{f}</button>;
  return (
    <section className="quote" ref={root} aria-label="In short">
      <p className="hand"><span>I work between</span><span>{word('numbers')}, {word('people')}</span><span>and {word('execution')}.</span></p>
      <canvas ref={canvas} aria-hidden="true" />
    </section>
  );
}

export function Footer() {
  const [copied, setCopied] = useState('');
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(''), 2500);
    return () => clearTimeout(id);
  }, [copied]);
  const copy = () => navigator.clipboard.writeText(PROFILE.email).then(() => setCopied('Copied'), () => setCopied('Couldn’t copy'));
  return (
    <footer className="foot" id="contact">
      <div className="foot__row">
        <p className="statement">Let’s build something.</p>
        <ul className="links"><li>Menu</li><li><a href="#allyourss">Allyourss</a></li><li><a href="#work">Work</a></li><li><a href="#about">About</a></li><li><a href="#home">Back to top</a></li></ul>
        <ul className="links"><li>Contact</li><li><a href={`mailto:${PROFILE.email}`}>Email</a></li><li><button type="button" onClick={copy}><span role="status">{copied || 'Copy email'}</span></button></li><li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li></ul>
      </div>
      <p className="foot__word" aria-hidden="true">deevij</p>
    </footer>
  );
}
