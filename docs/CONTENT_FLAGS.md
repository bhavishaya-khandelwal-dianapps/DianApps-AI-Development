# Content & asset items for review

Source: `DianApps Homepage.docx`. Nothing below was silently changed. Each item shows what the site does today.

## Figures and claims

| # | Item | Current handling |
|---|---|---|
| 1 | **Orby results list "$100M Current Valuation" twice** | Shown once. A third result is needed if three are intended. |
| 2 | **Hirenetix "Miami, Florida, US Location" is listed as a result** | Shown as client location metadata, not as an outcome. |
| 3 | **"450+" is used for three different things:** "Trusted By 450+ Global Clients" (hero), "450+ projects across industries" (industries), "450+ Smart Products shipped" (metrics) | Kept verbatim in all three places. Please confirm each figure is correct for its claim. |
| 4 | **"Claude's 200k+ context window"** (partnership copy) | Kept verbatim. This is a claim about a third-party product; check it against current Claude model specifications before launch. |
| 5 | **Partnership wording** ("Partnership With Claude / AWS / OpenAI / Salesforce", "in partnership with OpenAI and Anthropic") | Kept verbatim. No partnership tier, certification or badge level is implied beyond the supplied text. The design team's "Claude Partner Network — Member" badge is **not** used until membership is verified. |
| 6 | **FAQ mentions "digital marketing"**, which is not among the 8 core services | Kept verbatim. |
| 7 | **Awards**: 14 names supplied; badge artwork exists for only 5 of them, plus a Salesforce Consulting Partner badge | All 14 names are listed; only the supplied badge images are shown, with alt text describing exactly what each badge says. Please confirm issuer and year for each name. |

## Wording fixes

| # | Item | Current handling |
|---|---|---|
| 8 | "View AWS Services **Services**" | Duplicate word removed → "View AWS Services". |
| 9 | Industry tab "Healthcare" vs. panel heading "Health and Wellness" vs. CTA "Explore Healthcare" | All three kept as supplied (tab label, panel heading, CTA). |
| 10 | "Hirenetix" (doc) vs. "HireNetix" (product artwork) | Doc spelling used in copy. Confirm the brand casing. |
| 11 | Sitemap item capitalisation (e.g. "IOS App development services") | Capitalisation normalised, wording unchanged. |

## Structure decisions

| # | Item | Current handling |
|---|---|---|
| 12 | **Hero "[ Form ]"** | The full enquiry form lives in the final **Contact** section (`#contact`), and every "Talk to…" CTA scrolls there. This keeps the 3D hero clear. If marketing wants the form in the first viewport, it can be added to the hero's right column on desktop. |
| 13 | "Why DianApps" (marked "if required") | Included, linked from nav "About". |
| 14 | Security pillars (6) have no descriptions in the doc | Presented as labels only in a "trust layers" diagram. No descriptions were invented. |
| 15 | "Data & Analytics" sitemap group has no matching core service | Linked to the Custom Services page. |
| 16 | Duplicate section numbering in the doc ("Section 9" appears twice) | No impact. |

## Assets

| # | Item | Current handling |
|---|---|---|
| 17 | Case-study mockups `c-orby.jpg`, `c-glagia.jpg`, `c-hirenetix.jpg` from the design concept appear to be AI-generated device renders | Not used. The site uses the real Orby website screenshot and the Glagia / HireNetix product visuals. Please confirm usage rights. |
| 18 | 14 industry photos from the design concept look like stock or AI-generated imagery | Used with a brand duotone treatment for consistency. Commissioning or replacing them is recommended. |
| 19 | `prism.jpg` and `shield.jpg` from the concept (and the doc's embedded InventivAI screenshot) come from Appinventiv's site style | Not used. |
| 20 | Testimonial photos exist for 3 of 5 people (Rachael Thien, René Stavnes, Manish Goel) | Mike Lee and Shivek Agarwal are shown with initials. |
| 21 | Social profile URLs, office street addresses, email and phone were not supplied | Omitted. Footer lists office cities from the FAQ answer. |

## Integration

| # | Item | Current handling |
|---|---|---|
| 22 | **Contact form delivery** | `POST /api/contact` validates and forwards JSON to `CONTACT_WEBHOOK_URL`. Without it, the API returns 503 and the form says the message was **not** sent. |
| 23 | **Expertise URLs** (≈80 sitemap items) | No URL map was supplied. Items link to their parent service page with an anchor (`/services/ai-services#generative-ai`). Swap the `href`s in `src/content/sitemap.ts` once real URLs exist. |

## New copy

| # | Item | Current handling |
|---|---|---|
| 24 | **Hero laptop chapters and ecosystem screen** (chapter titles "Software Development", "Product Engineering", "Backend Architecture", "AI Engineering" and their one-line descriptions; the ecosystem screen's "Web Apps", "Mobile Apps", "Data & Analytics", "AI Agents", "APIs & Services", "Cloud" and status lines) | New supporting copy, not in the doc. Capability descriptions only, with no figures or client claims. The laptop screens show illustrative demo UI (`app.yourproduct.com`, sample metrics, regions and latency), not real customer systems. |
| 25 | **Industry case studies** (one portfolio project per industry in the Industries section, with summary, two stats, card image and logo) | Taken from dianapps.com/portfolio (CMS data, October 2026); images and logos copied to `public/assets/cases/`, links go to the live case study pages. Summaries lightly trimmed; stats as published there. Weaker industry fits to confirm: Travel & Hospitality → Love Ya Catering, Media & OTT → Jumbo, Manufacturing & Construction → Crowdteria, IoT & Physical AI → Firefly Reliability. |
| 26 | **Industry images** (`public/assets/industries/<slug>.jpg`) | Unsplash photos (Unsplash License: free for commercial use, attribution not required), 2400×1500. Photographers: i01 Vitaly Gariev, i02 Homa Appliances, i03 Balázs Kétyi, i04 Arturo Rey, i05 Rifki Kurniawan, i06 Proxyclick Visitor Management System, i07 Arthur BAUDRY, i08 Rowan Freeman, i09 Brooke Cagle, i10 Vitaly Gariev, i11 smart-me AG, i12 Kevin Woblick, i13 Vitaly Gariev, i14 Remy Gieling. Shown in natural colour. |
