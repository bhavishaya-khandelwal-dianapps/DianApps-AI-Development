// Homepage copy. Source of truth: "DianApps Homepage.docx".
// Wording is kept as supplied; see docs/CONTENT_FLAGS.md for items awaiting review.

export const hero = {
  eyebrow: "AI-First Digital Product Engineering Partner",
  title: "AI-Native Apps And Platforms for Next-Gen Agentic Ecosystems",
  sub: "We help enterprises through AI-powered solutions in partnership with OpenAI and Anthropic, backed by security, scalability, transparency and years of experience.",
  cta: { label: "Talk to Our AI Engineers", href: "#contact" },
  trustLabel: "Trusted By 450+ Global Clients",
  clients: [
    { name: "Freshworks", src: "/assets/clients/freshworks.png", w: 240, h: 48, oh: 26 },
    { name: "CaratLane (Tata)", src: "/assets/clients/caratlane.png", w: 206, h: 60, oh: 30 },
    { name: "Khatabook", src: "/assets/clients/khatabook.png", w: 800, h: 209, oh: 24 },
    { name: "Housing.com", src: "/assets/clients/housing.png", w: 192, h: 48, oh: 22 },
    { name: "Minimalist", src: "/assets/clients/minimalist.png", w: 185, h: 40, oh: 24 },
    { name: "Orby AI", src: "/assets/clients/orby.png", w: 112, h: 48, oh: 24 },
    { name: "Sinch", src: "/assets/clients/sinch.png", w: 78, h: 48, oh: 24 },
    { name: "Uber Eats", src: "/assets/clients/ubereats.png", w: 800, h: 130, oh: 21 },
  ],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  linkLabel: string;
  color: string;
};

// Hero scroll chapters, one per laptop screen (code, dashboard, APIs,
// agents). Each title splits around the laptop: `left` | `right`.
export const heroChapters = [
  { left: "Software", right: "Development", text: "Code, reviews and tests in one continuous flow." },
  { left: "Product", right: "Engineering", text: "Web and mobile products your teams run on every day." },
  { left: "Backend", right: "Architecture", text: "APIs, services and data built to scale." },
  { left: "AI", right: "Engineering", text: "Agents that carry real workflows end to end." },
];

// The six capabilities on the hero laptop's final ecosystem screen. Status
// lines are illustrative demo UI (see docs/CONTENT_FLAGS.md).
export const heroEcosystem = [
  { id: "web", label: "Web Apps", status: "app.yourproduct.com" },
  { id: "mobile", label: "Mobile Apps", status: "iOS · Android" },
  { id: "data", label: "Data & Analytics", status: "Live dashboards" },
  { id: "ai", label: "AI Agents", status: "3 agents running" },
  { id: "api", label: "APIs & Services", status: "p95 · 84 ms" },
  { id: "cloud", label: "Cloud", status: "3 regions healthy" },
] as const;

export type HeroEcosystemId = (typeof heroEcosystem)[number]["id"];

export const servicesIntro = {
  title: "Technology That Turns Ambition Into Advantage",
  sub: "From smart apps and products to cloud infrastructure, we bring our expertise to the table and move complicated initiatives forward.",
};

export const services: Service[] = [
  {
    slug: "ai-services",
    name: "AI Services",
    short: "AI",
    description:
      "AI-powered apps and products, smart automation and enterprise grade AI built for high demands that turn complicated processes into smarter decisions and faster workflows.",
    linkLabel: "View AI Services",
    color: "#A194FF",
  },
  {
    slug: "mobile-application-services",
    name: "Mobile Application Services",
    short: "Mobile",
    description:
      "Mobile experiences designed around how people interact, work and make daily decisions delivering seamless journeys with performance, functionality and scalability.",
    linkLabel: "View Mobile Application Services",
    color: "#6F8DFF",
  },
  {
    slug: "website-development",
    name: "Website Development",
    short: "Web",
    description:
      "High-performance digital experiences that bring your brand, products and services to life by creating faster, smarter websites that engage users and support your business.",
    linkLabel: "View Website Development Services",
    color: "#4DB5FF",
  },
  {
    slug: "salesforce-services",
    name: "Salesforce Services",
    short: "Salesforce",
    description:
      "Connected Salesforce ecosystems that bring customer data, workflows and teams together so you can automate operations, strengthen customer relationships and make better decisions.",
    linkLabel: "View Salesforce Services",
    color: "#38D3C3",
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    short: "Cloud",
    description:
      "Cloud infrastructure built for resilient operations, flexible workloads and changing business demands. Modernize your systems, simplify deployment and scale.",
    linkLabel: "View Cloud Solutions",
    color: "#A8E2FF",
  },
  {
    slug: "aws-services",
    name: "AWS Services",
    short: "AWS",
    description:
      "AWS-powered environments designed for demanding workloads and growing business needs, optimize cloud performance, strengthen reliability and scale infrastructure.",
    // Source reads "View AWS Services Services" — duplicate word removed (flagged).
    linkLabel: "View AWS Services",
    color: "#C9D1FF",
  },
  {
    slug: "staff-augmentation",
    name: "Staff Augmentation",
    short: "Staff Aug",
    description:
      "Specialized technology talent that integrates directly into your existing teams to fill critical skill gaps, accelerate delivery and keep important projects moving forward.",
    linkLabel: "View Staff Augmentation Services",
    color: "#7FE0A3",
  },
  {
    slug: "custom-services",
    name: "Custom Services",
    short: "Custom",
    description:
      "Custom-built technology for challenges that ready-made solutions cannot address. Bring your unique requirements to life with customized systems, integrations and workflows.",
    linkLabel: "View Custom Services",
    color: "#E8E1D2",
  },
];

export const servicesCta = {
  title: "Have a Product to Build, Modernize or Make Intelligent?",
  text: "Tell us what you are trying to build, where the technology stands today and what needs to be done next. We will help map the right engineering path.",
  button: "Talk to Our Experts",
};

export type Industry = {
  slug: string;
  name: string;
  heading: string;
  description: string;
  cta: string;
  image: string;
  /** A DianApps project in this industry (from dianapps.com/portfolio). */
  caseStudy: IndustryCase;
};

export type IndustryCase = {
  name: string;
  summary: string;
  href: string;
  image: string;
  logo: string;
  stats: { value: string; label: string }[];
};

export const industriesIntro = {
  title: "Industry-Specific Intelligence, Built for You",
  sub: "Every industry has unique challenges, we build technology around its regulations, workflows and customer expectations, backed by 450+ projects across industries.",
};

const ind = (
  slug: string,
  name: string,
  heading: string,
  description: string,
  cta: string,
): Omit<Industry, "caseStudy"> => ({
  slug,
  name,
  heading,
  description,
  cta,
  image: `/assets/industries/${slug}.jpg`,
});

const industryBase = [
  ind("healthcare", "Healthcare", "Health and Wellness",
    "Build digital health experiences that make it easier for patients to access care, manage their health and stay connected with providers. We account for privacy, data security and requirements such as HIPAA where applicable.",
    "Explore Healthcare"),
  ind("iot-physical-ai", "IoT & Physical AI", "IoT & Physical AI",
    "Connect devices, sensors and intelligent systems to bring real-time visibility to physical operations. From equipment monitoring to automated decision-making, we help businesses put connected data to practical use.",
    "Explore IoT & Physical AI"),
  ind("financial-services", "Financial Services", "Financial Services",
    "Develop digital solutions for banking, payments, insurance and fintech that make financial services easier to access and manage. Security, fraud prevention and relevant standards such as GLBA and PCI DSS are considered from the start.",
    "Explore Financial Services"),
  ind("retail-consumer", "Retail & Consumer", "Retail & Consumer",
    "Give customers a more consistent experience across online stores, physical locations and service channels. We help retailers make product discovery easier, personalize interactions and understand what keeps customers coming back.",
    "Explore Retail & Consumer"),
  ind("e-commerce", "E-Commerce", "E-Commerce",
    "Make online shopping simpler, from finding the right product to completing a purchase. We build e-commerce experiences that connect product catalogs, payments, order management and customer support without adding friction to the buying journey.",
    "Explore E-Commerce"),
  ind("travel-hospitality", "Travel & Hospitality", "Travel & Hospitality",
    "Make it easier for travelers to plan trips, manage bookings and get the information they need along the way. From reservation platforms to guest-facing apps, we connect the different parts of the travel and hospitality experience.",
    "Explore Travel & Hospitality"),
  ind("real-estate-proptech", "Real Estate & PropTech", "Real Estate & PropTech",
    "Help buyers, renters, agents and property managers get more done through connected digital platforms. From property listings and virtual tours to transactions and maintenance, we simplify the tasks involved in managing real estate.",
    "Explore Real Estate & PropTech"),
  ind("food-delivery", "Food & Delivery", "Food & Delivery",
    "Connect customers, restaurants, delivery partners and operations through a smoother ordering experience. We help businesses manage menus, payments, order tracking and delivery logistics while keeping customers informed at every step.",
    "Explore Food & Delivery"),
  ind("education", "Education", "Education",
    "Make learning easier to access and manage with digital platforms built for students, educators and institutions. From online classrooms and course management to assessments and learning resources, we bring essential learning tools into one connected experience.",
    "Explore Education"),
  ind("sports-fitness", "Sports & Fitness", "Sports & Fitness",
    "Bring athletes, fans, coaches and fitness communities closer through digital experiences built around their needs. From training and performance tracking to fan engagement and membership management, we help sports and fitness businesses keep people involved.",
    "Explore Sports & Fitness"),
  ind("automotive-ev", "Automotive & EV", "Automotive & EV",
    "Connect drivers, vehicles, charging networks and service providers through digital mobility solutions. We help businesses improve vehicle connectivity, simplify EV charging and make ownership and maintenance easier to manage.",
    "Explore Automotive & EV"),
  ind("media-ott", "Media & OTT", "Media & OTT",
    "Give audiences an easier way to discover, stream and enjoy content across devices. We develop media platforms with smooth playback, personalized recommendations, content management and subscription features that encourage viewers to return.",
    "Explore Media & OTT"),
  ind("enterprise-saas", "Enterprise & SaaS", "Enterprise & SaaS",
    "Build software that helps teams manage daily work, connect business systems and make better use of their data. From SaaS products to internal enterprise platforms, we focus on usability, integrations, access control and the ability to scale.",
    "Explore Enterprise & SaaS"),
  ind("manufacturing-construction", "Manufacturing & Construction", "Manufacturing & Construction",
    "Help teams connect production, equipment, field operations and supply chains through practical digital tools. We develop solutions that improve operational visibility, reduce manual work and help teams make decisions using more reliable, timely information.",
    "Explore Manufacturing & Construction"),
];

// One portfolio project per industry, from dianapps.com/portfolio (images
// and logos copied to /assets/cases). See docs/CONTENT_FLAGS.md.
const industryCases: Record<string, IndustryCase> = {
  "healthcare": {
    name: "PharmAssess",
    summary: "The Pharmacy App assists pharmacists in treating patients with common ailments, automating the assessment and offering personalized treatment.",
    href: "https://dianapps.com/pharmassess",
    image: "/assets/cases/pharmassess.webp",
    logo: "/assets/cases/pharmassess-logo.svg",
    stats: [{ value: "60%", label: "Growth in marketplace" }, { value: "Canada", label: "Based" }],
  },
  "iot-physical-ai": {
    name: "Firefly Reliability",
    summary: "Firefly Reliability enhances equipment performance through advanced filtration, oil analysis and proactive maintenance.",
    href: "https://dianapps.com/firefly",
    image: "/assets/cases/firefly.webp",
    logo: "/assets/cases/firefly-logo.png",
    stats: [{ value: "20%", label: "Reduced service cost" }, { value: "$5M+", label: "Annual revenue" }],
  },
  "financial-services": {
    name: "Khatabook",
    summary: "Digital financial management platform that helps millions of businesses manage ledgers, payments, staff and day-to-day financial operations.",
    href: "https://dianapps.com/khatabook",
    image: "/assets/cases/khatabook.webp",
    logo: "/assets/cases/khatabook-logo.png",
    stats: [{ value: "50M+", label: "Users" }, { value: "81Cr+", label: "Revenue generated" }],
  },
  "retail-consumer": {
    name: "CaratLane",
    summary: "CaratLane offers 5,000+ timeless jewelry designs, making elegance accessible and affordable for every occasion.",
    href: "https://dianapps.com/caratlane",
    image: "/assets/cases/caratlane.webp",
    logo: "/assets/cases/caratlane-logo.png",
    stats: [{ value: "883Cr+", label: "Revenue" }, { value: "8M+", label: "Users" }],
  },
  "e-commerce": {
    name: "Tira",
    summary: "Mobile-first beauty shopping platform offering makeup, skincare, haircare, fragrance and wellness products through a seamless app-led experience.",
    href: "https://dianapps.com/tira",
    image: "/assets/cases/tira.webp",
    logo: "/assets/cases/tira-logo.webp",
    stats: [{ value: "38%", label: "Higher conversion rate" }, { value: "42%", label: "More repeat purchases" }],
  },
  "travel-hospitality": {
    name: "Love Ya Catering",
    summary: "A B2B marketplace connecting corporate buyers with Indigenous catering partners through seamless ordering, POS integration and transparent payments.",
    href: "https://dianapps.com/loveya",
    image: "/assets/cases/loveya.webp",
    logo: "/assets/cases/loveya-logo.webp",
    stats: [{ value: "Australia", label: "Location" }],
  },
  "real-estate-proptech": {
    name: "Housing.com",
    summary: "A leading Indian proptech platform that helps users discover, evaluate and purchase residential properties across Tier 1 and Tier 2 cities.",
    href: "https://dianapps.com/housing",
    image: "/assets/cases/housing.webp",
    logo: "/assets/cases/housing-logo.webp",
    stats: [{ value: "20M+", label: "Monthly visitors" }, { value: "46%", label: "Revenue growth" }],
  },
  "food-delivery": {
    name: "Uber Eats",
    summary: "Global food delivery platform that connects users with local restaurants to order meals through a mobile app or website.",
    href: "https://dianapps.com/ubereats",
    image: "/assets/cases/ubereats.webp",
    logo: "/assets/cases/ubereats-logo.png",
    stats: [{ value: "45%", label: "Reduced service cost" }, { value: "35%", label: "Boosted retention" }],
  },
  "education": {
    name: "Airblack",
    summary: "A leading online learning platform in India, empowering individuals to build beauty and makeup businesses through live workshops.",
    href: "https://dianapps.com/airblack",
    image: "/assets/cases/airblack.webp",
    logo: "/assets/cases/airblack-logo.svg",
    stats: [{ value: "50K+", label: "App downloads" }, { value: "825K+", label: "Growth in revenue" }],
  },
  "sports-fitness": {
    name: "Thousand Greens",
    summary: "A platform that connects private golf club members from across the world.",
    href: "https://dianapps.com/thousandgreens",
    image: "/assets/cases/thousandgreens.webp",
    logo: "/assets/cases/thousandgreens-logo.png",
    stats: [{ value: "3600+", label: "Global clubs" }, { value: "12K+", label: "Community members" }],
  },
  "automotive-ev": {
    name: "Ares",
    summary: "A driver-centric logistics app with logbooks, checklists and fault reporting for fleet efficiency.",
    href: "https://dianapps.com/ares",
    image: "/assets/cases/ares.webp",
    logo: "/assets/cases/ares-logo.webp",
    stats: [{ value: "$5.8M+", label: "Growth in revenue" }, { value: "1K+", label: "App downloads" }],
  },
  "media-ott": {
    name: "Jumbo",
    summary: "The world's first no-loss gaming app, where users can win prizes and safely reuse deposits for shopping.",
    href: "https://dianapps.com/jumbo",
    image: "/assets/cases/jumbo.webp",
    logo: "/assets/cases/jumbo-logo.svg",
    stats: [{ value: "1M+", label: "Active users" }, { value: "10L+", label: "App downloads" }],
  },
  "enterprise-saas": {
    name: "Freshworks",
    summary: "Freshworks' AI-powered Freshdesk syncs support tickets with Salesforce for seamless IT services and faster resolutions.",
    href: "https://dianapps.com/freshworks",
    image: "/assets/cases/freshworks.webp",
    logo: "/assets/cases/freshworks-logo.png",
    stats: [{ value: "10B+", label: "Product adoption" }, { value: "$561.7M+", label: "Revenue growth" }],
  },
  "manufacturing-construction": {
    name: "Crowdteria",
    summary: "Crowdteria streamlines the RFX process, helping vendors reach evaluators and prospects make informed decisions.",
    href: "https://dianapps.com/crowdteria",
    image: "/assets/cases/crowdteria.webp",
    logo: "/assets/cases/crowdteria-logo.svg",
    stats: [{ value: "10K+", label: "Users" }, { value: "75+", label: "Reviews" }],
  },
};

export const industries: Industry[] = industryBase.map((i) => ({ ...i, caseStudy: industryCases[i.slug] }));

export type CaseStudy = {
  slug: string;
  name: string;
  subtitle: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  meta?: string;
  /** `bg` fills the shared frame around the image (matches its edges); `r` rounds its own corners */
  image: { src: string; w: number; h: number; alt: string; bg?: string; r?: string };
  accent: string;
};

export const workIntro = {
  title: "Intelligent Products We Have Built. Results That Followed.",
  sub: "Here is what we shipped, who we shipped it for and what it did for their business.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "orby",
    name: "Orby",
    subtitle: "AI-Powered Enterprise Automation",
    challenge:
      "Scalability issues, complex AI automation, LAM integration and limited AI agent training capabilities made it difficult to streamline enterprise workflows.",
    solution:
      "Built a scalable GoLang and React.js platform, integrated LAM into enterprise workflows and introduced a cleaner interface for AI agent training and workflow automation.",
    // Source lists "$100M Current Valuation" twice — shown once (flagged).
    results: [
      { value: "$3.1M", label: "per year in Revenue" },
      { value: "$100M", label: "Current Valuation" },
    ],
    image: { src: "/assets/work/orby-shot.jpg", w: 1400, h: 637, bg: "#000000", alt: "Orby website hero: “What will you do with your time back?”" },
    accent: "#F06F15",
  },
  {
    slug: "glagia",
    name: "Glagia",
    subtitle: "AI-Powered Career Discovery & Matching",
    challenge:
      "Resume-driven platforms limited self-expression, while keyword-based matching and static onboarding made career discovery less personalized and engaging.",
    solution:
      "Built an AI-integrated platform with personality analysis, guided onboarding, intelligent profiles and resonance-based matching around users' values and traits.",
    results: [
      { value: "50K+", label: "Users Onboarded" },
      { value: "80%+", label: "Profile Completion Rate" },
      { value: "3X", label: "Higher Match Relevance" },
    ],
    image: { src: "/assets/work/glagia.jpg", w: 1200, h: 693, bg: "linear-gradient(90deg, #fef5f6, #dfedf6)", alt: "Glagia brand visual with profile prompts such as “Showcase all your sides.”" },
    accent: "#E0457B",
  },
  {
    slug: "hirenetix",
    name: "Hirenetix",
    subtitle: "AI-Powered Recruitment Automation",
    challenge:
      "Manual resume reviews, inconsistent candidate scoring, interview coordination and follow-ups increased recruiter workload and extended hiring timelines.",
    solution:
      "Built an AI-powered recruitment platform using Next.js, Node.js, Python and Gemini APIs to automate screening, scoring, shortlisting, scheduling and follow-ups.",
    results: [
      { value: "5,000+", label: "Monthly Active Recruiters" },
      { value: "40%", label: "Reduction in Time-to-Hire" },
    ],
    // Supplied as a third "result"; presented as client location instead (flagged).
    meta: "Miami, Florida, US",
    image: { src: "/assets/work/hirenetix.jpg", w: 1200, h: 1200, bg: "linear-gradient(90deg, #ffffff, #e5e7ff)", r: "4%", alt: "HireNetix AI product visual showing a customizable career page and hiring workflow panel" },
    accent: "#4F5BFF",
  },
];

export const workCta = {
  title: "See What We Can Build Together",
  text: "See the products, platforms and digital systems we have built across industries and technology stacks.",
  button: "View Our Work",
};

export type Partner = {
  id: string;
  tab: string;
  name: string;
  logo: string;
  title: string;
  sub: string;
  offerings: { title: string; text: string }[];
};

export const partnersIntro = { title: "Our AI Partnerships" };

export const partners: Partner[] = [
  {
    id: "claude",
    tab: "Partnership With Claude",
    name: "Claude",
    logo: "/assets/partners/claude.svg",
    title: "Build Smarter, Faster Applications With Claude-Native Infrastructure",
    sub: "Power your product ecosystem with Claude’s 200k+ context window, advanced reasoning and enterprise-grade privacy controls.",
    offerings: [
      { title: "Claude-Native Web & Mobile Apps", text: "Build web and mobile apps with Claude APIs, Sonnet intelligence and structured outputs." },
      { title: "Intelligent App Modernization & Context Engines", text: "Modernize legacy apps with RAG, Claude Copilots and large (200k+) context search." },
      { title: "Multi-Agent System Architecture", text: "Build Claude-powered agents with tool use, API execution and multi-agent workflows." },
      { title: "Claude-Accelerated Engineering & Sprints", text: "Ship production-ready apps faster with Claude Code and rapid development sprints." },
      { title: "LLM Migration, Prompt Ops & Cost Tuning", text: "Migrate to Claude while optimizing tokens, latency, prompts and evaluation." },
      { title: "Secure Enterprise Claude Pipelines", text: "Build secure Claude backends with compliance (SOC2, etc), privacy controls and zero-data-retention options." },
    ],
  },
  {
    id: "aws",
    tab: "Partnership With AWS",
    name: "AWS",
    logo: "/assets/partners/aws.svg",
    title: "Build and Scale on Cloud Infrastructure Designed for Growth",
    sub: "Use AWS cloud services to run applications, manage data and support growing workloads with infrastructure designed around your performance, security and operational needs.",
    offerings: [
      { title: "Cloud-Native Application Development", text: "Build and deploy applications using AWS services, managed infrastructure and architectures suited to your workloads." },
      { title: "Cloud Migration & Modernization", text: "Move existing systems to AWS, modernize legacy applications and reduce the burden of maintaining outdated infrastructure." },
      { title: "AI & Machine Learning on AWS", text: "Develop AI-powered applications using AWS AI services, foundation models and machine learning infrastructure." },
      { title: "Data Engineering & Analytics", text: "Bring data pipelines, storage and analytics together to make business information easier to process and use." },
      { title: "Cloud Security & Governance", text: "Manage identities, permissions, infrastructure policies and security monitoring across your AWS environment." },
      { title: "DevOps & Cost Optimization", text: "Automate deployments, improve infrastructure visibility and identify opportunities to control cloud spending." },
    ],
  },
  {
    id: "openai",
    tab: "Partnership With OpenAI",
    name: "OpenAI",
    logo: "/assets/partners/openai.svg",
    title: "Put Advanced AI Models to Work Across Your Business",
    sub: "Integrate OpenAI models into products, workflows and enterprise platforms to create more useful AI experiences, automate complex tasks and make business information easier to act on.",
    offerings: [
      { title: "Generative AI Applications", text: "Develop AI-powered products that generate, interpret and work with text and other supported forms of content." },
      { title: "AI Agents & Automation", text: "Connect models with tools and business systems to handle multi-step workflows and task execution." },
      { title: "Enterprise Knowledge Assistants", text: "Help employees find answers across company documents and approved data sources using retrieval-based AI solutions." },
      { title: "Conversational AI Experiences", text: "Create assistants that understand user requests, maintain context and support more natural digital interactions." },
      { title: "AI Integration & APIs", text: "Connect OpenAI models to existing applications, internal tools and customer-facing platforms through APIs." },
      { title: "AI Evaluation & Optimization", text: "Evaluate model outputs, refine prompts and monitor performance to improve reliability and manage usage costs." },
    ],
  },
  {
    id: "salesforce",
    tab: "Partnership With Salesforce",
    name: "Salesforce",
    logo: "/assets/partners/salesforce.svg",
    title: "Make Salesforce Work Better for Your Business",
    sub: "Bring customer data, sales processes, service operations and business applications together with Salesforce solutions shaped around how your teams actually work.",
    offerings: [
      { title: "Salesforce Implementation", text: "Configure Salesforce around your sales processes, customer relationships, reporting needs and business workflows." },
      { title: "Salesforce Customization & Development", text: "Extend Salesforce with custom features, applications, components and workflows that match your requirements." },
      { title: "Salesforce Integration", text: "Connect Salesforce with ERPs, marketing platforms, payment systems and other tools your teams depend on." },
      { title: "Salesforce Data & Analytics", text: "Improve data quality, reporting and visibility into sales performance, customer activity and business operations." },
      { title: "Salesforce Automation & AI", text: "Simplify routine CRM tasks and explore AI-assisted workflows using suitable Salesforce capabilities and integrations." },
      { title: "Salesforce Support & Optimization", text: "Improve an existing Salesforce setup, resolve recurring issues and adapt the platform as your business changes." },
    ],
  },
];

export const processIntro = {
  title: "Built With Purpose. Delivered With Precision.",
  sub: "Every engagement follows a structured process but never a rigid one. We adapt to your pace, your team and your constraints. Here is how a typical project moves forward with us.",
};

export const processSteps = [
  { n: "01", title: "Initialization & Strategy", text: "We start by understanding your business, users and technical landscape, no assumptions. We define scope, priorities and success criteria before a single line of code is written." },
  { n: "02", title: "Architecture & Planning", text: "Our architects design the system, select the stack and plan the infrastructure. You see the blueprint before we build with every decision documented and justified." },
  { n: "03", title: "Design & Prototyping", text: "UI/UX designers create wireframes, prototypes and user flows. We test with real users, iterate on feedback and finalize the experience before development begins." },
  { n: "04", title: "Agile Development", text: "Engineering sprints with two-week cycles, daily standups and weekly demos. You see progress in real-time and course-correct early not after the budget is spent." },
  { n: "05", title: "QA & Deployment", text: "Automated testing, manual QA, performance benchmarks and security audits. We deploy to staging first, validate everything, then push to production with a rollback plan." },
  { n: "06", title: "Support & Growth", text: "Post-launch is where the real work starts, we monitor, optimize, iterate and scale. Ongoing maintenance, feature development and performance improvements, for as long as you need." },
];

export const enterpriseAi = {
  title: "Enterprise AI Built Around Intelligent Systems",
  sub: "Our partnership with Anthropic and OpenAI helps us deliver enterprise AI systems that connect LLMs, agentic workflows, multimodal models and enterprise data, turning AI capabilities into production-ready business systems.",
  // Ordered top → bottom of the architecture stack.
  layers: [
    { title: "Agentic AI", items: ["Autonomous Workflows", "Multi-Agent Orchestration", "AI Copilots"] },
    { title: "Multimodal AI", items: ["Vision & Voice Intelligence", "Document Understanding", "Cross-Modal Experiences"] },
    { title: "AI Data Infrastructure", items: ["RAG & Vector Search", "Data Pipelines & Integration", "Model-Ready Data"] },
  ],
  strip: [
    { name: "Anthropic", src: "/assets/partners/anthropic.svg", w: 24, h: 24, alt: "", label: "Anthropic" },
    { name: "OpenAI", src: "/assets/partners/openai.svg", w: 24, h: 24, alt: "", label: "OpenAI" },
    { name: "AWS", src: "/assets/partners/aws.svg", w: 128, h: 128 },
    { name: "Razorpay Partner", src: "/assets/partners/razorpay.png", w: 177, h: 84, badge: true },
    { name: "Salesforce Consulting Partner", src: "/assets/partners/salesforce.svg", w: 128, h: 128, alt: "Salesforce", label: "Consulting Partner" },
    { name: "CleverTap Partner", src: "/assets/partners/clevertap.png", w: 211, h: 84, badge: true },
  ],
};

export const awards = {
  title: "Recognized Expertise. Proven Delivery.",
  sub: "Recognition across web development, mobile applications, software engineering and Salesforce consulting.",
  list: [
    "Top Web Development Company",
    "Clutch Premier Verified",
    "Top Software Development Company",
    "Top Mobile App Development Company",
    "Best Android App Development Company",
    "Top iOS App Development Company",
    "Top 50 Tech Company",
    "Top Salesforce Consultant",
    "Top Web Development Company in US",
    "Top App Development Company in USA",
    "Clutch Global",
    "Clutch Champion",
    "Mobile App Development Services Award",
    "CRM Consulting Company Globally",
  ],
  // Badge artwork supplied by the design team. Alt text describes exactly what each badge shows.
  badges: [
    { src: "/assets/awards/gf-clutch.png", w: 600, h: 514, alt: "Clutch Premier Verified badge" },
    { src: "/assets/awards/gf-goodfirms.png", w: 328, h: 281, alt: "GoodFirms Top Mobile App Development Company badge" },
    { src: "/assets/awards/gf-crm.png", w: 220, h: 274, alt: "The Manifest CRM Consulting Company Global 2024 badge" },
    { src: "/assets/awards/gf-techimply.png", w: 354, h: 381, alt: "Techimply Top Mobile App Development Company badge" },
    { src: "/assets/awards/gf-top10.png", w: 444, h: 408, alt: "Find Best Web Dev Top 10 Best Mobile App Development badge" },
    { src: "/assets/awards/aw1.png", w: 222, h: 219, alt: "Salesforce Consulting Partner badge" },
  ],
};

export const metrics = {
  title: "The Track Record Behind the Work",
  items: [
    { value: 450, suffix: "+", label: "Smart Products shipped." },
    { value: 150, suffix: "+", label: "Experienced Engineers." },
    { value: 25, suffix: "+", label: "Countries served." },
    { value: 9, suffix: "+ Years", label: "Of Building." },
  ],
};

export const security = {
  title: "Security, Privacy & Trust by Design",
  sub: "We build security into architecture, development and deployment, with AI-specific attention to model access, data handling, permissions, evaluation, monitoring and human oversight.",
  // Outer → inner ring of the trust diagram.
  pillars: ["NDA & Confidentiality", "IP Ownership", "Access Controls", "Secure Development", "Cloud Security", "AI Governance"],
  cta: {
    title: "Let’s Build the Next Version of Your Product",
    text: "Whether you need an AI capability, a new product, a stronger engineering team or a modernization plan, start with a conversation.",
    button: "Start a Conversation",
  },
};

export const testimonials = [
  { name: "Mike Lee", role: "Founder, Committees", photo: null, quote: "DianApps for Committees is more like a partner than a development team that you just kind of use to build your MVP app. The team was cooperative and trustworthy and did what they promised to implement on the Committees. They have been very impressive in their work." },
  { name: "Rachael Thien", role: "Founder, Curu", photo: "/assets/people/t-rachael.jpg", quote: "I wasn’t satisfied with the support I received from my previous collaborators and so, I hired DianApps to design my app “Curu” from scratch. They helped me with quality, efficiency, attention to detail and responsive app development while giving complete support to my app post its launch effortlessly." },
  { name: "René Stavnes", role: "Founder, VlogTalk", photo: "/assets/people/t-rene.jpg", quote: "I found DianApps by Googling the best React Native apps in India and after the onboarding process with successful meetings, the team began with the app delivery and helped me launch VlogTalk within the promised time frame." },
  { name: "Shivek Agarwal", role: "CEO, AgProp", photo: null, quote: "We have been working with DianApps for more than a year now to handle our entire technology development and the team has amazingly delivered the work so far. I highly recommend DianApps as they are very genuine and easy to work with people I’ve ever met." },
  { name: "Manish Goel", role: "Founder, Thousand Greens", photo: "/assets/people/t-manish.jpg", quote: "Thanks to DianApps proven expertise, Thousand Greens is now functioning smoothly, including its core features. The team works thoroughly, ensuring each output is reviewed, tested and delivered with utmost quality." },
];

export const why = {
  title: "Why DianApps",
  sub: "We understand what needs to be built, making the right technical decisions early and creating something that keeps working when users, data, teams and business requirements change.",
  items: [
    { title: "AI That Starts With the Problem", text: "We do not add AI because a project needs an AI label. We identify where intelligence can improve a product, automate a workflow, support a decision or create a better customer experience, then build around that use case." },
    { title: "Product Thinking, Not Just Development", text: "We look at users, workflows, business rules and technical constraints together, helping products make sense outside the development environment too." },
    { title: "Built for Production", text: "Architecture, security, testing, data and infrastructure matter as much as the feature itself. We design for real users and real workloads not a polished demo." },
    { title: "One Partner Across the Stack", text: "AI, mobile, web, cloud, data, Salesforce and custom software can work together under one engineering partner when the product needs them to." },
    { title: "Clear Delivery From Day One", text: "Discovery, architecture, design, development and deployment follow a visible structure so you know what is being built and why." },
    { title: "Support After Launch", text: "Launch is one milestone not the finish line. We continue with maintenance, optimization, modernization, new features and engineering support." },
  ],
};

export const faqs = {
  title: "A Few Things Worth Knowing",
  columns: [
    [
      { q: "What kind of companies do you work with?", a: "Startups building their first product, mid-market companies scaling platforms and enterprises modernizing systems. We have worked with early-stage founders and brands like CaratLane, Freshworks and Housing.com." },
      { q: "Do you only do mobile apps?", a: "No, mobile is where we started but today we deliver across AI/ML, custom software, web applications, Salesforce, cloud infrastructure, data engineering and digital marketing. Most clients engage us for more than one service." },
      { q: "How does the pricing work?", a: "It depends on the engagement model; fixed-price projects are scoped and budgeted upfront. Dedicated teams run on a monthly retainer. Staff augmentation bills hourly or monthly." },
      { q: "How quickly can you start?", a: "Most projects kick off within 1 - 2 weeks after the discovery call. For staff augmentation, we can often onboard engineers within a week. Dedicated team ramp-up typically takes 2 - 3 weeks depending on the stack and domain." },
      { q: "Do you work with non-technical founders?", a: "Some of our best projects started as a back-of-the-napkin idea where we handled the technical strategy, architecture and execution." },
    ],
    [
      { q: "What is your AI capability and is it real?", a: "50+ AI-focused projects shipped in 2025 alone, we build production-grade AI. Custom models, generative AI applications, AI agents, LLM integrations, computer vision and NLP systems." },
      { q: "Where are your teams located?", a: "Engineering centers in Jaipur and Gurugram (India) with offices in Florida (USA), Sydney (Australia), Ontario (Canada) and Dubai (UAE). We work in your timezone." },
      { q: "How do you handle IP and data security?", a: "Every engagement starts with an NDA, your code, data and intellectual property belong to you completely. We follow industry-standard security practices, encrypt data in transit and at rest and can work within HIPAA, GDPR and SOC 2 requirements." },
      { q: "What happens after launch?", a: "After a successful launch, we provide post-launch support including monitoring, bug fixes, performance optimization, feature development and scaling." },
      { q: "Can I see references or talk to past clients?", a: "We are happy to connect you with past clients in your industry or at your stage." },
    ],
  ],
};

// Locations come from the FAQ answer above.
export const offices = [
  { city: "Jaipur", region: "India", kind: "Engineering center" },
  { city: "Gurugram", region: "India", kind: "Engineering center" },
  { city: "Florida", region: "USA", kind: "Office" },
  { city: "Sydney", region: "Australia", kind: "Office" },
  { city: "Ontario", region: "Canada", kind: "Office" },
  { city: "Dubai", region: "UAE", kind: "Office" },
];
