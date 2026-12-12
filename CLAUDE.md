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

- **Content lives in data, not components.** `src/data/portfolioData.ts` holds most copy, typed by `src/types.ts`, and follows the owner's resume. Never invent achievements. A few resume figures are repeated as labels in `About.tsx`.
- **One page.** `src/App.tsx` stacks the sections and turns `#section` links into Lenis scrolls. The site is deliberately low on words: prefer a drawing or a number to a sentence.
- **Motion.** `src/lib/motion.ts`: GSAP + ScrollTrigger for scrubbed work (`useMotion`, which handles reduced motion and cleanup), Lenis for smooth scroll, and `useInView`, which adds `is-in` so CSS can run entrances. Do not add a second animation library.
- **Canvases.** `Sphere.tsx`, `Graph.tsx` and `src/lib/numeralField.ts` (closing section) stop when off screen and draw one still frame under reduced motion.
- **Adding a project.** Extend `Project['id']` in `types.ts`, add artwork in `ProjectArt.tsx`, a `.plate--<id>` colour in `index.css`, and its pop-up text in `DETAILS`. Invented chart data must be labelled "Illustrative".
- **Adding a case study.** Append to `CASE_STUDIES` in `portfolioData.ts`. Put the deck PDF and slide images (1280x720 webp) under `public/case-studies/`. Pop-ups for both use `Story.tsx`.
- **Ask box.** `Ask.tsx` matches keywords against `ANSWERS`; there is no model behind it.
- **Styling.** Tokens are at the top of `src/index.css`, followed by one block per section. Dark theme via `data-theme` on `<html>`, set before paint in `index.html`. Breakpoints: 768px and 900px.
- **Entrance styles** must only hide things inside `prefers-reduced-motion: no-preference`.
- **Path alias.** `@/` resolves to the repo root (not `src/`).

`docs/research/` records what was observed on the design reference; `docs/plans/` has the design decisions.

## AI Studio leftovers

- `vite.config.ts` contains an AI Studio media plugin; nothing uses it.
- `DISABLE_HMR=true` disables HMR and file watching.
- `GEMINI_API_KEY`/`APP_URL` in `.env.example`, and the `@google/genai`, `express` and `dotenv` dependencies, are unused by `src/`.
