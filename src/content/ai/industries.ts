import { industries as homeIndustries } from "@/content/home";

/**
 * Section 08 — AI development by industry.
 * `intro` and `useCases` are verbatim from the AI page content doc.
 * `challenges`, `tech` and `workflow` are editorial additions (see report):
 * they describe typical patterns, not client results.
 */

export type FlowStep = {
  label: string;
  detail: string;
  /** ai = model step, rule = deterministic check, human = person in the loop, system = record/integration */
  kind: "ai" | "rule" | "human" | "system";
};

export type AiIndustry = {
  id: string;
  name: string;
  title: string;
  intro: string;
  challenges: string[];
  useCases: string[];
  tech: string[];
  workflow: FlowStep[];
  /** `null` means no photo exists; the panel draws a custom visual instead. */
  image: { src: string; alt: string } | null;
  link: { href: string; label: string };
};

export const industriesHead = {
  eyebrow: "Industries",
  act: "Act 04 · Intelligent applications",
  title: "Different Industries. Different Challenges.\nIntelligent Solutions.",
  lede: "AI development services for startups and enterprise AI development services can share the same engineering foundations, but the use case, data maturity and governance requirements differ by industry. The following custom AI solutions focus on concrete workflows rather than generic promises.",
};

/** Doc button label for every tab; falls back to a contact CTA where no industry page exists. */
const VIEW = "View Industry";
const route = (slug: string, fallback: string) =>
  homeIndustries.some((i) => i.slug === slug)
    ? { href: `/industries/${slug}`, label: VIEW }
    : { href: "#contact", label: fallback };

export const aiIndustries: AiIndustry[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    title: "AI in Healthcare",
    intro:
      "Healthcare teams can apply AI where document-heavy workflows and human review create measurable opportunities.",
    challenges: [
      "Faxed and scanned documents arrive unstructured",
      "Payer rules change and differ by plan",
      "Clinical decisions must stay with clinicians, with a full audit trail",
    ],
    useCases: ["Automated prior-authorisation review", "Clinical document processing", "Patient-support assistants"],
    tech: ["Document AI / OCR", "LLMs with retrieval (RAG)", "FHIR / HL7 integration", "PHI redaction", "Audit logging"],
    workflow: [
      { label: "Fax / PDF intake", detail: "Referral and chart notes received", kind: "system" },
      { label: "Document AI extraction", detail: "Codes, dates, diagnosis pulled out", kind: "ai" },
      { label: "Policy check", detail: "Matched against payer rules", kind: "rule" },
      { label: "Clinician review", detail: "Approves, edits or escalates", kind: "human" },
      { label: "Decision logged", detail: "Evidence and rationale stored", kind: "system" },
    ],
    image: { src: "/assets/industries/healthcare.jpg", alt: "A doctor reviewing brain scan images on a tablet with a patient" },
    link: route("healthcare", VIEW),
  },
  {
    id: "fintech",
    name: "Fintech",
    title: "AI in Fintech",
    intro:
      "Financial services can use AI across risk, documents and customer interactions while keeping decisions governed.",
    challenges: [
      "Fraud patterns shift faster than static rules",
      "KYC and loan documents are slow to review by hand",
      "Every automated decision must be explainable to auditors",
    ],
    useCases: ["Fraud-risk signals", "Document intelligence", "Customer-service automation"],
    tech: ["Gradient-boosted risk models", "Anomaly detection", "Document AI", "LLM assistants with guardrails", "Model monitoring"],
    workflow: [
      { label: "Transaction event", detail: "Card or transfer streamed in", kind: "system" },
      { label: "Risk scoring", detail: "Model scores fraud likelihood", kind: "ai" },
      { label: "Rules & thresholds", detail: "Limits and compliance rules applied", kind: "rule" },
      { label: "Analyst review", detail: "High-risk cases confirmed by a person", kind: "human" },
      { label: "Case recorded", detail: "Reason codes kept for audit", kind: "system" },
    ],
    image: { src: "/assets/industries/financial-services.jpg", alt: "A hand holding a smartphone showing a personal finance dashboard" },
    link: route("financial-services", VIEW),
  },
  {
    id: "ecommerce",
    name: "eCommerce",
    title: "AI in eCommerce",
    intro: "Retail teams can connect customer and catalog data to improve discovery and operational decisions.",
    challenges: [
      "Large catalogs make products hard to find",
      "Customer, order and catalog data live in separate systems",
      "Stock planning relies on last season's spreadsheets",
    ],
    useCases: ["Product recommendations", "Shopping assistants", "Demand forecasting"],
    tech: ["Embeddings & vector search", "Recommendation models", "Time-series forecasting", "Conversational assistants", "Event pipelines"],
    workflow: [
      { label: "Shopper query", detail: "Search or chat message", kind: "system" },
      { label: "Intent & retrieval", detail: "Semantic search over the catalog", kind: "ai" },
      { label: "Business rules", detail: "Stock, margin and policy filters", kind: "rule" },
      { label: "Ranked results", detail: "Personalised product list", kind: "ai" },
      { label: "Outcome tracked", detail: "Clicks and orders feed evaluation", kind: "system" },
    ],
    image: { src: "/assets/industries/e-commerce.jpg", alt: "An online seller checking an order on her phone beside packed parcels" },
    link: route("e-commerce", VIEW),
  },
  {
    id: "logistics",
    name: "Logistics",
    title: "AI in Logistics",
    intro:
      "AI can help predict exceptions and reduce repetitive coordination across shipments and inventory.",
    challenges: [
      "Late shipments are spotted after the customer complains",
      "Carrier, warehouse and TMS data rarely line up",
      "Coordinators spend the day on calls and status emails",
    ],
    useCases: ["ETA prediction", "Exception management", "Route intelligence"],
    tech: ["ETA regression models", "Geospatial features", "Event streaming", "LLM drafting for updates", "Ops dashboards"],
    workflow: [
      { label: "Shipment events", detail: "GPS, scans and carrier updates", kind: "system" },
      { label: "ETA prediction", detail: "Model forecasts arrival window", kind: "ai" },
      { label: "Exception detected", detail: "Delay beyond SLA threshold", kind: "rule" },
      { label: "Coordinator action", detail: "Reroute or notify, one click", kind: "human" },
      { label: "Customer updated", detail: "Drafted message sent and logged", kind: "system" },
    ],
    image: null,
    link: route("logistics", "Discuss Logistics AI"),
  },
  {
    id: "real-estate",
    name: "Real Estate",
    title: "AI in Real Estate",
    intro:
      "Property teams can use language and document intelligence to process information and qualify demand.",
    challenges: [
      "Lease terms are buried in long PDFs",
      "Listing search is limited to rigid filters",
      "Agents spend time on leads that are not ready",
    ],
    useCases: ["Lease extraction", "Property search", "Lead qualification"],
    tech: ["Document AI", "LLM field extraction", "Semantic property search", "Lead-scoring models", "CRM integration"],
    workflow: [
      { label: "Lease uploaded", detail: "PDF or scanned agreement", kind: "system" },
      { label: "Clause extraction", detail: "Rent, term, renewal, obligations", kind: "ai" },
      { label: "Validation", detail: "Dates and amounts cross-checked", kind: "rule" },
      { label: "Manager review", detail: "Flagged clauses confirmed", kind: "human" },
      { label: "Synced to system", detail: "Abstract saved to property records", kind: "system" },
    ],
    image: { src: "/assets/industries/real-estate-proptech.jpg", alt: "A modern two-storey house with glass walls, lit at dusk" },
    link: route("real-estate-proptech", VIEW),
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    title: "AI in Manufacturing",
    intro: "Computer vision and predictive models can turn production data into quality and maintenance signals.",
    challenges: [
      "Manual inspection misses defects at line speed",
      "Unplanned downtime from equipment failures",
      "Sensor data is collected but rarely used",
    ],
    useCases: ["Visual inspection", "Predictive maintenance", "Production analytics"],
    tech: ["Computer vision (OpenCV, PyTorch)", "Edge inference", "Sensor time-series models", "MES / ERP integration", "Drift monitoring"],
    workflow: [
      { label: "Camera capture", detail: "Parts imaged on the line", kind: "system" },
      { label: "Defect detection", detail: "Vision model classifies faults", kind: "ai" },
      { label: "Tolerance check", detail: "Confidence and spec thresholds", kind: "rule" },
      { label: "QA confirmation", detail: "Inspector reviews borderline parts", kind: "human" },
      { label: "Line analytics", detail: "Defect trends reported", kind: "system" },
    ],
    image: { src: "/assets/industries/manufacturing-construction.jpg", alt: "Construction crew in safety vests working beside a concrete mixer and excavator" },
    link: route("manufacturing-construction", VIEW),
  },
  {
    id: "edtech",
    name: "EdTech",
    title: "AI in EdTech",
    intro: "AI can support learners and reduce repetitive content and administrative work.",
    challenges: [
      "Learners need help outside class hours",
      "Educators spend hours creating and adapting material",
      "Support teams answer the same questions repeatedly",
    ],
    useCases: ["Learning assistants", "Content generation", "Student support"],
    tech: ["LLM tutors grounded in course content", "RAG over curricula", "Content moderation", "LMS integration", "Evaluation sets"],
    workflow: [
      { label: "Student question", detail: "Asked in the course app", kind: "system" },
      { label: "Course retrieval", detail: "Relevant lessons and notes found", kind: "ai" },
      { label: "Guided answer", detail: "Hints first, sources cited", kind: "ai" },
      { label: "Safety filter", detail: "Age and policy checks", kind: "rule" },
      { label: "Educator insight", detail: "Common gaps surfaced to teachers", kind: "human" },
    ],
    image: { src: "/assets/industries/education.jpg", alt: "Three students laughing while studying together at laptops" },
    link: route("education", VIEW),
  },
  {
    id: "travel",
    name: "Travel",
    title: "AI in Travel",
    intro: "AI can support guest interactions, service workflows and demand planning.",
    challenges: [
      "Guest questions peak at check-in and late at night",
      "Reviews pile up across many platforms",
      "Pricing and staffing react to demand too late",
    ],
    useCases: ["Guest assistants", "Review analysis", "Demand forecasting"],
    tech: ["Multilingual LLM assistants", "Sentiment & topic models", "Demand forecasting", "PMS / booking integration", "Handoff to staff"],
    workflow: [
      { label: "Guest message", detail: "Chat, app or kiosk", kind: "system" },
      { label: "Intent & language", detail: "Request understood in any language", kind: "ai" },
      { label: "Booking lookup", detail: "Reservation and policy checked", kind: "rule" },
      { label: "Answer or handoff", detail: "Staff take over special requests", kind: "human" },
      { label: "Service logged", detail: "Feeds review and demand insight", kind: "system" },
    ],
    image: { src: "/assets/industries/travel-hospitality.jpg", alt: "A guest tapping a hotel self check-in tablet next to a reception bell" },
    link: route("travel-hospitality", VIEW),
  },
  {
    id: "entertainment",
    name: "Entertainment",
    title: "AI in Entertainment",
    intro: "AI can help organize, analyze and support content workflows at scale.",
    challenges: [
      "Large libraries with inconsistent metadata",
      "Viewers leave when they cannot find something to watch",
      "Editorial teams tag and summarise content by hand",
    ],
    useCases: ["Content tagging", "Recommendation systems", "Content assistance"],
    tech: ["Video & audio understanding", "Multimodal embeddings", "Recommendation models", "Speech-to-text", "Editorial tooling"],
    workflow: [
      { label: "Content ingest", detail: "New titles and episodes", kind: "system" },
      { label: "Auto-tagging", detail: "Scenes, genres, moods detected", kind: "ai" },
      { label: "Editorial review", detail: "Tags approved or corrected", kind: "human" },
      { label: "Recommendations", detail: "Catalog ranked per viewer", kind: "ai" },
      { label: "Engagement measured", detail: "Feeds the next model version", kind: "system" },
    ],
    image: { src: "/assets/industries/media-ott.jpg", alt: "Two people on a sofa watching a film on a wall-mounted TV" },
    link: route("media-ott", VIEW),
  },
  {
    id: "saas",
    name: "SaaS",
    title: "AI in SaaS",
    intro:
      "AI can become a product capability or an internal layer for search, support and workflow automation.",
    challenges: [
      "Users cannot find answers across docs and tickets",
      "Support volume grows faster than the team",
      "AI features must respect each tenant's data and permissions",
    ],
    useCases: ["AI copilots", "Enterprise search", "Support automation"],
    tech: ["LLM copilots", "RAG with permission-aware retrieval", "Agents with tool calling", "Usage & cost monitoring", "Evals in CI"],
    workflow: [
      { label: "User request", detail: "Asked inside the product", kind: "system" },
      { label: "Permission-aware search", detail: "Only the tenant's own data", kind: "rule" },
      { label: "Copilot response", detail: "Grounded answer or action plan", kind: "ai" },
      { label: "User confirms", detail: "Actions run only after approval", kind: "human" },
      { label: "Traced & evaluated", detail: "Quality and cost monitored", kind: "system" },
    ],
    image: { src: "/assets/industries/enterprise-saas.jpg", alt: "Two colleagues reviewing an analytics dashboard on a laptop" },
    link: route("enterprise-saas", VIEW),
  },
];
