import React, { useState } from 'react';
import { Icon } from './Icon';
import { ANSWERS } from '../data/portfolioData';

const UNKNOWN = 'Good question. Email me and I’ll answer it myself.';

/** Answers come from a short list, matched by keyword. There is no model behind it. */
export function Ask() {
  const [text, setText] = useState('');
  const [reply, setReply] = useState('');
  const ask = (q: string) => {
    const query = q.trim().toLowerCase();
    if (!query) return;
    setText(q);
    setReply(ANSWERS.find((a) => a.ask.toLowerCase() === query || a.words.some((w) => query.includes(w)))?.reply ?? UNKNOWN);
  };
  return (
    <section className="block ask" id="ask" aria-labelledby="ask-title">
      <h2 id="ask-title" className="title">Ask me anything…</h2>
      <form className="ask__box" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" placeholder="Ask about my work…" />
        <button type="submit" aria-label="Ask"><Icon name="up" /></button>
      </form>
      <p className="ask__reply" role="status" key={reply}>{reply.split(' ').map((w, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{w} </span>)}</p>
      <div className="ask__chips">{ANSWERS.map((a) => <button type="button" key={a.ask} className="btn" onClick={() => ask(a.ask)}>{a.ask}</button>)}</div>
    </section>
  );
}
