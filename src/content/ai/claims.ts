/**
 * Publication gates for claims that the brief says must be verified before
 * they go live. Flip a flag to `true` only after marketing has confirmed it.
 * See docs/AI_PAGE_FLAGS.md.
 */
export const claims = {
  /** "5x Faster Project Delivery" (AI page content doc, stats block). */
  fasterDelivery5x: false,
  /** Hirenetix numeric results (90% accuracy, 3–5 day time-to-hire, 80% cost). They differ from the homepage doc's figures. */
  hirenetixMetrics: false,
  /** Presenting Cursor / Copilot / Claude / OpenAI as tools DianApps engineers use day to day. */
  aiToolchainInHouse: false,
} as const;

/** Partner strip, as supplied in the AI page content doc. Wording kept verbatim. */
export const partnerStrip = {
  label: "Powered by Leading AI Technologies",
  items: [
    { name: "OpenAI Select Partner", logo: "/assets/partners/openai-light.svg", w: 24, h: 24 },
    { name: "Claude AI Partner", logo: "/assets/partners/claude.svg", w: 24, h: 24 },
    { name: "AWS Certified", logo: "/assets/partners/aws-light.svg", w: 34, h: 34 },
  ],
};
