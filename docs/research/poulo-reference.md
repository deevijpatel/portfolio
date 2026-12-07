# Reference research: poulo.site

Observed 2026-12-07 in a real browser at 1440x900, 1024x768 and 390x844. Evidence is computed styles, the Web Animations API and screenshots. No source code, assets or copy from the site are used in this project. Minified scripts were not read.

## Verified: visual

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#ffffff` / rgb(255 255 255) / hsl(0 0% 100%) | `#0a0a0a` / rgb(10 10 10) / hsl(0 0% 4%) |
| Foreground | `#0a0a0a` / rgb(10 10 10) / hsl(0 0% 4%) | `#fafafa` / rgb(250 250 250) / hsl(0 0% 98%) |
| Primary | `#171717` / rgb(23 23 23) / hsl(0 0% 9%) | `#e5e5e5` / rgb(229 229 229) / hsl(0 0% 90%) |
| Muted surface | `#f5f5f5` / rgb(245 245 245) / hsl(0 0% 96%) | `#262626` / rgb(38 38 38) / hsl(0 0% 15%) |
| Muted text | `#737373` / rgb(115 115 115) / hsl(0 0% 45%) | `#a1a1a1` / rgb(161 161 161) / hsl(0 0% 63%) |
| Border | `#e5e5e5` | white at 10% |
| Brand (declared, rarely visible) | `#adfa1d` / rgb(173 250 29) / hsl(81 96% 55%) | same |

Hex values are converted from the site's `lab()` tokens.

- Type: TikTok Sans for nearly everything, Reenie Beanie (handwriting) and IBM Plex Mono as accents.
- Tracking is a constant -0.04em. Weights 400/500/600.
- Scale at 1440: h1 41.7/42.5 600, statement 48/57.6 500, section 32/42 500, body 16/24 and 15/22, label 14/20.
- A hairline frame runs down both sides of the column with a dot where rules cross.
- Left edge: a five-line section indicator; the active line is longest and darkest.
- Content-edge top and bottom: stacked backdrop blurs (0.5 to 11px) that soften content leaving the viewport.
- Footer: a cropped, oversized wordmark in a near-background tone, plus dithered dot artwork.
- Sections (1440): hero 900px, logos 446, statement + component wall 1082, work 9175, experiments 888, about 3505, footer 1610.

## Verified: motion

| Animation | Trigger | From -> to | Timing |
| --- | --- | --- | --- |
| `vapor-in` headline letters | role changes | opacity 0, blur 12px, y .35em, scale 1.35 -> rest | 900ms, cubic-bezier(.22,1,.36,1), irregular delays of 78-320ms |
| `vapor-out` headline letters | about 3-4s later | rest -> opacity 0, blur 14px, drift up, scale 1.2 | 900ms, cubic-bezier(.55,0,.75,.4) |
| Hero weather | per visit and theme change | rain, clouds, sun and aurora scenes | fades 1200ms; background 2500ms |
| `hero-cloud-drift` | always | -25vw -> 110vw | 70-120s linear loop |
| `hero-sun-breathe` | always | scale .94 -> 1.04 | 8s alternate |
| `theme-reveal` (declared; run not captured) | theme toggle | growing reveal radius to 150vmax | not measured |
| `hw-wipe` (declared) | not observed | left-to-right handwriting clip | not measured |
| Nav links | below the hero | icons expand to icon + label | not measured |
| Hover defaults | hover | color, shadow, translate | 150-300ms, cubic-bezier(0,0,.2,1) |
| Loader | page load | line-drawn keyboard with progress | not measured |

Reduced motion: vapor, clouds, sun, shimmer and roll effects are switched off.

## Verified: responsive

At 390px: no horizontal overflow, h1 36.4px, hero stacks, navigation becomes a menu button, and the side indicator is gone.

## Not found or not established

- No custom cursor (`cursor: auto`) and no smooth-scroll library global. Native `scroll-behavior: smooth` is used.
- The portrait did not react to synthetic pointer events; real-pointer behavior is unknown.
- Magnetic buttons, image distortion, scroll-velocity effects and marquees were not observed.
- Every hover exit state, 1920/768/360 layouts and all case pages were not inspected.

## What we take, and what is ours

Taken as principles: monochrome with one rare accent, tight grotesque type, vapor-like letter motion, hairline frame, section indicator, light/dark reveal, cropped footer wordmark, a hero that is different each time.

Ours: the numeral field, the ledger language, oversized type, cursor, magnetic links, case study structure and all content. These are enhancements, not reference findings.
