import {
  siClaude,
  siCrewai,
  siDocker,
  siFastapi,
  siGooglegemini,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siMeta,
  siMistralai,
  siMlflow,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siQdrant,
  siReact,
  siWeightsandbiases,
} from "simple-icons";

/**
 * Section 05 — AI technology ecosystem.
 * Layer and technology descriptions are DianApps copy (not from the content
 * doc); the doc's full "AI Tech Stack" list is preserved in `fullStack`.
 */

/** A real mark: a simple-icons path, or a partner SVG file. No mark → text-only tile. */
export type TechMark = { kind: "path"; d: string } | { kind: "img"; src: string; w: number; h: number };

export type Tech = {
  id: string;
  name: string;
  purpose: string;
  mark?: TechMark;
  /** Technologies this one is commonly wired to (made symmetric below). */
  pairs: string[];
};

export type Layer = {
  id: string;
  index: string;
  name: string;
  short: string;
  does: string;
  decisions: string[];
  techs: Tech[];
};

const p = (icon: { path: string }): TechMark => ({ kind: "path", d: icon.path });

export const ecosystemCopy = {
  eyebrow: "Technology ecosystem",
  act: "Act 03 · Models & agents",
  title: "Intelligence Is Not One Model.\nIt's an Entire Ecosystem.",
  // Tech-stack sub text from the content doc.
  lede: "AI and machine learning development services need a stack chosen around privacy, cost, latency, model capability, deployment and existing infrastructure.",
  fullStackTitle: "An AI Tech Stack Selected Around Your Constraints",
  fullStackLabel: "Full stack we work across",
};

export const layers: Layer[] = [
  {
    id: "intelligence",
    index: "L1",
    name: "Intelligence",
    short: "Foundation models that reason, generate and understand.",
    does: "The model layer supplies language, vision and reasoning capability. Most products use more than one model: a capable model for hard requests and a smaller, cheaper one for routine work.",
    decisions: [
      "Hosted API or open-weight model you run yourself",
      "Capability versus cost and latency per request",
      "Data residency, retention and privacy terms",
    ],
    techs: [
      {
        id: "openai",
        name: "OpenAI",
        purpose: "GPT models for reasoning, generation, tool calling, embeddings and speech, served through the OpenAI API.",
        mark: { kind: "img", src: "/assets/partners/openai-light.svg", w: 24, h: 24 },
        pairs: ["langchain", "langgraph", "autogen", "azure", "pinecone"],
      },
      {
        id: "claude",
        name: "Anthropic Claude",
        purpose: "Claude models for long-context reasoning, writing, coding and tool use in assistants and agents.",
        mark: p(siClaude),
        pairs: ["langgraph", "mcp", "aws", "pgvector"],
      },
      {
        id: "gemini",
        name: "Google Gemini",
        purpose: "Multimodal Gemini models for text, image, audio and video, available directly or through Vertex AI.",
        mark: p(siGooglegemini),
        pairs: ["langchain", "vertex", "mcp"],
      },
      {
        id: "llama",
        name: "Meta Llama",
        purpose: "Open-weight models that can be self-hosted and fine-tuned when data has to stay inside your environment.",
        mark: p(siMeta),
        pairs: ["langchain", "kubernetes", "qdrant", "fastapi"],
      },
      {
        id: "mistral",
        name: "Mistral",
        purpose: "Efficient open-weight and hosted models, useful where cost, latency or European hosting matter.",
        mark: p(siMistralai),
        pairs: ["langchain", "kubernetes", "weaviate"],
      },
    ],
  },
  {
    id: "orchestration",
    index: "L2",
    name: "Orchestration",
    short: "Chains, agents and tools that turn a model into a workflow.",
    does: "Orchestration decides what happens around each model call: which context to fetch, which tool to use, when to retry, and when to hand over to a person.",
    decisions: [
      "Fixed chain, stateful graph or multi-agent team",
      "Which tools an agent may call, and with what permissions",
      "Where human approval sits in the loop",
    ],
    techs: [
      {
        id: "langchain",
        name: "LangChain",
        purpose: "Framework of building blocks for prompts, model calls, retrievers, document loaders and tool integrations.",
        mark: p(siLangchain),
        pairs: ["openai", "pinecone", "weaviate", "qdrant", "python"],
      },
      {
        id: "langgraph",
        name: "LangGraph",
        purpose: "Graph runtime for stateful, multi-step agents with branching, retries, persistence and human-in-the-loop checkpoints.",
        mark: p(siLanggraph),
        pairs: ["langchain", "claude", "openai", "guardrails", "python"],
      },
      {
        id: "crewai",
        name: "CrewAI",
        purpose: "Framework for role-based multi-agent teams that split one task across specialised agents.",
        mark: p(siCrewai),
        pairs: ["openai", "mcp", "python"],
      },
      {
        id: "autogen",
        name: "AutoGen",
        purpose: "Microsoft's open-source framework for multi-agent conversations and agent collaboration.",
        pairs: ["openai", "azure", "python"],
      },
      {
        id: "mcp",
        name: "MCP",
        purpose: "Model Context Protocol: an open standard for exposing tools and data sources to AI applications in a consistent way.",
        mark: p(siModelcontextprotocol),
        pairs: ["claude", "langgraph", "node", "crewai"],
      },
    ],
  },
  {
    id: "knowledge",
    index: "L3",
    name: "Knowledge",
    short: "Vector search that grounds answers in your own data.",
    does: "The knowledge layer stores embeddings of your documents and records so the application can retrieve relevant, permitted context before the model answers.",
    decisions: [
      "Managed service or a store inside your own database",
      "Chunking, metadata and access filters per document",
      "Keyword, vector or hybrid retrieval",
    ],
    techs: [
      {
        id: "pinecone",
        name: "Pinecone",
        purpose: "Managed vector database for similarity search at scale without running search infrastructure.",
        pairs: ["langchain", "openai", "aws"],
      },
      {
        id: "weaviate",
        name: "Weaviate",
        purpose: "Open-source vector database with hybrid keyword-plus-vector search, self-hosted or managed.",
        pairs: ["langchain", "kubernetes", "docker"],
      },
      {
        id: "pgvector",
        name: "pgvector",
        purpose: "PostgreSQL extension that keeps embeddings beside relational data, reusing your existing database, backups and access controls.",
        pairs: ["claude", "langgraph", "fastapi", "aws"],
      },
      {
        id: "qdrant",
        name: "Qdrant",
        purpose: "Open-source vector search engine with rich payload filtering, run self-hosted or as a managed cloud.",
        mark: p(siQdrant),
        pairs: ["langchain", "docker", "kubernetes", "llama"],
      },
    ],
  },
  {
    id: "infrastructure",
    index: "L4",
    name: "Infrastructure",
    short: "Cloud, containers and managed AI platforms.",
    does: "Infrastructure hosts models, retrieval and APIs with the right network boundaries, scaling and cost controls, usually inside the cloud you already run.",
    decisions: [
      "Which cloud and region, based on existing contracts and residency",
      "Managed model endpoints or self-hosted GPUs",
      "Network isolation, secrets and scaling policy",
    ],
    techs: [
      {
        id: "aws",
        name: "AWS",
        purpose: "Cloud infrastructure plus Amazon Bedrock and SageMaker for hosted models, training and deployment.",
        mark: { kind: "img", src: "/assets/partners/aws-light.svg", w: 32, h: 32 },
        pairs: ["claude", "kubernetes", "docker", "pgvector"],
      },
      {
        id: "azure",
        name: "Azure",
        purpose: "Microsoft cloud, including Azure OpenAI and Azure AI services, for teams standardised on Microsoft tenancy.",
        pairs: ["openai", "autogen", "kubernetes"],
      },
      {
        id: "vertex",
        name: "Vertex AI",
        purpose: "Google Cloud's AI platform for Gemini access, model training, tuning and managed prediction endpoints.",
        pairs: ["gemini", "python", "mlflow"],
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        purpose: "Orchestrates containerised model servers, workers and APIs with autoscaling and rolling releases.",
        mark: p(siKubernetes),
        pairs: ["docker", "llama", "fastapi", "monitoring"],
      },
      {
        id: "docker",
        name: "Docker",
        purpose: "Packages services and model runtimes into reproducible containers across development and production.",
        mark: p(siDocker),
        pairs: ["kubernetes", "fastapi", "node"],
      },
    ],
  },
  {
    id: "engineering",
    index: "L5",
    name: "Engineering",
    short: "The software that users and systems actually touch.",
    does: "Engineering turns AI capability into a product: typed APIs, streaming interfaces, authentication and the integrations that connect AI to the rest of your software.",
    decisions: [
      "Where inference runs: backend service, edge or batch job",
      "Streaming, review and correction patterns in the UI",
      "How AI features plug into existing apps and APIs",
    ],
    techs: [
      {
        id: "python",
        name: "Python",
        purpose: "Primary language for machine learning, data pipelines, evaluation and model serving.",
        mark: p(siPython),
        pairs: ["fastapi", "langchain", "mlflow", "langgraph"],
      },
      {
        id: "node",
        name: "Node.js",
        purpose: "JavaScript runtime for API layers, integrations and streaming AI responses to clients.",
        mark: p(siNodedotjs),
        pairs: ["next", "mcp", "langchain"],
      },
      {
        id: "fastapi",
        name: "FastAPI",
        purpose: "Python web framework for typed, asynchronous inference and model-serving APIs.",
        mark: p(siFastapi),
        pairs: ["python", "docker", "react"],
      },
      {
        id: "react",
        name: "React",
        purpose: "UI library for chat, copilot, review and human-approval interfaces.",
        mark: p(siReact),
        pairs: ["next", "fastapi"],
      },
      {
        id: "next",
        name: "Next.js",
        purpose: "React framework for AI product front ends with server rendering and streamed responses.",
        mark: p(siNextdotjs),
        pairs: ["react", "node"],
      },
    ],
  },
  {
    id: "evaluation",
    index: "L6",
    name: "Evaluation & Monitoring",
    short: "Proof that the system works, and keeps working.",
    does: "This layer measures quality before release and watches behaviour after it: test sets, scoring, traces, cost and drift, with guardrails enforcing the rules in between.",
    decisions: [
      "What counts as a correct, grounded answer for this use case",
      "Release gates and regression thresholds",
      "Which signals trigger review, rollback or retraining",
    ],
    techs: [
      {
        id: "mlflow",
        name: "MLflow",
        purpose: "Open-source experiment tracking, model registry and versioning, with tracing for generative AI apps.",
        mark: p(siMlflow),
        pairs: ["python", "vertex", "evaluation"],
      },
      {
        id: "wandb",
        name: "Weights & Biases",
        purpose: "Experiment tracking, dataset and model versioning, and inspection of LLM traces.",
        mark: p(siWeightsandbiases),
        pairs: ["python", "evaluation"],
      },
      {
        id: "evaluation",
        name: "AI evaluation",
        purpose: "Representative test sets and automated plus human scoring that measure accuracy, grounding and regressions before each release.",
        pairs: ["mlflow", "wandb", "langgraph", "guardrails"],
      },
      {
        id: "monitoring",
        name: "Monitoring",
        purpose: "Production telemetry for answer quality, latency, cost, usage and drift.",
        pairs: ["kubernetes", "aws", "guardrails", "mlflow"],
      },
      {
        id: "guardrails",
        name: "Guardrails",
        purpose: "Input and output checks such as PII filtering, policy rules, schema validation and tool permissions.",
        pairs: ["langgraph", "evaluation", "monitoring"],
      },
    ],
  },
];

export type TracePreset = {
  id: string;
  label: string;
  summary: string;
  /** One step per layer, top to bottom. */
  steps: { tech: string; role: string }[];
};

export const tracePresets: TracePreset[] = [
  {
    id: "support",
    label: "Support copilot",
    summary: "An assistant that drafts grounded replies for support agents inside their existing console.",
    steps: [
      { tech: "claude", role: "Drafts replies from retrieved policy and ticket history" },
      { tech: "langgraph", role: "Routes intents and escalates to a person when unsure" },
      { tech: "pgvector", role: "Retrieves help-centre articles beside ticket data" },
      { tech: "aws", role: "Hosts services inside the client's own cloud account" },
      { tech: "next", role: "Agent console with suggested replies and sources" },
      { tech: "guardrails", role: "Redacts PII and checks replies against policy" },
    ],
  },
  {
    id: "documents",
    label: "Document intelligence",
    summary: "A pipeline that reads contracts and forms, extracts fields and answers questions with citations.",
    steps: [
      { tech: "openai", role: "Extracts fields and summarises clauses" },
      { tech: "langchain", role: "Loads, splits and routes documents through extraction" },
      { tech: "weaviate", role: "Hybrid search across clauses and metadata" },
      { tech: "azure", role: "Runs in the organisation's Microsoft tenancy" },
      { tech: "fastapi", role: "Typed extraction API for downstream systems" },
      { tech: "evaluation", role: "Scores extraction accuracy against labelled samples" },
    ],
  },
  {
    id: "agentic",
    label: "Agentic workflow",
    summary: "An agent that plans multi-step operations work, calls approved tools and asks for sign-off.",
    steps: [
      { tech: "gemini", role: "Plans steps and decides which tool to call next" },
      { tech: "mcp", role: "Exposes approved internal tools with scoped access" },
      { tech: "qdrant", role: "Recalls runbooks and past resolutions" },
      { tech: "kubernetes", role: "Scales agent workers and tool services" },
      { tech: "node", role: "Integrates with ticketing, CRM and messaging APIs" },
      { tech: "monitoring", role: "Traces every action, cost and outcome" },
    ],
  },
];

/** Symmetric adjacency: if A lists B, B is connected to A too. */
export const connections: Record<string, string[]> = (() => {
  const map: Record<string, Set<string>> = {};
  for (const l of layers)
    for (const t of l.techs) {
      map[t.id] ??= new Set();
      for (const q of t.pairs) {
        map[t.id].add(q);
        (map[q] ??= new Set()).add(t.id);
      }
    }
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, [...v]]));
})();

export const techById: Record<string, Tech & { layer: string }> = Object.fromEntries(
  layers.flatMap((l) => l.techs.map((t) => [t.id, { ...t, layer: l.name }])),
);

/** The content doc's full "AI Tech Stack" table, grouped for reading. Names verbatim. */
export const fullStack: { group: string; items: string[] }[] = [
  { group: "Models", items: ["OpenAI", "Anthropic", "Google", "Meta Llama", "Mistral", "Hugging Face"] },
  { group: "Orchestration & agents", items: ["LangChain", "LangGraph", "LlamaIndex", "CrewAI", "AutoGen"] },
  { group: "Vector & data platforms", items: ["Pinecone", "Weaviate", "pgvector", "Qdrant", "Snowflake", "BigQuery", "Databricks"] },
  { group: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "NLP Libraries"] },
  { group: "Cloud & MLOps", items: ["AWS SageMaker", "Azure AI", "Vertex AI", "Kubernetes", "Docker", "MLflow", "Weights & Biases"] },
  { group: "Application engineering", items: ["Python", "FastAPI", "Node.js", "Next.js", "React", "React Native", "Flutter"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
];
