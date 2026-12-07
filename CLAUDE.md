# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (React 19 + TypeScript + Vite 6 + Tailwind CSS v4, GSAP + Lenis for motion), originally scaffolded from a Google AI Studio template. There is no backend or test suite.

## Commands

- `npm install` — install dependencies
- `npm run dev` — dev server on http://localhost:3000 (binds 0.0.0.0)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build
- `npm run lint` — type-check only (`tsc --noEmit`); there is no ESLint/Prettier config

## Architecture

- **Content lives in data, not components.** `src/data/portfolioData.ts` holds nearly all copy, typed by `src/types.ts`. Edit text there. Never invent achievements.
- **Routing.** `src/lib/router.ts` uses the hash: `#/work/:id` is a case page, `#section` is an anchor. `src/App.tsx` intercepts in-page links, runs the six-bar wipe, and restores home scroll on Back.
- **Motion.** All of it goes through `src/lib/motion.ts`: GSAP + ScrollTrigger for scrubbed work (`useMotion`, which handles reduced motion, breakpoints and cleanup), Lenis for smooth scroll, and `useInView`, which adds `is-in` so CSS can run entrances. Do not add a second animation library.
- **Hero.** `src/lib/numeralField.ts` draws a canvas of digits that assembles into a chart, people or an arrow. The nouns in the hero sentence switch it. It sleeps when still or off screen.
- **Adding a project.** Extend `interactiveType` in `types.ts`, add artwork in `ProjectArt.tsx`, and a `.panel--<type>` colour rule in `index.css`.
- **Styling.** Design and motion tokens are at the top of `src/index.css`, followed by one block per section. Monochrome plus one lime marker (`--mark`); dark theme via `data-theme` on `<html>`, set before paint in `index.html`. The main breakpoint is 900px, in both CSS and JS.
- **Entrance styles** must only hide things inside `prefers-reduced-motion: no-preference`.
- **UI sound.** `src/utils/sound.ts` is a Web Audio synth, muted by default.
- **Path alias.** `@/` resolves to the repo root (not `src/`).

`docs/research/` records what was observed on the design reference; `docs/plans/` has the design decisions.

## AI Studio leftovers

- `vite.config.ts` contains an AI Studio media plugin and a dev-only `/api/upload-profile` endpoint that writes images into `public/`; nothing uses it.
- `DISABLE_HMR=true` disables HMR and file watching.
- `GEMINI_API_KEY`/`APP_URL` in `.env.example`, and the `@google/genai`, `express` and `dotenv` dependencies, are unused by `src/`.
