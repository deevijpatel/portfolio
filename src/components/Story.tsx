import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { pauseScroll } from '../lib/motion';
import { Detail, Focus, Media, Stat } from '../types';

/** Photographs and documents, laid on the card like prints. One landscape print sits alone. */
const Prints = ({ media }: { media: Media[] }) => (
  <div className={`story__photos story__photos--${media.length}`}>
    {media.map((m) => (
      <figure className="print" key={m.src}><img src={m.src} alt={m.alt} width={m.width} height={m.height} decoding="async" /><figcaption>{m.caption}</figcaption></figure>
    ))}
  </div>
);

/** A deck as a strip of slides: swipe, scroll or use the arrows. Images load as they come near. */
function Slides({ slides, title }: { slides: string[]; title: string }) {
  const strip = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const go = (step: number) => {
    const el = strip.current!;
    el.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, at + step)) * el.clientWidth, behavior: 'smooth' });
  };
  return (
    <div className="slides">
      <ol className="slides__strip" ref={strip} tabIndex={0} aria-label={`${title} deck, ${slides.length} slides`} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((src, i) => (
          <li key={src}><img src={src} alt={`Slide ${i + 1} of ${slides.length}`} width={1280} height={720} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" /></li>
        ))}
      </ol>
      <div className="slides__bar">
        <button type="button" aria-label="Previous slide" disabled={at === 0} onClick={() => go(-1)}><Icon name="left" /></button>
        <span aria-live="polite">{at + 1} / {slides.length}</span>
        <button type="button" aria-label="Next slide" disabled={at === slides.length - 1} onClick={() => go(1)}><Icon name="right" /></button>
      </div>
    </div>
  );
}

export interface StoryProps {
  title: string;
  role: string;
  focus: Focus[];
  stats: Stat[];
  detail: Detail;
  /** Shown when the detail has no photographs or slides. */
  art?: React.ReactNode;
  heading?: string;
  onClose: () => void;
}

/** The pop-up with the whole story of one piece of work. A native dialog, so focus, Escape and the backdrop come for free. */
export function Story({ title, role, focus, stats, detail: d, art, heading = 'What I did', onClose }: StoryProps) {
  const ref = useRef<HTMLDialogElement>(null);

  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    // Escape closes the dialog natively; tell the parent. The close event arrives a moment after
    // close(), so a stale one (from StrictMode's rehearsal unmount in development, which closes
    // and reopens the dialog) is ignored when the dialog is open again by then.
    const onNativeClose = () => { if (!dialog.open) close.current(); };
    dialog.addEventListener('close', onNativeClose);
    dialog.showModal();
    pauseScroll(true);
    return () => {
      dialog.removeEventListener('close', onNativeClose);
      pauseScroll(false);
      if (dialog.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog className={d.slides ? 'story story--wide' : 'story'} ref={ref} aria-labelledby="story-title" data-lenis-prevent onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="story__inner">
        <button type="button" className="story__close" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        <p className="story__meta">{d.place} · {d.period}</p>
        <h3 id="story-title">{title}</h3>
        <p className="story__line">{d.context}</p>
        {d.slides ? <Slides slides={d.slides} title={title} /> : d.media ? <Prints media={d.media} /> : art}
        <dl className="story__stats">{stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}</dl>
        <h4>{heading}</h4>
        <ul className="story__did">{d.did.map((line, i) => <li key={line} style={{ '--i': i } as React.CSSProperties}>{line}</li>)}</ul>
        <div className="story__foot">
          <p><span>{role}</span>{focus.map((f) => <span className="grid__tag" key={f}>{f}</span>)}{d.tools?.map((t) => <span className="grid__tag grid__tag--soft" key={t}>{t}</span>)}</p>
          {d.link && <a className="btn btn--shine" href={d.link.href} target="_blank" rel="noreferrer">{d.link.label} <Icon name="out" /><span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
    </dialog>
  );
}
