/**
 * Section 07 — AI engineering lifecycle.
 * Stage names, descriptions, deliverables, the sub text and the CTA are
 * verbatim from the content doc (Section 6). `activities` and `components`
 * are DianApps copy written for this page.
 */

export type Stage = {
  n: number;
  name: string;
  description: string;
  deliverables: string[];
  activities: string[];
  /** Architecture components this stage adds to the diagram. */
  components: string[];
};

export const lifecycleCopy = {
  eyebrow: "Delivery framework",
  act: "Act 03 · Models & agents",
  title: "From the First Use Case to\nProduction Intelligence.",
  lede: "Our delivery framework reduces the risk of building the wrong system, using unsuitable data or deploying a model without a reliable way to measure it. The same framework can support AI proof of concept development, AI MVP development services and production programs.",
  docTitle: "How We Build AI From First Use Case to Production",
  cta: { label: "Scope Your AI MVP", href: "#contact" },
  diagramLabel: "Production AI architecture",
};

export const stages: Stage[] = [
  {
    n: 1,
    name: "Discovery & Use-Case Scoring",
    description: "Define the problem, users, business value and success metric.",
    deliverables: ["Use-case scorecard", "ROI hypothesis", "Problem definition"],
    activities: [
      "Stakeholder and user interviews",
      "Workflow mapping of the current process",
      "Scoring use cases on value, feasibility and risk",
      "Agreeing a baseline and a success metric",
    ],
    components: ["Use-case scorecard", "Success metric"],
  },
  {
    n: 2,
    name: "Data & Infrastructure Readiness",
    description: "Assess data quality, access, privacy, infrastructure and integration dependencies.",
    deliverables: ["Data-readiness assessment", "Data map", "Infrastructure plan"],
    activities: [
      "Auditing data sources, quality and labelling",
      "Reviewing access, privacy and residency constraints",
      "Mapping systems the solution must read from or write to",
      "Planning environments and cloud resources",
    ],
    components: ["Data sources", "Ingestion pipeline"],
  },
  {
    n: 3,
    name: "Architecture & Model Selection",
    description:
      "Select architecture and models around cost, privacy, latency, accuracy and deployment requirements.",
    deliverables: ["Architecture diagram", "Model decision record", "Integration plan"],
    activities: [
      "Comparing hosted and open-weight model options",
      "Choosing prompting, retrieval or fine-tuning",
      "Designing orchestration, tools and fallbacks",
      "Setting cost and latency budgets per request",
    ],
    components: ["Orchestration", "Model", "Vector store"],
  },
  {
    n: 4,
    name: "Build, Fine-Tune & Evaluate",
    description:
      "Build the application or model and test representative inputs against agreed metrics. AI model fine-tuning services are used when evaluation shows customization is justified.",
    deliverables: ["Working build", "Eval report", "Model card"],
    activities: [
      "Building the application, prompts and model pipeline",
      "Assembling representative test sets",
      "Automated and human scoring against agreed metrics",
      "Regression and adversarial testing before release",
    ],
    components: ["Eval harness", "Test sets"],
  },
  {
    n: 5,
    name: "Deploy & Integrate",
    description: "Deploy the validated system and connect it to production applications, data and workflows.",
    deliverables: ["Deployment plan", "API layer", "Release checklist"],
    activities: [
      "CI/CD pipelines and separated environments",
      "API layer with authentication and rate limits",
      "Integration with apps, CRM, ERP and data systems",
      "Staged rollout with a rollback path",
    ],
    components: ["API gateway", "Apps & business systems"],
  },
  {
    n: 6,
    name: "Monitor, Retrain & Scale",
    description: "Track quality, usage and cost, then define improvement cycles as the workload changes.",
    deliverables: ["Monitoring dashboard", "Drift plan", "Optimization backlog"],
    activities: [
      "Dashboards for quality, latency, usage and cost",
      "Drift detection and alerting",
      "Capturing user feedback and corrections",
      "Scheduled retraining and optimisation cycles",
    ],
    components: ["Monitoring", "Drift alerts", "Retraining loop"],
  },
];
