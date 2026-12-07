import React, { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion, useInView } from '../lib/motion';

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Display words that condense out of a blur, one by one, when first seen. */
export function Settle({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useInView(ref);
  return (
    <span ref={ref} className="settle">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span className="settle__unit" style={order(i)}>{word}</span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}

/** A full-width word whose letters thin out under the pointer. Letters stay justified, so it never overflows. */
export function FlexType({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useInView(ref, '0px');

  useEffect(() => {
    const el = ref.current!;
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const letters = [...el.querySelectorAll<HTMLElement>('.flextype__letter')];
    const state = letters.map(() => 0);
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;

    const tick = () => {
      const reach = innerWidth * 0.16;
      const boxes = letters.map((l) => l.getBoundingClientRect());
      let moving = false;
      letters.forEach((letter, i) => {
        const b = boxes[i];
        const d = pointer ? Math.hypot(pointer.x - (b.left + b.width / 2), pointer.y - (b.top + b.height / 2)) : Infinity;
        const step = (Math.max(0, 1 - d / reach) - state[i]) * 0.14;
        if (Math.abs(step) < 0.001) return;
        moving = true;
        state[i] += step;
        letter.style.fontVariationSettings = `"wght" ${Math.round(700 - 480 * state[i])}, "wdth" ${Math.round(100 - 25 * state[i])}`;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { raf ||= requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY }; wake(); };
    const leave = () => { pointer = null; wake(); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  let n = 0;
  return (
    <span ref={ref} className="settle flextype">
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word) => (
        <span className="flextype__word" aria-hidden="true" key={word}>
          {[...word].map((letter) => {
            const i = n++;
            return <span className="settle__unit flextype__letter" key={i} style={order(i)}>{letter}</span>;
          })}
        </span>
      ))}
    </span>
  );
}
