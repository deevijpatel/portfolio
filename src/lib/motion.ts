import { RefObject, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Motion tokens. The CSS equivalents live in index.css as --t-* and --ease-*. */
export const DUR = { quick: 0.25, base: 0.6, slow: 0.9 };
export const EASE = { out: 'power4.out', inOut: 'power4.inOut', spring: 'elastic.out(1, 0.45)' };

const matches = (query: string) => window.matchMedia(query).matches;
export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');
export const hasFinePointer = () => matches('(hover: hover) and (pointer: fine)');

let lenis: Lenis | null = null;

export const pauseScroll = (paused: boolean) => (paused ? lenis?.stop() : lenis?.start());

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

/** Pulls an element toward the pointer, then springs it home. */
export function useMagnetic(ref: RefObject<HTMLElement | null>, strength = 0.22) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const move = (e: PointerEvent) => {
      const x = Number(gsap.getProperty(el, 'x'));
      const y = Number(gsap.getProperty(el, 'y'));
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left - x + r.width / 2)) * strength,
        y: (e.clientY - (r.top - y + r.height / 2)) * strength,
        duration: DUR.base,
        ease: EASE.out,
        overwrite: true,
      });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: EASE.spring, overwrite: true });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(el);
    };
  }, [ref, strength]);
}

export { gsap, ScrollTrigger };
