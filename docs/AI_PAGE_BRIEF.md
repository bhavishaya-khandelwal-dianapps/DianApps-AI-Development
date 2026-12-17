# AI Development Services page — engineering brief

Route: `src/app/ai-development-services/page.tsx` (already wired; do not edit it).
Story: **from software engineering to AI engineering**, told in four acts
(traditional engineering → data & intelligence → models & agents → intelligent
applications in production). Every section should feel like part of that story.

Source copy: `/private/tmp/claude-502/s/572960389327/scratchpad/doc/out.md`
(the client's "AI Development Page Content.docx", converted). Keep its service
names, SEO terms and testimonial wording verbatim wherever that copy is used.

## Stack and constraints

- Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4, GSAP 3 +
  ScrollTrigger (`@/lib/gsap`), Lenis, `simple-icons`. **No new dependencies.**
- Read `node_modules/next/dist/docs/` before using a Next API you are unsure of
  (this Next version differs from older ones). `next/dynamic` with `ssr:false`
  only works inside a `"use client"` file.
- Sections are Server Components by default. Put interactivity in small
  `"use client"` islands. Copy that matters for SEO must be server-rendered
  text, not canvas/aria-hidden only.
- Do not edit: `src/app/globals.css`, `src/app/layout.tsx`, the page file,
  `src/components/layout/*`, `src/components/ui/*`, other agents' files.
  If you need a CSS rule that Tailwind utilities cannot express, add it to
  `src/app/ai-development-services/ai.css`, appended at the end, under a
  comment `/* ---------- SXX … ---------- */`, and scoped under `.ai-page`.

## Design system (reuse, don't reinvent)

- Themes on `<section>`: `theme-ink` (dark navy `#060816`), `theme-ink-2`
  (`#0c1130`), `theme-paper` (warm light `#f4f2ed`), `theme-white` (AI page
  only). Each sets `--fg-muted` and `--rule`. Add `section` for vertical
  padding and wrap content in `.shell` (max width container).
- Type: `.eyebrow` (mono, uppercase, orange square), `.h2`, `.h3`, `.lede`,
  `.display`, `.mono`. Font: Figtree (sans), JetBrains Mono (mono).
- Colours (Tailwind utilities available): `ink`, `ink-2`, `ink-3`, `navy`,
  `blue` (#2c52be, primary brand blue), `blue-300` (#8ea6ff), `signal`
  (#f06f15, brand orange: CTAs and "outcome" accents only, use sparingly),
  `signal-300`, `paper`, `paper-2`, `text`, `muted`, `mist`, and AI-page
  accents `violet` (#8b7bff), `violet-300`, `cyan` (#6fd3ff).
- Buttons: `<ButtonLink href variant="primary"|"ghost">` from
  `@/components/ui/Button`; for `<button>` use classes `btn` / `btn btn-ghost`
  / `btn btn-sm`. Icons: `@/components/ui/icons` (ArrowRight, ArrowUpRight,
  Plus, Chevron).
- AI page helpers (in `ai.css` / `src/components/ai/shared`):
  - `<SectionHead id title eyebrow act? lede? align?>` — use for every section
    heading. `title` uses `\n` to split two-sentence headlines; the second
    sentence renders in an accent tone. The `id` must match the section's
    `aria-labelledby`.
  - `.ai-panel` (dark glass card), `.ai-card` (white card on light), `.ai-chip`,
    `.ai-kbd` (small mono label), `.ai-tab` with `aria-selected` styling,
    `.ai-scroll-x` (horizontally scrollable row), `.ai-glow` (ambient glow,
    position with `--gx`/`--gy`), `.ai-code` + token colours `.tok-k` (keyword)
    `.tok-s` (string) `.tok-f` (function) `.tok-c` (comment) `.tok-n`,
    `.ai-flow` / `.ai-flow-slow` (animated dashed SVG strokes), `.ai-pulse`,
    `.ai-caret`, `.ai-enter` (fade-up on mount).
  - `useInView()` and `<LazyMount minHeight>` for pausing loops off-screen and
    lazy-mounting heavy islands.
- Reveal on scroll: add `data-reveal` to blocks (the global MotionProvider
  animates them). Don't add your own entrance system on top.
- Existing data you may import: `@/content/home` (`testimonials`, `awards`,
  `caseStudies`, `industries`), `@/content/ai/claims` (publication gates),
  `@/content/ai/faq`.
- Assets in `public/assets/`: `partners/` (openai(-light).svg, claude.svg,
  anthropic.svg, aws(-light).svg), `work/` (orby-shot.jpg 1400×637,
  glagia.jpg 1200×693, hirenetix.jpg 1200×1200), `people/` (t-manish,
  t-rachael, t-rene .jpg), `industries/*.jpg` (2400×1500), `awards/*`,
  `clients/orby.png`. Use `next/image` with explicit sizes and `sizes`.
- Technology logos: use `simple-icons` (`import { siPython } from
  "simple-icons"`, render `<svg viewBox="0 0 24 24"><path d={icon.path}/></svg>`).
  Available: siAnthropic, siClaude, siGooglegemini, siMeta, siMistralai,
  siLangchain, siLanggraph, siCrewai, siModelcontextprotocol, siPostgresql,
  siQdrant, siGooglecloud, siKubernetes, siDocker, siPython, siNodedotjs,
  siFastapi, siReact, siNextdotjs, siMlflow, siWeightsandbiases,
  siGithubcopilot, siCursor, siGithubactions, siPytorch, siTensorflow,
  siHuggingface, siOpencv, siGo, siOllama, siJest, siSnowflake, siDatabricks,
  siScikitlearn. OpenAI and AWS: use the SVG files in `public/assets/partners`.
  **Never draw or invent a logo.** Without a real logo, show a clean text
  label only.

## Content rules (non-negotiable)

- Never fabricate statistics, benchmarks, client names, certifications or
  results. Illustrative values must be visibly labelled as illustrative.
- Gated claims live in `@/content/ai/claims` — respect the flags.
- Demos are **local simulations**: say so in the UI (e.g. "Simulated run — no
  external systems are called"). No network requests, no fake API calls.
- AI builds on software engineering; never say it replaces it.

## Quality bar

- Premium, enterprise, editorial. Asymmetric layouts; no wall of identical
  cards; no robots or glowing brains; no constant motion on everything.
- Static content goes in `src/content/ai/<name>.ts`; components in
  `src/components/ai/…`. Keep components focused (no 800-line files).
- Accessibility: semantic headings (one H2 per section, H3 below), real
  `<button>`s, WAI-ARIA tabs (`role=tablist/tab/tabpanel`, arrow-key
  navigation, `aria-controls`), `aria-live` for demo status, visible focus,
  44px touch targets, `prefers-reduced-motion` honoured (use
  `useReducedMotion` from `@/lib/useReducedMotion` or the `ai.css` rules).
- Responsive: ≥1440, 1024–1439, 768–1023, <768. Mobile gets its own layout
  (stacked, simplified), never a shrunken desktop. No horizontal overflow.
- Performance: no per-frame React state updates; animate with CSS/SVG or
  refs; clean up timers, observers and GSAP contexts; pause loops off-screen.
- Verify with `npx tsc --noEmit` and `npx eslint <your files>`. Do **not** run
  `next build` or start a dev server (one is already running on port 3123;
  you may `curl -s localhost:3123/ai-development-services` to check SSR).
