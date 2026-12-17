/**
 * Section 06 — AI development services.
 * `services` entries (name, description, tags) are verbatim from the content
 * doc, Section 3. Domain descriptions, capabilities, technologies and use
 * cases are DianApps copy written for this page.
 */

export type DocService = {
  /** Number in the content doc, kept for traceability. */
  n: number;
  name: string;
  description: string;
  tags: string[];
};

export type Visual = "matrix" | "prompt" | "agents" | "retrieval" | "vision" | "bus";

export type Domain = {
  id: string;
  index: string;
  name: string;
  summary: string;
  visual: Visual;
  capabilities: string[];
  technologies: string[];
  useCases: string[];
  cta: string;
  services: DocService[];
};

export const servicesCopy = {
  eyebrow: "AI development services",
  act: "Act 03 · Models & agents",
  title: "From AI Ideas to Intelligent\nProduction Systems.",
  // Sub text from the content doc, verbatim.
  lede: "Our AI software development services cover strategy, custom applications, generative AI, agents, RAG, machine learning, computer vision, NLP, integration and MLOps. Whether you need an AI app development company for a new product or an AI solutions provider for an existing enterprise stack, the scope starts with the outcome.",
  servicesLabel: "Services in this domain",
  detailsLabel: "Service details",
};

const s = (n: number, name: string, description: string, tags: string[]): DocService => ({ n, name, description, tags });

export const domains: Domain[] = [
  {
    id: "strategy",
    index: "01",
    name: "AI Strategy & Consulting",
    summary:
      "Decide where AI is worth building before anything is built: which use cases carry value, what data they need, and whether to buy, adapt or develop.",
    visual: "matrix",
    capabilities: [
      "Use-case discovery and scoring",
      "Data and readiness assessment",
      "Build-vs-buy and model selection",
      "Phased implementation roadmap",
    ],
    technologies: ["OpenAI", "Anthropic Claude", "Google Gemini", "Open-weight models"],
    useCases: [
      "Prioritising a backlog of AI ideas across departments",
      "Choosing between an off-the-shelf tool and a custom build",
    ],
    cta: "Plan your AI roadmap",
    services: [
      s(
        1,
        "AI Strategy & Consulting",
        "Our AI strategy consulting work identifies valuable use cases, data requirements, ROI assumptions and build-vs-buy choices. As an AI consulting company and AI consultancy, DianApps can help you turn scattered AI ideas into a prioritized implementation roadmap. Generative AI consulting services and AI integration consulting can be used when the challenge is model selection, workflow fit or connecting AI to an existing product.",
        ["Roadmap", "Use-case scoring", "ROI modelling"],
      ),
      s(
        2,
        "Custom AI Development",
        "Custom AI development builds models and applications around your business logic, proprietary data and workflow requirements. This custom AI software development approach is useful when off-the-shelf AI cannot meet your product, privacy or operational needs.",
        ["Custom models", "AI applications", "Business workflows"],
      ),
    ],
  },
  {
    id: "genai",
    index: "02",
    name: "Generative AI & LLM Engineering",
    summary:
      "LLM applications, copilots and conversational interfaces that answer from approved sources, follow your tone and policies, and are evaluated before they reach users.",
    visual: "prompt",
    capabilities: [
      "Prompt and context engineering",
      "LLM fine-tuning and evaluation",
      "Conversational and voice interfaces",
      "Structured output and tool calling",
    ],
    technologies: ["OpenAI", "Anthropic Claude", "Meta Llama", "Mistral", "Hugging Face", "LangChain"],
    useCases: [
      "Internal knowledge copilot for policies and procedures",
      "Customer support assistant with human handover",
      "Drafting and summarising long documents",
    ],
    cta: "Discuss your LLM product",
    services: [
      s(
        3,
        "Generative AI Development Services",
        "Generative AI development services cover LLM applications, copilots, content workflows and knowledge automation. As generative AI development companies increasingly move beyond demos, the focus should remain on grounded outputs, evaluation and useful integration.",
        ["LLM apps", "Copilots", "Knowledge automation"],
      ),
      s(
        14,
        "LLM Development Services",
        "Additional service coverage includes AI application development services, AI chatbot development services, predictive analytics development services, AI proof of concept development, AI MVP development services, AI model fine-tuning services and LLM application development services.",
        ["LLM fine-tuning", "Prompt engineering", "RAG architectures"],
      ),
      s(
        13,
        "AI Chatbot Development Services",
        "AI chatbot development services integrate conversational intelligence directly into customer and employee touchpoints. This includes natural language understanding, automated query resolution, context-aware dialogue, and seamless integration into custom web and mobile applications.",
        ["Conversational AI", "Automated support", "Multi-channel bots"],
      ),
      s(
        8,
        "NLP & Conversational AI",
        "NLP development services help teams understand and generate language across chatbots, document processing, sentiment analysis and conversational interfaces. Voice AI development services can extend those experiences into spoken interactions where appropriate.",
        ["NLP", "Chatbots", "Voice AI"],
      ),
    ],
  },
  {
    id: "agents",
    index: "03",
    name: "AI Agents & Automation",
    summary:
      "Agents and automated workflows that classify, extract, decide and act through approved tools, with permissions, audit trails and human approval where it matters.",
    visual: "agents",
    capabilities: [
      "Single- and multi-agent design",
      "Tool use with scoped permissions",
      "Human-in-the-loop approval steps",
      "Workflow orchestration and retries",
    ],
    technologies: ["LangGraph", "CrewAI", "AutoGen", "MCP", "Python", "Node.js"],
    useCases: [
      "Invoice and claims intake from email to system of record",
      "Operations agent that triages and routes tickets",
    ],
    cta: "Scope an agent workflow",
    services: [
      s(
        4,
        "AI Agent Development Services",
        "AI agent development services create software agents that can plan tasks, use approved tools and execute multi-step workflows within defined boundaries. Custom AI agent development services can be used when a workflow benefits from controlled autonomy.",
        ["Agents", "Multi-agent workflows", "Guardrails"],
      ),
      s(
        10,
        "AI Automation Development Services",
        "AI automation development services combine intelligent classification, extraction, decisioning and workflow execution. The goal is a reliable process that turns inputs into approved actions rather than simply adding another AI interface.",
        ["Workflow automation", "Decisioning", "Orchestration"],
      ),
    ],
  },
  {
    id: "rag",
    index: "04",
    name: "RAG & Intelligent Data Systems",
    summary:
      "Retrieval systems that ground answers in your own documents and records, and analytics models that turn historical data into forward-looking decisions.",
    visual: "retrieval",
    capabilities: [
      "Ingestion, chunking and embeddings",
      "Hybrid search with access filters",
      "Citations and source context",
      "Forecasting and risk models",
    ],
    technologies: ["LlamaIndex", "Pinecone", "Weaviate", "pgvector", "Qdrant", "Snowflake", "BigQuery", "Databricks"],
    useCases: [
      "Enterprise search across policies, contracts and wikis",
      "Demand forecasting and early risk signals",
    ],
    cta: "Ground AI in your data",
    services: [
      s(
        5,
        "RAG Development Services",
        "RAG development services connect language models with trusted enterprise information so answers can be grounded in relevant source material. Enterprise search and RAG can make private knowledge easier to retrieve while preserving access and governance controls.",
        ["Retrieval", "Grounding", "Source context"],
      ),
      s(
        16,
        "Predictive Analytics Development Services",
        "Predictive analytics development services transform historical business data into actionable forward-looking insights. This includes custom forecast modeling, real-time risk evaluation, pattern recognition engines, and automated decision frameworks embedded into enterprise operations.",
        ["Forecast modeling", "Pattern recognition", "Data-driven insights"],
      ),
    ],
  },
  {
    id: "ml",
    index: "05",
    name: "Machine Learning & Computer Vision",
    summary:
      "Models trained for a specific decision: predicting, recommending, classifying, or reading images and video into structured data your systems can use.",
    visual: "vision",
    capabilities: [
      "Classification, scoring and recommendations",
      "OCR and document capture",
      "Object detection and inspection",
      "Model training and validation",
    ],
    technologies: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face"],
    useCases: ["Visual quality inspection on a production line", "Product recommendations and lead scoring"],
    cta: "Talk to an ML engineer",
    services: [
      s(
        6,
        "AI/ML Development Services",
        "AI ML development services apply machine learning to forecasting, recommendations, classification, scoring and other predictive workflows. The model is selected around the decision it needs to improve, not around a fashionable algorithm.",
        ["Forecasting", "Recommendations", "Predictive models"],
      ),
      s(
        7,
        "Computer Vision Development",
        "Computer vision development services turn images and video into useful business signals through OCR, detection, classification and inspection workflows. These systems can support operational decisions where visual information needs to become structured data.",
        ["OCR", "Detection", "Video analytics"],
      ),
    ],
  },
  {
    id: "integration",
    index: "06",
    name: "AI Integration & MLOps",
    summary:
      "AI built into the software you already run, and the operations that keep it reliable after launch: deployment, versioning, monitoring, retraining and cost control.",
    visual: "bus",
    capabilities: [
      "API and event-driven integration",
      "CRM, ERP and data-platform connectors",
      "CI/CD, model registry and versioning",
      "Monitoring, drift and cost tracking",
    ],
    technologies: ["FastAPI", "Node.js", "Next.js", "React Native", "Flutter", "Kubernetes", "Docker", "MLflow", "Weights & Biases"],
    useCases: [
      "Adding AI search and recommendations to an existing app",
      "Connecting model outputs to CRM and ERP workflows",
      "Taking a working prototype to a monitored production service",
    ],
    cta: "Integrate AI into your stack",
    services: [
      s(
        9,
        "AI Integration Services",
        "AI integration services connect models and AI workflows to your CRM, ERP, APIs, applications and data systems. AI integration services for existing software can add intelligent capabilities while preserving the systems your team already relies on.",
        ["API integration", "CRM/ERP", "Data connectivity"],
      ),
      s(
        11,
        "MLOps & AI Infrastructure",
        "MLOps consulting services and AI infrastructure work support deployment, monitoring, versioning, retraining and cost control. These practices help your team understand model behaviour after launch and maintain a production AI system over time.",
        ["Monitoring", "Deployment", "Retraining"],
      ),
      s(
        12,
        "AI-Enabled Custom Software Development",
        "AI-enabled custom software development puts intelligence into the core product experience. This can include AI search, recommendations, automation, decision support and other capabilities built directly into custom applications.",
        ["AI-native products", "Intelligent UX", "Custom platforms"],
      ),
      s(
        15,
        "AI Application Development Services",
        "AI application development services put intelligence at the core of the digital product experience. This includes custom machine learning models, automated workflows, intelligent decision support, and adaptive user interfaces integrated directly into custom software platforms.",
        ["Smart software", "Intelligent UX", "Custom platforms"],
      ),
    ],
  },
];
