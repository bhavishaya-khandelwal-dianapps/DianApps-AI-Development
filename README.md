# DianApps — marketing site

Next.js 16 (App Router, TypeScript, Tailwind v4, Cache Components) with GSAP + ScrollTrigger, Lenis and Three.js.

```bash
npm install
cp .env.example .env.local   # set CONTACT_WEBHOOK_URL to enable enquiries
npm run dev                  # http://localhost:3000
npm run lint && npx tsc --noEmit && npm run build
```

## Where things live

| Path | What |
|---|---|
| `src/content/home.ts` | All homepage copy (verbatim from *DianApps Homepage.docx*) |
| `src/content/sitemap.ts` | Expertise sitemap groups + URL mapping |
| `src/components/hero/convergence.ts` | Three.js "Convergence" scene: 8 discipline swarms → voxel DianApps mark (rasterised from the real logo path) |
| `src/components/hero/HeroStage.tsx` | Hero client island: lazy scene boot, scroll pin (desktop), auto-play (mobile), reduced-motion static frame, no-WebGL fallback |
| `src/components/sections/*` | One component per homepage section; interactive parts are small client islands |
| `src/components/layout/MotionProvider.tsx` | Lenis smooth scroll + `[data-reveal]` entrances |
| `src/app/api/contact/route.ts` | Enquiry endpoint (validation, honeypot, webhook forwarding) |
| `src/app/{services,industries,work}/…` | Detail routes, statically generated from content |
| `docs/DESIGN_PLAN.md` | Audit, creative direction, motion spec, tokens |
| `docs/CONTENT_FLAGS.md` | Content/asset questions for marketing review |

## Motion & accessibility contract

- Copy is server-rendered. Reveal styles only apply when JS confirms motion is allowed, and they un-hide automatically if scripts stall.
- `prefers-reduced-motion`: no Lenis, no pin, static converged hero mark, timeline fully drawn, CSS animations disabled.
- All GSAP work is scoped (`gsap.context` / `gsap.matchMedia`) and reverted on unmount, and WebGL resources are disposed.
- Tabs (industries, partners), disclosures (services, FAQ) and the testimonial carousel follow WAI-ARIA patterns with keyboard support.
