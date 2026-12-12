import { RefObject, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const matches = (query: string) => window.matchMedia(query).matches;
export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');

let lenis: Lenis | null = null;

export function scrollToTarget(target: number | HTMLElement, immediate = false) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate, force: true, duration: 1.2 });
  } else {
    const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'instant' });
  }
}

/** Smooth scrolling, kept in step with ScrollTrigger. Off under reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const instance = new Lenis({ lerp: 0.12 });
      const raf = (time: number) => instance.raf(time * 1000);
      lenis = instance;
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        instance.destroy();
        lenis = null;
      };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
}

export interface MotionConditions {
  wide: boolean;
}

/** Runs GSAP work scoped to `ref`. Skipped under reduced motion, cleaned up on unmount and breakpoint change. */
export function useMotion(ref: RefObject<HTMLElement | null>, setup: (conditions: MotionConditions) => void | (() => void)) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref.current ?? undefined);
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (context) => {
      const { ok, wide } = context.conditions as { ok: boolean; wide: boolean };
      return ok ? setup({ wide }) : undefined;
    });
    return () => mm.revert();
    // Each component passes a setup that does not depend on changing props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Adds `is-in` the first time the element enters the viewport. CSS does the rest. */
export function useInView(ref: RefObject<Element | null>, rootMargin = '0px 0px -12% 0px') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('is-in');
        observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
}

export { gsap, ScrollTrigger };

/** Holds the page still while a dialog is open, so the wheel scrolls the dialog. */
export const pauseScroll = (paused: boolean) => (paused ? lenis?.stop() : lenis?.start());
