/**
 * Section 02: The evolution of engineering.
 * Headline and the "What Is AI Development?" block are from the AI page content
 * doc (verbatim). Diagram descriptions and code samples are page copy written
 * for this section; code is illustrative TypeScript with placeholder clients.
 */

export type NodeKind = "code" | "data" | "model";
export type FoundationId = "api" | "data" | "test" | "sec" | "cicd" | "obs";

export type ArchNode = {
  id: string;
  label: string;
  /** Short line under the label in the diagram. */
  meta: string;
  kind: NodeKind;
  title: string;
  body: string;
  /** Shared-foundation concerns this stage relies on (ids from `foundation.items`). */
  uses: FoundationId[];
  file: string;
  code: string[];
};

export type Track = {
  id: "trad" | "ai";
  name: string;
  tagline: string;
  nodes: ArchNode[];
};

export const evolutionHead = {
  eyebrow: "The shift",
  act: "Act 01 · Software engineering",
  title: "Software Engineering Built the Digital World.\nAI Engineering Is Making It Intelligent.",
  lede: "AI engineering does not start from scratch. It keeps the APIs, business logic, tests and controls of conventional software and adds components that can read context and handle ambiguity. Select any stage to see what changes, and what doesn't.",
};

export const kindLabel: Record<NodeKind, string> = {
  code: "Conventional code",
  data: "Data & retrieval",
  model: "Probabilistic model",
};

export const tracks: Track[] = [
  {
    id: "trad",
    name: "Traditional software engineering",
    tagline: "Explicit rules. Same input, same output.",
    nodes: [
      {
        id: "trad-input",
        uses: ["api", "sec"],
        label: "Input",
        meta: "Form · API · event",
        kind: "code",
        title: "Structured input",
        body: "A request arrives with known fields: a form submission, an API call or a scheduled event. It is validated against a schema before anything else runs.",
        file: "api/orders/route.ts",
        code: [
          "// POST /api/orders",
          "const order = OrderSchema.parse(await req.json());",
        ],
      },
      {
        id: "trad-rules",
        uses: ["test"],
        label: "Business Rules",
        meta: "if / else · decision tables",
        kind: "code",
        title: "Rules written by engineers",
        body: "Every decision is spelled out in advance. Rules are fast, auditable and predictable, and they only cover the cases someone thought of.",
        file: "orders/routing.ts",
        code: [
          "export function routeOrder(order: Order) {",
          '  if (order.total > 500) return "manual_review";',
          '  if (order.country !== "US") return "intl_queue";',
          '  return "auto_approve";',
          "}",
        ],
      },
      {
        id: "trad-backend",
        uses: ["data", "obs"],
        label: "Backend Logic",
        meta: "Services · DB · queues",
        kind: "code",
        title: "Services and persistence",
        body: "Transactions, persistence and events. This is the layer that makes software reliable, and it stays just as important in an AI system.",
        file: "orders/service.ts",
        code: [
          "await db.transaction(async (tx) => {",
          "  await tx.orders.insert({ ...order, status });",
          '  await queue.publish("order.created", { id: order.id });',
          "});",
        ],
      },
      {
        id: "trad-output",
        uses: ["api", "test"],
        label: "Output",
        meta: "Deterministic response",
        kind: "code",
        title: "A predictable result",
        body: "The same input always produces the same output, which makes behaviour easy to test with exact assertions.",
        file: "api/orders/route.ts",
        code: ["return Response.json({ id: order.id, status }, { status: 201 });"],
      },
    ],
  },
  {
    id: "ai",
    name: "AI engineering",
    tagline: "Context-aware reasoning inside engineered guardrails.",
    nodes: [
      {
        id: "ai-input",
        uses: ["api", "sec"],
        label: "Input",
        meta: "Text · documents · images",
        kind: "code",
        title: "Unstructured input, structured boundary",
        body: "The input can be a free-text message, a document or an image, but it still enters through a typed API endpoint with authentication and validation.",
        file: "api/support/route.ts",
        code: [
          "// POST /api/support",
          "const { message, customerId } = TicketSchema.parse(await req.json());",
        ],
      },
      {
        id: "ai-context",
        uses: ["data", "sec"],
        label: "Context & Data",
        meta: "Retrieval · history · permissions",
        kind: "data",
        title: "Grounding in approved data",
        body: "Relevant documents and records are retrieved from approved sources and filtered by the caller's permissions, so the model answers from your data rather than from memory.",
        file: "support/context.ts",
        code: [
          "const docs = await vectorStore.search(message, {",
          "  topK: 5,",
          '  filter: { tenant: customerId, visibility: "public" },',
          "});",
          "const history = await crm.recentTickets(customerId, 3);",
        ],
      },
      {
        id: "ai-model",
        uses: ["api", "test"],
        label: "AI Model / Agent",
        meta: "Reasoning · schema output",
        kind: "model",
        title: "Reasoning with a typed contract",
        body: "The model interprets the request against the retrieved context. Its output is constrained to a schema, so the rest of the system receives data it can check, not free text it has to guess at. An agent may call tools several times before it answers.",
        file: "support/agent.ts",
        code: [
          "const result = await model.generate({",
          "  system: SUPPORT_POLICY,",
          "  input: { message, docs, history },",
          "  schema: z.object({",
          '    intent: z.enum(["refund", "shipping", "account", "other"]),',
          "    reply: z.string().max(1200),",
          '    action: z.enum(["none", "create_refund"]),',
          "    orderId: z.string().optional(),",
          "  }),",
          "});",
        ],
      },
      {
        id: "ai-tools",
        uses: ["test", "sec"],
        label: "Tools & Validation",
        meta: "Typed tools · guardrails",
        kind: "code",
        title: "Deterministic code makes the decision safe",
        body: "Actions run through ordinary, permissioned functions. Business rules still apply, the same threshold from the traditional system, and replies are checked against their sources before anything is sent.",
        file: "support/actions.ts",
        code: [
          'if (result.action === "create_refund") {',
          "  const order = await orders.get(result.orderId);",
          '  if (order.total > 500) return escalate(result, "manual_review");',
          "  await refunds.create({ orderId: order.id, idempotencyKey });",
          "}",
          "assertGrounded(result.reply, docs); // cites retrieved sources only",
        ],
      },
      {
        id: "ai-output",
        uses: ["obs", "cicd"],
        label: "Intelligent Output",
        meta: "Grounded · traced · evaluated",
        kind: "code",
        title: "An answer you can audit",
        body: "The response is grounded, structured and logged with a trace, so it can be evaluated, monitored and improved like any other production behaviour.",
        file: "api/support/route.ts",
        code: [
          "await traces.log({ message, docIds: docs.map((d) => d.id), result });",
          "return Response.json({ reply: result.reply, intent: result.intent });",
        ],
      },
    ],
  },
];

export const foundation: {
  label: string;
  title: string;
  note: string;
  items: { id: FoundationId; name: string; detail: string }[];
} = {
  label: "Shared foundation",
  title: "What carries over into every AI system",
  note: "The model is one component. Everything around it is software engineering.",
  items: [
    { id: "api", name: "APIs & contracts", detail: "Typed endpoints and schemas at every boundary" },
    { id: "data", name: "Data models", detail: "Owned, versioned, permissioned data" },
    { id: "test", name: "Testing", detail: "Unit and integration tests, plus evaluations" },
    { id: "sec", name: "Security", detail: "Auth, access control, secrets, audit" },
    { id: "cicd", name: "CI/CD", detail: "Reviewed changes, automated release gates" },
    { id: "obs", name: "Observability", detail: "Logs, metrics and traces in production" },
  ],
};

/** "What Is AI Development?" — verbatim from the AI page content doc (Section 4). */
export const whatIsAi = {
  title: "What Is AI Development?",
  body: "AI development is the process of designing, building, integrating and operating software that uses artificial intelligence to solve a defined business problem. Artificial intelligence development services can include data preparation, model selection, application engineering, evaluation, deployment and ongoing improvement.",
  columns: ["Approach", "What it is", "When you need it", "Typical timeline", "Typical output"] as const,
  rows: [
    {
      approach: "AI consulting",
      what: "Defines use cases, readiness, ROI and a practical roadmap.",
      when: "You need to decide where AI should be applied before building.",
      timeline: "1-4 weeks",
      output: "Roadmap, scorecard, architecture direction",
    },
    {
      approach: "AI development",
      what: "Builds an AI model, application, agent or intelligent system around a validated need.",
      when: "You have a problem and success metric ready for engineering.",
      timeline: "4-24+ weeks",
      output: "AI product, model or production system",
    },
    {
      approach: "AI integration",
      what: "Connects AI to existing applications, data, APIs and workflows. AI integration services make existing software more intelligent without complete replacement.",
      when: "You already have a working stack that needs AI capabilities.",
      timeline: "2-12+ weeks",
      output: "APIs, connectors, embedded AI workflows",
    },
    {
      approach: "AI automation",
      what: "Uses AI to interpret information, make defined decisions and trigger approved actions. AI automation development services are suited to repeatable workflows.",
      when: "You want to reduce manual work while preserving controls and human approval where needed.",
      timeline: "4-16+ weeks",
      output: "Automated workflow, agent or decision layer",
    },
  ],
};
