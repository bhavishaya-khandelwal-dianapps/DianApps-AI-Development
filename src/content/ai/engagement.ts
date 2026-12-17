// Section 12 — Engagement models & AI talent.
// Intro, comparison values, talent paragraph and roles are verbatim from "AI Development Page Content.docx".

export type ModelId = "fixed" | "dedicated" | "pod";

export const engagementHead = {
  eyebrow: "Engagement models",
  title: "The Right AI Team for Your Next Stage.",
  lede: "AI project cost estimation is more reliable when the delivery model and scope are defined together. Choose a fixed-scope project for a clear outcome, a dedicated AI team for sustained product development, or an AI pod when you need flexible specialist capacity.",
};

export const criteria = [
  { key: "bestFor", label: "Best for" },
  { key: "size", label: "Typical engagement size" },
  { key: "timeline", label: "Timeline" },
  { key: "team", label: "Team composition" },
  { key: "pricing", label: "Pricing model" },
  { key: "outcome", label: "What you get" },
] as const;

export type CriterionKey = (typeof criteria)[number]["key"];

export const models: { id: ModelId; name: string; values: Record<CriterionKey, string> }[] = [
  {
    id: "fixed",
    name: "Fixed-Scope Project",
    values: {
      bestFor: "Defined AI PoC, MVP, feature or integration",
      size: "1 defined AI initiative",
      timeline: "3-12 weeks for focused AI work; larger systems can take 3-9+ months",
      team: "Defined delivery team based on scope",
      pricing: "Fixed project fee",
      outcome: "Defined scope, milestones and deliverables",
    },
  },
  {
    id: "dedicated",
    name: "Dedicated AI Team",
    values: {
      bestFor: "Ongoing AI product/platform development",
      size: "2-5 AI/engineering specialists",
      timeline: "3-12+ months for continuous product development",
      team: "Dedicated AI/ML engineers, data scientists, backend/MLOps and PM as required",
      pricing: "Monthly per dedicated specialist/team",
      outcome: "Dedicated capacity and continuity across the product roadmap",
    },
  },
  {
    id: "pod",
    name: "AI Pod / Staff Augmentation",
    values: {
      bestFor: "Adding AI/ML specialists to an existing team",
      size: "1-6 specialists",
      timeline: "1-2 weeks to deploy talent; 1+ month engagement",
      team: "Individual or blended AI/ML specialists integrated into your team",
      pricing: "Hourly or monthly per specialist",
      outcome: "Flexible specialist capacity without permanent hiring",
    },
  },
];

export const talent = {
  title: "Hire AI Talent for the Skills Your Roadmap Needs",
  text: "When you already know the capability you need, hiring AI talent can extend your team without requiring a permanent internal hiring cycle. The right role depends on your product stage, model stack, integration needs and operational ownership.",
  cta: { label: "Hire AI Developers", href: "#contact" },
  roles: [
    { name: "Hire AI Engineers", skills: ["AI architecture", "application engineering", "model integration", "APIs"] },
    { name: "Hire LLM Developers", skills: ["LLM apps", "RAG", "prompting", "evaluation"] },
    { name: "Hire AI Agent Developers", skills: ["Agent workflows", "tool calling", "orchestration", "guardrails"] },
    { name: "Hire ML Engineers", skills: ["Machine learning", "predictive models", "data pipelines", "evaluation"] },
    { name: "Hire MLOps Engineers", skills: ["Deployment", "monitoring", "CI/CD", "model operations"] },
    { name: "Hire Generative AI Developers", skills: ["GenAI applications", "copilots", "knowledge systems", "automation"] },
  ],
};
