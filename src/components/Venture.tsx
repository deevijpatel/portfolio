import React, { useRef } from 'react';
import { Products } from './Products';
import { PROJECTS } from '../data/portfolioData';
import { gsap, useMotion } from '../lib/motion';
import { caseHref } from '../lib/router';
import { playUiSound } from '../utils/sound';

const BOTTLE = 'M70 130 Q70 100 100 100 H200 Q230 100 230 130 V500 H70 Z';
const rupees = new Intl.NumberFormat('en-IN');

/** Allyourss, told by scrolling: the shelf fills, the stock sells, the margin remains. Static under reduced motion. */
export function Venture() {
  const root = useRef<HTMLElement>(null);
  const project = PROJECTS[0];

  useMotion(root, () => {
    const el = root.current!;
    el.classList.add('is-live');
    const $ = gsap.utils.selector(el);
    const [open, channels, revenue, margin] = $('.venture__scene');
    const money = $('[data-money]')[0];
    const percent = $('[data-percent]')[0];
    const finalMoney = money.textContent;
    const finalPercent = percent.textContent;
    const state = { money: 0, percent: 0 };

    gsap.fromTo($('.shelf__item svg'), { yPercent: -420, rotate: (i) => (i % 2 ? 40 : -40) }, {
      yPercent: 0, rotate: 0, ease: 'bounce.out', stagger: 0.12, duration: 1,
      scrollTrigger: { trigger: el, start: 'top 55%', end: 'top -55%', scrub: 0.4 },
    });

    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4 } });
    const leave = (scene: Element, at: number) => tl.to(scene, { yPercent: -30, autoAlpha: 0, duration: 0.5 }, at);

    gsap.set([channels, revenue, margin], { autoAlpha: 0 });
    leave(open, 2);
    tl.set(channels, { autoAlpha: 1 }, 2.4)
      .fromTo($('.venture__channel'), { xPercent: (i) => (i % 2 ? 130 : -130) }, { xPercent: 0, stagger: 0.3, duration: 0.8, ease: 'power3.out' }, 2.4)
      .to($('.shelf__item'), { y: -24, stagger: { each: 0.06, yoyo: true, repeat: 1 }, duration: 0.25 }, 3);
    leave(channels, 4.4);
    tl.fromTo(revenue, { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, immediateRender: false }, 4.6)
      .to(state, { money: 200000, duration: 1.8, ease: 'none', onUpdate: () => { money.textContent = state.money >= 199999 ? finalMoney : '₹' + rupees.format(Math.round(state.money / 100) * 100); } }, 5)
      .to($('.shelf__spot'), { x: () => innerWidth * 1.1, duration: 0.9, ease: 'power2.in', stagger: { each: 0.1, from: 'end' } }, 5);
    leave(revenue, 7.4);
    tl.to($('.shelf'), { autoAlpha: 0, duration: 0.3 }, 7.4);
    tl.fromTo(margin, { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, immediateRender: false }, 7.6)
      .fromTo($('.venture__fill'), { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: 'power1.inOut' }, 8)
      .to(state, { percent: 46, duration: 1.4, ease: 'power1.inOut', onUpdate: () => { percent.textContent = Math.round(state.percent) + '%'; } }, 8)
      .to({}, { duration: 0.8 });

    return () => {
      el.classList.remove('is-live');
      money.textContent = finalMoney;
      percent.textContent = finalPercent;
    };
  });

  return (
    <section className="venture" id="allyourss" tabIndex={-1} aria-labelledby="venture-title" ref={root}>
      <div className="venture__stage">
        <a className="venture__link" href={caseHref(project.id)} onClick={() => playUiSound('open')}>See the case<span className="sr-only">: Allyourss</span></a>
        <div className="venture__scene">
          <h2 className="venture__title" id="venture-title">{project.title}</h2>
          <p className="venture__line">The dropshipping brand I co‑founded.</p>
        </div>
        <div className="venture__scene venture__scene--channels">
          <p className="venture__channel">Website</p>
          <p className="venture__channel">Meta ads</p>
          <p className="venture__channel">Pop-up stalls</p>
        </div>
        <div className="venture__scene">
          <p className="venture__number"><span className="sr-only">₹2,00,000+</span><span data-money aria-hidden="true">₹2,00,000+</span></p>
          <p className="venture__line">sold in two months</p>
        </div>
        <div className="venture__scene venture__scene--margin">
          <div>
            <p className="venture__number venture__number--big"><span className="sr-only">46%</span><span data-percent aria-hidden="true">46%</span></p>
            <p className="venture__line">gross margin</p>
          </div>
          <svg viewBox="60 0 180 504" aria-hidden="true">
            <clipPath id="bottle"><path d={BOTTLE} /></clipPath>
            <g clipPath="url(#bottle)"><rect className="venture__fill" x="70" y="316" width="160" height="184" /></g>
            <path className="venture__glass" d={BOTTLE} />
            <path className="venture__cap" d="M135 50h30v50h-30zM80 26h85v24H80z" />
          </svg>
        </div>
        <Products />
      </div>
    </section>
  );
}
