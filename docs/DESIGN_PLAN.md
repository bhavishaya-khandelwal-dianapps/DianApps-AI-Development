# DianApps Homepage — Audit, Creative Direction & Build Plan

## 1. Reference audit

| Source | What works | What feels generic / weak |
|---|---|---|
| **Figma prototype + Claude artifact (current concept)** | Content structure follows the brief; brand blue `#2C52BE` + orange `#F06F15`; Figtree; a hero form beside an "operations agent" UI mock | Peach/lavender gradient washes; the same orange→blue gradient CTA banner repeated 3×; AI stock photography in every service/industry card; nearly every section is a centered heading + card carousel or pill-tab row (14-pill row is unusable on mobile); no motion story; reads like TechAhead's template |
| **Appinventiv** (live) | GSAP + ScrollTrigger + Lenis smooth scroll; hero video; editorial off-white service columns with link lists; tilted case-study cards that rotate on scroll; dark "InventivAI" section | Stock robot hero photo; prism stock art; long (18k px) page with uneven rhythm; no real 3D |
| **TechAhead** (live) | Very clear centered hero + proof strip of awards directly under CTA; node diagram for "engagement pathways"; filterable case studies | Lavender SaaS template; 31 small autoplay videos; little brand ownership |

**Differentiation opportunity:** none of the three owns a visual idea that comes from its brand. DianApps' mark is a navy **"D"** plus a single **orange square** — the orange square becomes the "outcome pixel", and the D can be built out of voxels. That gives DianApps a motif no competitor can copy.

## 2. Current-state assessment (repo)

The repository was empty. A fresh **Next.js 16.4 (App Router, TypeScript, Tailwind v4, `cacheComponents`)** project was scaffolded. Assets were taken from the design team's artifact (logo mark, client/partner logos, award badges, product shots, testimonial photos). No contact backend existed.

## 3. Concepts considered

| Concept | Idea | Verdict |
|---|---|---|
| **A. Convergence (chosen)** | Eight discipline "swarms" of voxels orbit on their own planes, then converge into the DianApps D. The orange outcome cube lands last. The pixel recurs as markers, bullets and progress indicators. | Comes straight from the brand mark; tells the brief's narrative literally; feasible with instanced Three.js and cheap per frame |
| B. Blueprint | Engineering-drawing line art drafted on scroll | Precise but cold; weak "AI" signal; text-heavy SVG |
| C. Neural signal field | Shader fluid / particle field behind type | Same visual language as every AI site, including both competitors' prism art |

## 4. Homepage section map & pacing

`ink` = near-black navy, `paper` = warm off-white, `blue` = brand blue.

1. Hero — ink — 3D convergence (scroll-scrubbed, short pin on desktop)
2. Services — ink — "capability index": large-type disclosure rows (not cards), colour-coded to the hero swarms → inline CTA
3. Industries — paper — accessible vertical tablist (desktop) / two-column chip grid (mobile) + duotone panel
4. Case studies — ink — sticky stacking cards: challenge / solution / results, real product shots → "View Our Work"
5. AI partnerships — paper — ecosystem diagram: DianApps node with 4 partner nodes; selecting a partner animates the connector and reveals its 6 offerings
6. Process — paper — scroll-filled timeline with pixel nodes
7. Enterprise AI — ink — isometric 3-layer architecture (CSS 3D) that separates on scroll; partner strip
8. Track record — blue — 4 figures with restrained count-up
9. Awards — paper — verified badges + full list of recognitions
10. Security & trust — ink — concentric "trust layers" diagram → CTA
11. Testimonials — paper — single-quote carousel (keyboard, swipe, no autoplay)
12. Why DianApps — paper — six numbered statements (typographic)
13. FAQs — paper — `<details>` accordion in two columns + FAQPage JSON-LD
14. Final CTA + contact form — ink; Footer — ink, grouped sitemap

## 5. Hero storyboard

| Scroll | Scene | Copy |
|---|---|---|
| Load (0) | Voxels fly in from depth (≈1.4 s) and settle into 8 tilted orbits around an empty core; each swarm has a colour and a floating mono label | Eyebrow, H1, subtext, CTAs and client logos are visible immediately (no gating) |
| 0 → 0.55 | Orbits tighten and spiral inward; camera dollies in; labels fade | Copy stays |
| 0.55 → 0.85 | Each voxel snaps to its slot in the D mark; colours resolve to one brand blue | Copy dims slightly |
| 0.85 → 1 | Orange outcome cube drops into place and pulses; caption "8 disciplines. One intelligent system." | Pin releases into Services |

Scrubbed, so it reverses naturally. Pin length is about 1.2 viewport heights on desktop only. On mobile there is no pin: the convergence plays once on its own at reduced voxel density. With reduced motion, the converged mark renders statically. Without WebGL, an SVG mark with the 8 disciplines is shown.

## 6. Motion spec

- Easing: `expo.out` / `cubic-bezier(.16,1,.3,1)` for reveals, `power2.inOut` for scrubbed transitions.
- Durations: reveal 0.9 s, stagger 0.06 s; hover 0.3–0.45 s; disclosure 0.5 s.
- Only `transform`/`opacity` are animated (plus SVG stroke-dashoffset). Lenis smooth scroll is disabled under reduced motion.
- All GSAP work is scoped with `gsap.context()` / `matchMedia()` and reverted on unmount. WebGL resources are disposed on unmount (routes stay mounted in `<Activity>` but effects are cleaned).

## 7. Design tokens

- Colour: ink `#060816`, ink-2 `#0C1130`, navy `#1E3A8A`, blue `#2C52BE`, blue-300 `#8EA6FF`, signal orange `#F06F15`, paper `#F4F2ED`, paper-2 `#EAE7E0`, text-on-paper `#0B0F24`, muted `#5A607A`.
- Discipline colours (on ink): AI `#A194FF`, Mobile `#6F8DFF`, Web `#4DB5FF`, Salesforce `#38D3C3`, Cloud `#A8E2FF`, AWS `#C9D1FF`, Staff Aug `#7FE0A3`, Custom `#E8E1D2`. Orange is reserved for outcomes and CTAs.
- Type: Figtree (brand) 400–800; display `clamp(2.75rem, 6.4vw, 6.25rem)` at −0.04em; JetBrains Mono for eyebrows/labels (uppercase, +0.14em).
- Grid: 12 columns, max content width 1360px, gutter `clamp(16px, 4vw, 56px)`; section rhythm `clamp(96px, 14vw, 200px)`.

## 8. Technical implementation

- Next.js 16 App Router with Server Components for all copy. Client islands only for: nav, hero scene, service index, industries, case-study stacking, partners, process, enterprise AI, metrics, testimonials, contact form.
- Three.js (raw, one InstancedMesh) is loaded with `dynamic(..., { ssr:false })`. GSAP + ScrollTrigger handle choreography and Lenis handles smooth scroll. There is no Framer Motion because GSAP + CSS cover everything.
- Content lives in `src/content/*` and is separate from presentation.
- Detail routes `/services/[slug]`, `/industries/[slug]`, `/work`, `/work/[slug]` use only copy from the source document, so every CTA resolves.
- `POST /api/contact` validates input and forwards to `CONTACT_WEBHOOK_URL`. If that is not configured it returns 503, and the UI says so truthfully.

## 9. Performance & accessibility

- Hero text is server-rendered and the LCP element is the H1, not the canvas. The canvas mounts after idle, DPR is capped at 1.75 (1.25 on mobile), the render loop pauses off-screen, and instance count is reduced on small screens.
- `next/image` with AVIF/WebP and explicit sizes; below-fold imagery is lazy.
- Semantic landmarks, one H1, logical H2/H3; APG-pattern tabs/disclosures/carousel; visible focus rings; skip link; `prefers-reduced-motion` honoured everywhere.

## 10. Phases & validation

A audit → B direction (this doc) → C hero → D sections → E motion → F responsive (375 / 768 / 1280 / 1536) → G `lint`, `tsc`, `build`, browser console check, Lighthouse → H report.

## Content issues flagged for review (not silently changed)

See `docs/CONTENT_FLAGS.md`.
