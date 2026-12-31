import React, { useCallback, useRef, useState } from 'react';
import { CAMPUS } from '../data/portfolioData';
import { gsap, prefersReducedMotion, scrollToTarget, useMotion } from '../lib/motion';
import { FlipPhoto } from '../types';

const TILT = ['-2deg', '1.6deg'];
const two = (n: number) => String(n).padStart(2, '0');

/** A photograph that turns over to its pointers. */
function Flip({ p, tilt }: { p: FlipPhoto; tilt: string }) {
  const [back, setBack] = useState(false);
  return (
    <button type="button" className="flip" aria-pressed={back} onClick={() => setBack(!back)} style={{ '--ratio': p.width / p.height, '--tilt': tilt } as React.CSSProperties}>
      <span className="flip__in">
        <span className="flip__face" aria-hidden={back}>
          <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
          <span className="flip__foot">{p.caption}<i>flip ↻</i></span>
        </span>
        <span className="flip__face flip__face--back" aria-hidden={!back}>
          <b>{p.heading}</b>
          <span className="flip__points">{p.points.map((line) => <span key={line}>{line}</span>)}</span>
          <span className="flip__foot"><i>flip back ↻</i></span>
        </span>
      </span>
    </button>
  );
}

/** Life at Masters' Union, as one long strip. Scrolling slides it sideways on wide screens; elsewhere it swipes. */
export function Campus() {
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [at, setAt] = useState(-1);

  const travel = () => Math.max(1, strip.current!.offsetWidth - root.current!.clientWidth);
  const chapters = () => [...strip.current!.querySelectorAll<HTMLElement>('.campus__chapter')];

  const mark = useCallback((x: number) => {
    bar.current!.style.transform = `scaleX(${Math.min(1, Math.max(0, x / travel()))})`;
    const middle = x + root.current!.clientWidth * 0.5;
    setAt(chapters().filter((el) => el.offsetLeft < middle).length - 1);
  }, []);

  useMotion(root, ({ wide }) => {
    if (!wide) return;
    const el = root.current!;
    el.classList.add('is-pinned');
    view.current!.scrollLeft = 0;
    const size = () => { el.style.height = `calc(100svh + ${travel()}px)`; };
    size();
    gsap.to(strip.current, {
      x: () => -travel(),
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, onRefreshInit: size, onUpdate: (self) => mark(self.progress * travel()) },
    });
    return () => { el.classList.remove('is-pinned'); el.style.height = ''; };
  });

  /** Brings a point of the strip to the left edge, whichever way the strip is moving. */
  const slideTo = (x: number) => {
    const to = Math.min(travel(), Math.max(0, x));
    if (root.current!.classList.contains('is-pinned')) scrollToTarget(root.current!.getBoundingClientRect().top + window.scrollY + to);
    else view.current!.scrollTo({ left: to, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  };
  const jump = (i: number) => slideTo(chapters()[i].offsetLeft - parseFloat(getComputedStyle(strip.current!).paddingLeft));

  /** Keyboard focus can land on a photograph that is off screen; the pinned strip has to follow it. */
  const onFocus = (e: React.FocusEvent) => {
    const el = e.target as HTMLElement;
    if (!el.matches(':focus-visible') || !root.current!.classList.contains('is-pinned')) return;
    const box = el.getBoundingClientRect();
    if (box.left >= 0 && box.right <= window.innerWidth) return;
    slideTo(box.left - strip.current!.getBoundingClientRect().left + box.width / 2 - window.innerWidth / 2);
  };

  return (
    <section className="campus" id="campus" data-theme="dark" ref={root} tabIndex={-1} aria-labelledby="campus-title">
      <div className="campus__pin">
        <nav className="campus__rail" aria-label="At Masters’ Union">
          <ol>{CAMPUS.map((c, i) => <li key={c.id}><button type="button" aria-current={at === i ? 'true' : undefined} onClick={() => jump(i)}><b>{two(i + 1)}</b>{c.short}</button></li>)}</ol>
          <span className="campus__bar" aria-hidden="true"><i ref={bar} /></span>
        </nav>
        <div className="campus__view" ref={view} onScroll={(e) => { if (!root.current!.classList.contains('is-pinned')) mark(e.currentTarget.scrollLeft); }}>
          <div className="campus__strip" ref={strip} onFocus={onFocus}>
            <div className="campus__intro">
              <h2 id="campus-title">At Masters’ Union</h2>
              <p className="campus__note">built, pitched and played between classes</p>
              <div className="campus__keys">{CAMPUS.map((c, i) => <button type="button" key={c.id} onClick={() => jump(i)}><b>{two(i + 1)}</b>{c.short}</button>)}</div>
            </div>
            {CAMPUS.map((c, i) => (
              <article className="campus__chapter" key={c.id} aria-labelledby={`campus-${c.id}`}>
                <div className="campus__copy">
                  <p className="campus__tag">{two(i + 1)} · {c.tag}</p>
                  <h3 id={`campus-${c.id}`}>{c.title}</h3>
                  <p className="campus__line">{c.line}</p>
                  <p className="campus__big"><b>{c.big.value}</b><span>{c.big.label}</span></p>
                  <ul className="campus__chips">{c.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
                  <p className="campus__role">{c.role}{c.link && <a href={c.link.href} target="_blank" rel="noreferrer">{c.link.label} ↗<span className="sr-only"> (opens in a new tab)</span></a>}</p>
                </div>
                {c.photos.map((p, n) => <Flip key={p.src} p={p} tilt={TILT[n % TILT.length]} />)}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
