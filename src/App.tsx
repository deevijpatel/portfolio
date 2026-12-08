import React, { useEffect } from 'react';
import { About } from './components/About';
import { Ask } from './components/Ask';
import { Footer, Quote } from './components/Close';
import { Dock } from './components/Dock';
import { Graph } from './components/Graph';
import { Hero } from './components/Hero';
import { Loader } from './components/Loader';
import { Places } from './components/Places';
import { Venture } from './components/Venture';
import { Wall } from './components/Wall';
import { Work } from './components/Work';
import { scrollToTarget, useSmoothScroll } from './lib/motion';

export default function App() {
  useSmoothScroll();

  useEffect(() => {
    /** In-page links glide, and a repeat click still scrolls. */
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      e.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      scrollToTarget(section);
      section.focus({ preventScroll: true });
    };
    const onPop = () => { const el = document.getElementById(location.hash.slice(1) || 'home'); if (el) scrollToTarget(el, true); };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    const initial = requestAnimationFrame(() => { if (location.hash) onPop(); });
    return () => { cancelAnimationFrame(initial); document.removeEventListener('click', onClick); window.removeEventListener('popstate', onPop); };
  }, []);

  return (
    <>
      <a className="skip" href="#allyourss">Skip to content</a>
      <Dock />
      <main>
        <Hero />
        <Places />
        <Venture />
        <Wall />
        <Work />
        <Ask />
        <About />
        <Graph />
        <Quote />
      </main>
      <Footer />
      <div className="haze haze--top" aria-hidden="true" />
      <div className="haze haze--bottom" aria-hidden="true" />
      <Loader />
    </>
  );
}
