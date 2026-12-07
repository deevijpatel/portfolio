import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Figures } from './components/Figures';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { CaseStudy } from './components/CaseStudy';
import { Cursor } from './components/Cursor';
import { EASE, ScrollTrigger, gsap, prefersReducedMotion, scrollToTarget, useSmoothScroll } from './lib/motion';
import { caseFromHash, sectionFromHash } from './lib/router';
import { SELECTED_PROJECTS } from './data/portfolioData';

const HOME_TITLE = 'Deevij Patel — Finance, Strategy & Operations';

export default function App() {
  const [caseId, setCaseId] = useState(caseFromHash);
  const shown = useRef(caseId);
  const homeScroll = useRef(0);
  const wipe = useRef<HTMLDivElement>(null);
  const project = SELECTED_PROJECTS.find((p) => p.id === caseId);

  useSmoothScroll();

  useEffect(() => {
    document.title = project ? `${project.displayTitle} — Deevij Patel` : HOME_TITLE;
  }, [project]);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    let timeline: gsap.core.Timeline | null = null;
    let returning = false;

    const goToSection = () => {
      const section = sectionFromHash();
      if (!section) return;
      scrollToTarget(section);
      section.focus({ preventScroll: true });
    };

    /** Shows whatever the address bar now says. Safe to call late: it re-reads the hash. */
    const swap = () => {
      const next = caseFromHash();
      flushSync(() => setCaseId(next));
      shown.current = next;
      ScrollTrigger.refresh();
      // Back and forward return to where the reader left off; links go to their section.
      const section = next || returning ? null : sectionFromHash();
      scrollToTarget(section ?? (next ? 0 : homeScroll.current), true);
      const focus = next ? document.querySelector<HTMLElement>('[data-page-title]') : section;
      focus?.focus({ preventScroll: true });
    };

    const onPopState = () => { returning = true; onHashChange(); };

    const onHashChange = () => {
      const next = caseFromHash();
      if (next === shown.current) {
        timeline?.progress(1);
        if (!next) goToSection();
        return;
      }
      timeline?.kill();
      const bars = wipe.current!.children;
      if (prefersReducedMotion() || document.hidden) {
        gsap.set(bars, { scaleY: 0 });
        swap();
        return;
      }
      timeline = gsap
        .timeline()
        .set(bars, { transformOrigin: '50% 100%' })
        .to(bars, { scaleY: 1, duration: 0.55, ease: EASE.inOut, stagger: 0.05 })
        .add(swap)
        .set(bars, { transformOrigin: '50% 0%' })
        .to(bars, { scaleY: 0, duration: 0.65, ease: EASE.inOut, stagger: 0.05 });
    };

    /** Handles in-page links so a repeat click still scrolls and the browser never jumps. */
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (!shown.current) homeScroll.current = window.scrollY;
      const hash = link.getAttribute('href')!;
      if (hash === location.hash) {
        if (!shown.current) goToSection();
        return;
      }
      history.pushState(null, '', hash);
      returning = false;
      onHashChange();
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick);
    const initial = requestAnimationFrame(() => {
      const section = sectionFromHash();
      if (section && !shown.current) scrollToTarget(section, true);
    });
    return () => {
      cancelAnimationFrame(initial);
      timeline?.kill();
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const skip = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector<HTMLElement>(project ? '[data-page-title]' : '#work');
    if (!target) return;
    scrollToTarget(target, true);
    target.focus({ preventScroll: true });
  };

  return (
    <>
      <a className="skip" href="#work" onClick={skip}>Skip to content</a>
      <Header onCase={!!project} />
      <main key={caseId ?? 'home'}>
        {project ? (
          <CaseStudy project={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <Figures />
            <About />
            <Expertise />
            <Experience />
          </>
        )}
      </main>
      <Contact />
      <Cursor />
      <div className="wipe" ref={wipe} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} />)}
      </div>
    </>
  );
}
