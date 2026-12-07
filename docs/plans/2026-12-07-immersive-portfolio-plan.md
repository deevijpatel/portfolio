# Immersive portfolio rebuild

**Goal.** Replace the dark template look with an original, motion-led portfolio for Deevij Patel, using verified principles from `docs/research/poulo-reference.md` and only the facts in `src/data/portfolioData.ts`.

## Decisions

- **KTD1 Keep React + Vite + Tailwind v4.** This is an established codebase; Next.js adds nothing to a static site.
- **KTD2 One motion system.** GSAP + ScrollTrigger for timelines and scroll, Lenis for scroll smoothing, CSS for state changes. `motion` and `lucide-react` are removed.
- **KTD3 Canvas 2D, not WebGL.** About a thousand glyphs run within budget in 2D, and the loop sleeps when still.
- **KTD4 Hash routes (`#/work/:id`).** Case pages work on any static host with no rewrite rules.
- **KTD5 Artwork is drawn from facts.** No project images exist, so each project gets a diagram of its own verified numbers. Invented structure is labelled illustrative.

## Units

- **U1** Tokens, fonts, theme, motion utilities.
- **U2** Numeral field and hero.
- **U3** Work panels, project artwork, case pages, page wipe.
- **U4** Figures, About, Expertise, Experience, Contact, header, cursor.
- **U5** QA at 1920, 1440, 1024, 768, 390 and 360; reduced motion; keyboard; build.

## Verification

`npm run lint` and `npm run build` pass; no horizontal overflow or console errors at any listed width; every link works; content is complete under reduced motion.
