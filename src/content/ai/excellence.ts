import { claims } from "@/content/ai/claims";

/**
 * Section 10 — Engineering excellence. Stats, "Why Choose DianApps" cards and
 * headings are verbatim from the AI page content doc. "5x Faster Project
 * Delivery" is gated by `claims.fasterDelivery5x`.
 */

export type Stat = { value: number; suffix: string; label: string };

export const excellenceHead = {
  eyebrow: "Why DianApps",
  title: "Built by Engineers.\nPowered by Intelligence.",
};

const baseStats: Stat[] = [
  { value: 450, suffix: "+", label: "AI & Software Projects Delivered" },
  { value: 50, suffix: "+", label: "Enterprises Supported with AI" },
  { value: 150, suffix: "+", label: "Engineers & AI Specialists" },
  { value: 9, suffix: "+", label: "Years of Tech & AI Expertise" },
];

export const stats: Stat[] = claims.fasterDelivery5x
  ? [...baseStats, { value: 5, suffix: "x", label: "Faster Project Delivery" }]
  : baseStats;

export const whyChoose = {
  title: "Why Choose DianApps as Your AI Development Company?",
  sub: "Most AI projects fail for the same few reasons. Here is what goes wrong, and exactly how DianApps fixes it.",
  cta: { label: "Talk to Our AI Team", href: "#contact" },
  cards: [
    {
      problem: "AI projects that stall after the pilot",
      fix: "Built for production from day one, with MLOps, monitoring and clear owners in place.",
    },
    {
      problem: "No clear business case for the AI use case",
      fix: "Use-case scoring and ROI modelling before any build starts.",
    },
    {
      problem: "Poor or fragmented data holds the model back",
      fix: "Data audit and preparation before any model work begins.",
    },
    {
      problem: "AI that can't connect to legacy systems",
      fix: "Integration with your CRM, ERP, cloud and APIs, built by 150+ in-house engineers.",
    },
    {
      problem: "Security, privacy and compliance risks",
      fix: "Security and AI governance designed in: access control, data protection and audit trails.",
    },
    {
      problem: "No proof of ROI, so sponsors lose interest",
      fix: "Success metrics agreed before we build and tracked after launch.",
    },
  ],
};

export const awardsHead = { title: "Recognized Expertise. Real AI Results." };
