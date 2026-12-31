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

- **Content lives in data, not components.** `src/data/portfolioData.ts` holds most copy, typed by `src/types.ts`, and follows the owner's resume. Never invent achievements.
- **One page.** `src/App.tsx` stacks the sections and turns `#section` links into Lenis scrolls. The site is deliberately low on words: prefer a drawing or a number to a sentence.
- **Motion.** `src/lib/motion.ts`: GSAP + ScrollTrigger for scrubbed work (`useMotion`, which handles reduced motion and cleanup), Lenis for smooth scroll, and `useInView`, which adds `is-in` so CSS can run entrances. Do not add a second animation library.
- **Canvases.** `Sphere.tsx`, `Graph.tsx` and `src/lib/numeralField.ts` (closing section) stop when off screen and draw one still frame under reduced motion.
- **Adding a project.** Extend `Project['id']` in `types.ts`, add artwork in `ProjectArt.tsx`, a `.plate--<id>` colour in `index.css`, and its pop-up text in `DETAILS`. Invented chart data must be labelled "Illustrative".
- **Adding a case study.** Append to `CASE_STUDIES` in `portfolioData.ts`. Put the deck PDF, if there is one, and the brand logo (the card cover) under `public/case-studies/`. Cards are in `Cases.tsx`, their popup in `CaseSheet.tsx`; keep the copy short. Project pop-ups use `Story.tsx`.
- **At Masters' Union.** `Campus.tsx` reads `CAMPUS` in `portfolioData.ts`: a pinned strip that slides sideways from 900px up, a swipe row on phones and under reduced motion. Photos flip to their pointers. Add a chapter by adding to the data.
- **Styling.** Tokens are at the top of `src/index.css`, followed by one block per section. There is no theme switch: the hero, campus strip, loader and footer carry `data-theme="dark"`, everything between sits on light grey (`--page`), and the dock takes the tone of whatever is behind it. Breakpoints: 768px and 900px.
- **Entrance styles** must only hide things inside `prefers-reduced-motion: no-preference`.
- **Path alias.** `@/` resolves to the repo root (not `src/`).

`docs/research/` records what was observed on the design reference; `docs/plans/` has the design decisions.

## AI Studio leftovers

- `vite.config.ts` contains an AI Studio media plugin; nothing uses it.
- `DISABLE_HMR=true` disables HMR and file watching.
- `GEMINI_API_KEY`/`APP_URL` in `.env.example`, and the `@google/genai`, `express` and `dotenv` dependencies, are unused by `src/`.
