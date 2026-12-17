/**
 * Section 03 — AI engineering playground. Every value here is sample data for
 * local, in-browser simulations. Nothing is fetched, and no rating below is a
 * benchmark: the UI labels all of it as illustrative.
 */

export const playground = {
  eyebrow: "AI engineering lab",
  act: "Act 02 · Data & intelligence",
  title: "Don't Just Read About AI.\nExperience How Intelligence Is Engineered.",
  lede: "Four working simulations of the systems we engineer: retrieval pipelines, agent orchestration, workflow automation and model selection. Each one runs locally in your browser on sample data, so you can see how the parts fit before we build the real thing on yours.",
  simLabel: "Simulated run · sample data · no external systems are called",
};

export type DemoId = "rag" | "agents" | "workflow" | "models";

export type DemoIntro = {
  id: DemoId;
  tab: string;
  kicker: string;
  title: string;
  summary: string;
  points: string[];
};

export const demos: DemoIntro[] = [
  {
    id: "rag",
    tab: "RAG Visualizer",
    kicker: "Retrieval-augmented generation",
    title: "Follow a question from documents to a grounded, cited answer.",
    summary:
      "RAG connects a language model with your trusted knowledge. Documents are chunked, embedded and indexed in a vector database; at query time the most relevant passages are retrieved, re-ranked and passed to the model with instructions to cite them, and to say so when the sources do not contain the answer.",
    points: [
      "Inspect every stage: what happens, sample input and output, typical technology",
      "Run a sample query and watch retrieval scores and citations",
      "Try a question with no matching source to see hallucination control",
    ],
  },
  {
    id: "agents",
    tab: "Agent Control Room",
    kicker: "Agentic AI orchestration",
    title: "Watch a multi-agent run plan, call tools, recover and wait for a human.",
    summary:
      "AI agents break a request into steps, call tools such as databases and APIs, and hand results between specialised agents. Production agents need observable logs, retries with backoff, bounded permissions and a human approval step before anything consequential happens.",
    points: [
      "Live status for every agent: queued, running, done, waiting or failed",
      "Timestamped execution log with structured tool calls",
      "Approve the report or request one revision; simulate a tool timeout",
    ],
  },
  {
    id: "workflow",
    tab: "Workflow Builder",
    kicker: "Intelligent workflow automation",
    title: "Assemble an AI workflow and let the validator check your design.",
    summary:
      "Intelligent automation is still software engineering: steps have contracts, order matters and risky actions need review. Add, remove and reorder nodes, start from a preset, and get the same kind of design feedback our engineers give in an architecture review.",
    points: [
      "Eight node types from input and retrieval to agents and human approval",
      "Presets for a RAG assistant, ticket triage and document extraction",
      "Live validation hints and a step-by-step simulated run",
    ],
  },
  {
    id: "models",
    tab: "Model Intelligence",
    kicker: "Architecture & model selection",
    title: "Weigh model options against what your use case actually needs.",
    summary:
      "There is no single best model. Hosted frontier models, smaller hosted models, self-hosted open-weight models, on-device models and fine-tuned task models trade capability against latency, cost, privacy and context. Set your priorities and see how the options re-rank, then compare two side by side.",
    points: [
      "Priority weights or scenario presets re-rank options with a fit score",
      "Side-by-side comparison with a radar chart and tradeoff notes",
      "Illustrative relative ratings, not benchmarks",
    ],
  },
];

/* ------------------------------------------------------------------ RAG */

export type RagStageId = "docs" | "chunk" | "embed" | "vdb" | "retrieve" | "llm" | "answer";

export type RagStage = {
  id: RagStageId;
  label: string;
  short: string;
  what: string;
  input: string;
  output: string;
  tech: string[];
};

export const ragStages: RagStage[] = [
  {
    id: "docs",
    label: "Documents",
    short: "Source of truth",
    what: "Approved sources are collected and cleaned: policies, help-centre articles, contracts, tickets. Each file keeps metadata such as owner, version and access level so answers can be traced and permission-filtered later.",
    input: "billing-policy.pdf, plans-faq.md, terms-of-service.pdf (sample knowledge base)",
    output: "3 documents · 42 pages · parsed to clean text with metadata",
    tech: ["PDF / HTML parsers", "OCR for scans", "Metadata: owner, version, ACL"],
  },
  {
    id: "chunk",
    label: "Chunking",
    short: "Split for retrieval",
    what: "Text is split into overlapping chunks small enough to retrieve precisely but large enough to keep meaning. Headings travel with each chunk so the model knows where a passage came from.",
    input: "billing-policy.pdf · §4 Refunds (1,830 tokens)",
    output: "4 chunks · 512 tokens each · 64-token overlap",
    tech: ["Recursive text splitter", "512-token chunks, 64 overlap", "Heading-aware boundaries"],
  },
  {
    id: "embed",
    label: "Embeddings",
    short: "Text → vectors",
    what: "An embedding model turns every chunk into a vector, a list of numbers where similar meaning sits close together. The same model later embeds the user's question so both live in one space.",
    input: "\"Annual plans can be refunded in full within 30 days…\"",
    output: "[0.021, -0.113, 0.087, … ] · 1536-dim vector",
    tech: ["Embedding model (hosted or open-weight)", "1536-dim vectors", "Batch jobs with re-embedding on change"],
  },
  {
    id: "vdb",
    label: "Vector DB",
    short: "Index + metadata",
    what: "Vectors are stored in an index built for fast similarity search, next to the chunk text and metadata. Metadata filters keep results inside the right product, region or permission scope.",
    input: "128 vectors + metadata { doc, section, plan, acl }",
    output: "HNSW index · filterable by plan = \"annual\"",
    tech: ["pgvector", "Pinecone", "Qdrant", "Metadata filters"],
  },
  {
    id: "retrieve",
    label: "Retrieval",
    short: "Find + re-rank",
    what: "The question is embedded and matched against the index with hybrid search (vectors plus keywords). A re-ranker reorders candidates and only chunks above a relevance threshold are kept as context.",
    input: "\"What is our refund window for annual plans?\"",
    output: "top-k = 3 chunks above threshold 0.75",
    tech: ["Hybrid search (vector + BM25)", "Cross-encoder re-ranking", "Top-k + score threshold"],
  },
  {
    id: "llm",
    label: "LLM",
    short: "Reason over context",
    what: "The model receives a prompt with the question, the retrieved chunks and strict instructions: answer only from the context, cite each source, and say so when the context does not contain the answer.",
    input: "system rules + question + 3 retrieved chunks with source ids",
    output: "Draft answer with inline citation markers [1] [2]",
    tech: ["Prompt template with citation rules", "Context window budget", "Guardrails + output schema"],
  },
  {
    id: "answer",
    label: "Response",
    short: "Grounded + cited",
    what: "The answer is returned with links to the exact passages it used. Responses are logged for evaluation so groundedness and retrieval quality can be measured and improved over time.",
    input: "Draft answer + citation map",
    output: "Answer with clickable source citations",
    tech: ["Citation rendering", "Feedback capture", "Offline evals for groundedness"],
  },
];

export type RagChunk = { id: string; source: string; text: string; score: number };

export type RagScenario = {
  id: "grounded" | "ungrounded";
  label: string;
  question: string;
  chunks: RagChunk[];
  /** Answer segments; `cite` refers to chunk ids. */
  answer: { text: string; cite?: string }[];
  note: string;
};

export const ragThreshold = 0.75;

export const ragScenarios: RagScenario[] = [
  {
    id: "grounded",
    label: "Answerable question",
    question: "What is our refund window for annual plans?",
    chunks: [
      {
        id: "1",
        source: "billing-policy.pdf · §4.2 Refunds",
        text: "Annual plans can be refunded in full within 30 days of the purchase or renewal date.",
        score: 0.91,
      },
      {
        id: "2",
        source: "plans-faq.md · Annual billing",
        text: "After 30 days, annual plans are not refundable but can be cancelled to stop the next renewal.",
        score: 0.86,
      },
      {
        id: "3",
        source: "terms-of-service.pdf · §9 Payments",
        text: "Refunds are issued to the original payment method within 5–10 business days.",
        score: 0.78,
      },
    ],
    answer: [
      { text: "Annual plans can be refunded in full within 30 days of purchase or renewal.", cite: "1" },
      { text: " After that window they are not refundable, but you can cancel to stop the next renewal.", cite: "2" },
      { text: " Approved refunds go back to the original payment method within 5–10 business days.", cite: "3" },
    ],
    note: "3 of 3 retrieved chunks passed the relevance threshold, so the model answered from them and cited each one.",
  },
  {
    id: "ungrounded",
    label: "No matching source",
    question: "What is the parental leave policy for contractors?",
    chunks: [
      {
        id: "1",
        source: "terms-of-service.pdf · §2 Accounts",
        text: "Account holders are responsible for users they invite, including contractors.",
        score: 0.41,
      },
      {
        id: "2",
        source: "plans-faq.md · Team seats",
        text: "Seats can be reassigned when a team member leaves the organisation.",
        score: 0.36,
      },
      {
        id: "3",
        source: "billing-policy.pdf · §6 Pauses",
        text: "Subscriptions can be paused for up to three months once per year.",
        score: 0.29,
      },
    ],
    answer: [
      {
        text: "I couldn't find this in the provided sources. The knowledge base covers billing, plans and terms of service, but nothing about leave policies. Please check with HR or add the relevant policy document.",
      },
    ],
    note: "No chunk reached the 0.75 threshold, so no context was passed as evidence and the model declined instead of guessing.",
  },
];

/* --------------------------------------------------------------- Agents */

export type AgentStepId = "request" | "planner" | "db" | "analysis" | "report" | "approval";

export const agentTask =
  "Analyse customer feedback, identify recurring complaints and prepare an actionable report.";

export const agentSteps: { id: AgentStepId; label: string; role: string }[] = [
  { id: "request", label: "User request", role: "Input" },
  { id: "planner", label: "Planner agent", role: "Plans sub-tasks" },
  { id: "db", label: "Database tool", role: "Read-only SQL" },
  { id: "analysis", label: "Analysis agent", role: "Clusters themes" },
  { id: "report", label: "Report generator", role: "Drafts report" },
  { id: "approval", label: "Human approval", role: "Reviewer sign-off" },
];

/** Recurring complaint themes in the SIMULATED feedback dataset. */
export const agentThemes = [
  { theme: "Slow checkout on mobile", count: 212 },
  { theme: "Confusing invoice after plan change", count: 167 },
  { theme: "Slow first reply from support", count: 141 },
  { theme: "No CSV export for reports", count: 96 },
];
export const agentDatasetRows = 1284;

export const agentReport = {
  title: "Customer feedback: recurring complaints (Sep – Nov, sample)",
  draft: [
    "Mobile checkout latency is the most frequent complaint (212 mentions).",
    "Plan-change invoices confuse customers (167 mentions).",
    "First-reply time from support drives 141 complaints.",
    "CSV export is the most requested missing feature (96 mentions).",
  ],
  revised: [
    "P1 · Mobile checkout latency (212). Owner: Payments squad. Action: profile the payment step and cut it below 2s.",
    "P1 · Plan-change invoices (167). Owner: Billing. Action: add a proration line and an explainer email.",
    "P2 · Support first reply (141). Owner: Support ops. Action: AI-drafted first replies with agent review.",
    "P3 · CSV export (96). Owner: Reporting. Action: scope export for the next planning cycle.",
  ],
  reviewerNote: "Add owners and priorities so each finding is actionable.",
};

/* ------------------------------------------------------------- Workflow */

export type NodeKind = "input" | "database" | "embedding" | "vector" | "llm" | "agent" | "approval" | "output";

export const nodeKinds: Record<NodeKind, { label: string; config: string; sample: string }> = {
  input: { label: "Input", config: "Trigger: API request", sample: '{ "text": "Customer message received" }' },
  database: { label: "Database", config: "Postgres · read-only", sample: "rows: 24 · customer history attached" },
  embedding: { label: "Embedding", config: "1536-dim · batch 64", sample: "vector[1536] for query" },
  vector: { label: "Vector Search", config: "top-k 5 · hybrid", sample: "5 chunks · best score 0.88" },
  llm: { label: "LLM", config: "Prompt v3 · JSON output", sample: '{ "summary": "…", "citations": [1, 3] }' },
  agent: { label: "AI Agent", config: "Tools: CRM, ticketing", sample: "plan: 3 steps · 2 tool calls" },
  approval: { label: "Human Approval", config: "Reviewer: team lead", sample: "approved by reviewer (simulated)" },
  output: { label: "Output", config: "Webhook + audit log", sample: "200 OK · result delivered" },
};

export const paletteOrder: NodeKind[] = ["input", "database", "embedding", "vector", "llm", "agent", "approval", "output"];

export type WorkflowPreset = { id: string; label: string; nodes: { kind: NodeKind; config?: string }[] };

export const workflowPresets: WorkflowPreset[] = [
  {
    id: "rag",
    label: "RAG assistant",
    nodes: [
      { kind: "input", config: "Trigger: chat message" },
      { kind: "embedding", config: "Embed user question" },
      { kind: "vector", config: "top-k 5 · plan filter" },
      { kind: "llm", config: "Answer with citations" },
      { kind: "output", config: "Chat reply + sources" },
    ],
  },
  {
    id: "triage",
    label: "Agentic ticket triage",
    nodes: [
      { kind: "input", config: "Trigger: new ticket" },
      { kind: "database", config: "Fetch customer history" },
      { kind: "llm", config: "Classify intent + urgency" },
      { kind: "agent", config: "Route, tag, draft reply" },
      { kind: "approval", config: "Agent reviews reply" },
      { kind: "output", config: "Update helpdesk" },
    ],
  },
  {
    id: "extract",
    label: "Document extraction",
    nodes: [
      { kind: "input", config: "Trigger: uploaded invoice" },
      { kind: "llm", config: "Extract fields to schema" },
      { kind: "approval", config: "Low-confidence fields only" },
      { kind: "database", config: "Write to ERP staging" },
      { kind: "output", config: "Confirmation + audit log" },
    ],
  },
];

/* --------------------------------------------------------------- Models */

export type CriterionId = "capability" | "latency" | "cost" | "privacy" | "context" | "evals";

export const criteria: { id: CriterionId; label: string; hint: string }[] = [
  { id: "capability", label: "Capability", hint: "Reasoning and breadth on open-ended tasks" },
  { id: "latency", label: "Latency", hint: "Higher = faster responses" },
  { id: "cost", label: "Cost", hint: "Higher = lower cost per request at volume" },
  { id: "privacy", label: "Privacy", hint: "Higher = more control over where data goes" },
  { id: "context", label: "Context window", hint: "Higher = more text per request" },
  { id: "evals", label: "Eval performance", hint: "Typical results on task-specific evaluations" },
];

export const ratingsDisclaimer =
  "Illustrative relative ratings for discussion, not benchmarks. Real selection is based on evaluation against your own data.";

export type ModelOption = {
  id: string;
  label: string;
  kind: string;
  ratings: Record<CriterionId, number>;
  strengths: string;
  tradeoffs: string;
};

export const modelOptions: ModelOption[] = [
  {
    id: "frontier",
    label: "Frontier hosted LLM",
    kind: "Hosted API",
    ratings: { capability: 5, latency: 2, cost: 1, privacy: 2, context: 5, evals: 5 },
    strengths: "Best for complex reasoning, long documents and agent planning.",
    tradeoffs: "Highest cost per request and slower responses; data leaves your environment unless an enterprise agreement or private deployment is in place.",
  },
  {
    id: "mid",
    label: "Mid-tier hosted LLM",
    kind: "Hosted API",
    ratings: { capability: 4, latency: 3, cost: 3, privacy: 2, context: 4, evals: 4 },
    strengths: "A strong default for most assistants, summarisation and RAG.",
    tradeoffs: "May need better prompts or retrieval to match frontier quality on hard edge cases.",
  },
  {
    id: "small-hosted",
    label: "Small fast hosted model",
    kind: "Hosted API",
    ratings: { capability: 2, latency: 5, cost: 5, privacy: 2, context: 3, evals: 3 },
    strengths: "Ideal for classification, routing and high-volume, low-latency steps.",
    tradeoffs: "Weaker multi-step reasoning; best paired with a larger model for escalation.",
  },
  {
    id: "open-self",
    label: "Open-weight model, self-hosted",
    kind: "Your cloud / VPC",
    ratings: { capability: 4, latency: 3, cost: 3, privacy: 5, context: 3, evals: 3 },
    strengths: "Data stays in your environment; full control over versions and fine-tuning.",
    tradeoffs: "You own GPU capacity, scaling, patching and monitoring; cost is efficient only at steady volume.",
  },
  {
    id: "edge",
    label: "Small open-weight model, on-device / edge",
    kind: "Device / edge",
    ratings: { capability: 2, latency: 4, cost: 5, privacy: 5, context: 2, evals: 2 },
    strengths: "Works offline with no per-request fees; data never leaves the device.",
    tradeoffs: "Limited by device memory; suited to narrow tasks like extraction, suggestions or on-device search.",
  },
  {
    id: "fine-tuned",
    label: "Fine-tuned task-specific model",
    kind: "Hosted or self-hosted",
    ratings: { capability: 3, latency: 4, cost: 4, privacy: 4, context: 2, evals: 5 },
    strengths: "Excellent, consistent results on one well-defined task with a stable format.",
    tradeoffs: "Needs quality labelled data and retraining as the task drifts; weaker outside its task.",
  },
];

export type Weights = Record<CriterionId, number>;

export const scenarios: { id: string; label: string; weights: Weights }[] = [
  { id: "balanced", label: "Balanced", weights: { capability: 3, latency: 3, cost: 3, privacy: 3, context: 3, evals: 3 } },
  { id: "regulated", label: "Regulated data", weights: { capability: 3, latency: 2, cost: 2, privacy: 5, context: 2, evals: 4 } },
  { id: "support", label: "High-volume support", weights: { capability: 2, latency: 5, cost: 5, privacy: 2, context: 1, evals: 3 } },
  { id: "reasoning", label: "Complex reasoning", weights: { capability: 5, latency: 1, cost: 1, privacy: 2, context: 4, evals: 5 } },
];
