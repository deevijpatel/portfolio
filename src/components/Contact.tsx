import React, { useEffect, useRef, useState } from 'react';
import { FlexType } from './Type';
import { PROFILE } from '../data/portfolioData';
import { scrollToTarget, useMagnetic } from '../lib/motion';
import { playUiSound } from '../utils/sound';

const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

export function Contact() {
  const email = useRef<HTMLAnchorElement>(null);
  const linkedin = useRef<HTMLAnchorElement>(null);
  const top = useRef<HTMLButtonElement>(null);
  const [time, setTime] = useState(() => clock.format(new Date()));
  const [copied, setCopied] = useState('');
  useMagnetic(email);
  useMagnetic(linkedin);
  useMagnetic(top);

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock.format(new Date())), 10_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(''), 2500);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    playUiSound('click');
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied('Copied');
    } catch {
      setCopied('Copy failed. Select the address instead.');
    }
  };

  return (
    <footer className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">
        <a href={`mailto:${PROFILE.email}`} data-cursor="Write to me"><FlexType text="Let’s talk" /></a>
      </h2>
      <div className="contact__row">
        <div className="contact__links">
          <a ref={email} className="contact__link" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a ref={linkedin} className="contact__link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
        <div className="contact__side">
          <p>{PROFILE.status}</p>
          <p>{time} in India</p>
          <p><button type="button" onClick={copy}>Copy email</button> <span role="status">{copied}</span></p>
        </div>
      </div>
      <div className="contact__end">
        <p>© {new Date().getFullYear()} Deevij Patel</p>
        <button ref={top} type="button" onClick={() => {
          playUiSound('pop');
          scrollToTarget(0);
          document.querySelector<HTMLElement>('.header__home')?.focus({ preventScroll: true });
        }}>Back to top</button>
      </div>
    </footer>
  );
}
