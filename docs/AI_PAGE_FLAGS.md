# AI Development Services page: items for review

Route: `/ai-development-services`. Source: *AI Development Page Content.docx* and the redesign brief.
Nothing below was silently changed. Each item says what the page does today.

## Claims held back until verified (`src/content/ai/claims.ts`)

| Flag | Claim | Today |
|---|---|---|
| `fasterDelivery5x` | "5x Faster Project Delivery" | Hidden. The other four stats are shown. |
| `hirenetixMetrics` | Hirenetix "up to 90% accuracy", "2–4 weeks → 3–5 days", "up to 80% lower cost per hire" | Hidden; qualitative versions shown. **These differ from the homepage doc** (5,000+ recruiters, 40% faster time-to-hire). Please confirm which is correct. |
| `aiToolchainInHouse` | Cursor / Copilot / Claude / OpenAI as tools DianApps engineers use | Worded as "the modern AI-assisted toolchain". Flip to state it as DianApps practice. |

## Shown as supplied, please confirm

- **Partner strip**: "OpenAI Select Partner · Claude AI Partner · AWS Certified" (verbatim from the doc). No tier or badge artwork is implied.
- **Stats**: 450+ projects, 50+ enterprises, 150+ engineers, 9+ years.
- **Security lede**: the doc's last sentence ("…certifications and compliance claims should be published only when DianApps can verify them") reads like an internal note. It is kept verbatim; consider trimming it. No certifications are claimed anywhere on the page.
- **Section headlines** follow the redesign brief rather than the doc's H2s (for example "Different Industries. Different Challenges. Intelligent Solutions." instead of "AI Development Services for Industries With Real Workflows"). The doc H2s for the tech stack, "Why choose DianApps", "What is AI development?", talent and awards are kept as H3s.

## New copy (not in the doc)

All of it describes capability only. It contains no figures, client names or results. It lives in `src/content/ai/*.ts`:
- hero canvas labels;
- the evolution diagrams and code samples;
- all four playground demos (sample data, labelled as simulated);
- the AI-assisted engineering editor mockups;
- the ecosystem technology descriptions and trace presets;
- the service-domain summaries, capabilities and use cases;
- the lifecycle activities and components;
- industry challenges, technologies and example workflows;
- case-study UI mockups (labelled illustrative);
- security control descriptions and the request-path simulation;
- engagement and FAQ UI labels.

Marketing should read these files before launch.

## Assets

| Item | Today |
|---|---|
| Logistics industry photo | None exists. A custom SVG route-network visual is used instead. |
| Manufacturing photo shows a construction site | Reused from the homepage; it doesn't fit the vision-inspection story. A factory or production-line photo is recommended. |
| Clutch / GoodFirms / Google rating values | The doc asks for a rating strip but gives no values. Omitted. |
| Pinecone, Weaviate, pgvector, Azure, Vertex AI, AutoGen logos | Not in Simple Icons. Shown as text tiles. Official SVGs can replace them. |
| Testimonial photos for Mike Lee and Shivek Agarwal | Initials shown. |
| Related blogs (doc section) | No blog data supplied. Not built. |
| Rejected Figma design | Not reviewed. No Figma access in this environment. |

## Integration notes

- **Contact form**: the closing section reuses the site's `ContactForm`, so enquiries go to `POST /api/contact` and need `CONTACT_WEBHOOK_URL`.
- **"Contact Us" in the shared nav** still links to `/#contact` on the homepage; it was left unchanged on purpose.
- **Nav and footer link**: the "AI Development" item now links to this page (`src/content/sitemap.ts`), and the page is listed in `sitemap.xml`.
