import React, { useEffect, useRef } from 'react';
import { Icon } from './Icon';
import { pauseScroll } from '../lib/motion';
import { CaseStudy } from '../types';

const CLOSE_MS = 160;
const SWIPE_PX = 80;

/** One case study on a taped black sheet: a popup on wide screens, a bottom sheet on phones. */
export function CaseSheet({ c, onClose }: { c: CaseStudy; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const done = useRef(onClose);
  done.current = onClose;
  const timer = useRef(0);
  const drag = useRef<number | null>(null);

  const close = () => {
    const dialog = ref.current!;
    if (dialog.classList.contains('is-closing')) return;
    dialog.classList.add('is-closing');
    timer.current = window.setTimeout(() => dialog.close(), CLOSE_MS);
  };

  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    const onCancel = (e: Event) => { e.preventDefault(); close(); };
    // A stale close event (StrictMode closes and reopens the dialog) is ignored while it is open.
    const onNativeClose = () => { if (!dialog.open) done.current(); };
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('close', onNativeClose);
    dialog.showModal();
    panel.current!.focus({ preventScroll: true });
    pauseScroll(true);
    return () => {
      window.clearTimeout(timer.current);
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('close', onNativeClose);
      pauseScroll(false);
      if (dialog.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const trapTab = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const items = [...ref.current!.querySelectorAll<HTMLElement>('a[href], button')];
    const first = items[0];
    const last = items[items.length - 1];
    const now = document.activeElement;
    if (e.shiftKey && (now === first || now === panel.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && now === last) { e.preventDefault(); first.focus(); }
  };

  /** Phones: pull the sheet down from its top edge to dismiss it. */
  const onTouchStart = (e: React.TouchEvent) => {
    drag.current = window.innerWidth < 640 && panel.current!.scrollTop <= 0 ? e.touches[0].clientY : null;
  };
  const pulled = (e: React.TouchEvent) => (drag.current === null ? 0 : Math.max(0, e.changedTouches[0].clientY - drag.current));
  const onTouchMove = (e: React.TouchEvent) => { if (drag.current !== null) ref.current!.style.translate = `0 ${pulled(e)}px`; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (pulled(e) > SWIPE_PX) close();
    else ref.current!.style.translate = '';
    drag.current = null;
  };

  return (
    <dialog
      className="sheet tape" ref={ref} role="dialog" aria-modal="true" aria-labelledby="sheet-title" data-lenis-prevent
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onKeyDown={trapTab} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
    >
      <button type="button" className="sheet__close" aria-label="Close" onClick={close}><Icon name="close" /></button>
      <div className="sheet__panel" ref={panel} tabIndex={-1}>
        <p className="sheet__label">{c.category} · {c.year}</p>
        <h3 id="sheet-title">{c.title}</h3>
        <p className="sheet__role">{c.role}</p>
        <p className="sheet__lede">{c.lede}</p>
        <ul className="sheet__badges">{c.badges.map((b) => <li key={b}>★ {b}</li>)}</ul>
        <ul className="sheet__chips">
          {c.skills.map((s) => <li key={s}>{s}</li>)}
          {c.link && <li className="sheet__link"><a href={c.link.href} target="_blank" rel="noreferrer">{c.link.label} ↗<span className="sr-only"> (opens in a new tab)</span></a></li>}
        </ul>
        <h4 className="sheet__label">Context</h4>
        <p>{c.context}</p>
        <h4 className="sheet__label">{c.stepsLabel}</h4>
        <ol className="sheet__steps">{c.steps.map((s, i) => <li key={s}><b aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
      </div>
    </dialog>
  );
}
