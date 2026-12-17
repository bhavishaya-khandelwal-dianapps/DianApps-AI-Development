import { claims } from "@/content/ai/claims";

/**
 * Section 09 — AI products & case studies.
 * Name, subtitle, challenge, solution and results are verbatim from the AI
 * page content doc. Hirenetix numeric results are gated by
 * `claims.hirenetixMetrics`; until confirmed, qualitative statements are shown.
 */

export type AiCase = {
  slug: "orby" | "glagia" | "hirenetix";
  name: string;
  subtitle: string;
  challenge: string;
  solution: string;
  results: string[];
  highlights: string[];
  stack?: string[];
  href: string;
  cta: string;
  image: { src: string; w: number; h: number; alt: string };
};

export const casesHead = {
  eyebrow: "Case studies",
  title: "Intelligent Engineering. Real Products.\nMeaningful Outcomes.",
  lede: "From enterprise automation to intelligent matching and AI-powered recruitment, see how DianApps turns complex workflows into working AI products.",
};

const hirenetixResults = claims.hirenetixMetrics
  ? [
      "Automated resume screening and candidate scoring with up to 90% accuracy.",
      "Reduced time-to-hire from 2–4 weeks to 3–5 days.",
      "Reduced cost per hire by up to 80%.",
    ]
  : ["Automated resume screening and candidate scoring.", "Shorter time-to-hire.", "Lower cost per hire."];

export const aiCases: AiCase[] = [
  {
    slug: "orby",
    name: "Orby",
    subtitle: "AI-Powered Enterprise Automation",
    challenge:
      "Scalability issues, complex AI automation, LAM integration, and limited AI agent training capabilities made it difficult to streamline enterprise workflows.",
    solution:
      "Built a scalable GoLang and React.js platform, integrated LAM into enterprise workflows, and introduced a cleaner interface for AI agent training and workflow automation.",
    results: [
      "Built scalable infrastructure for AI-driven enterprise automation.",
      "Integrated LAM to support intelligent enterprise workflows.",
      "Reduced IT workload and manual intervention through automation.",
    ],
    highlights: ["Enterprise workflows", "LAM integration", "AI agent training", "Intelligent automation"],
    stack: ["GoLang", "React.js"],
    href: "/work/orby",
    cta: "View Orby Case Study",
    image: {
      src: "/assets/work/orby-shot.jpg",
      w: 1400,
      h: 637,
      alt: "Orby website hero: “What will you do with your time back?”",
    },
  },
  {
    slug: "glagia",
    name: "Glagia",
    subtitle: "AI-Powered Career Discovery & Matching",
    challenge:
      "Resume-driven platforms limited self-expression, while keyword-based matching and static onboarding made career discovery less personalized and engaging.",
    solution:
      "Built an AI-integrated platform with personality analysis, guided onboarding, intelligent profiles, and resonance-based matching around users' values and traits.",
    results: [
      "Introduced AI-powered personality-led career discovery.",
      "Enabled matching based on values, traits, and personal strengths.",
      "Created a scalable platform for continued AI enhancements.",
    ],
    highlights: ["Personality analysis", "Intelligent profiles", "Personalized matching", "AI-powered discovery"],
    href: "/work/glagia",
    cta: "View Glagia Case Study",
    image: {
      src: "/assets/work/glagia.jpg",
      w: 1200,
      h: 693,
      alt: "Glagia brand visual with profile prompts such as “Showcase all your sides.”",
    },
  },
  {
    slug: "hirenetix",
    name: "Hirenetix",
    subtitle: "AI-Powered Recruitment Automation",
    challenge:
      "Manual resume reviews, inconsistent candidate scoring, interview coordination, and follow-ups increased recruiter workload and extended hiring timelines.",
    solution:
      "Built an AI-powered recruitment platform using Next.js, Node.js, Python, and Gemini APIs to automate screening, scoring, shortlisting, scheduling, and follow-ups.",
    results: hirenetixResults,
    highlights: ["Resume parsing", "Candidate scoring", "Job matching", "Shortlisting", "Scheduling", "Follow-ups"],
    stack: ["Next.js", "Node.js", "Python", "Gemini APIs"],
    href: "/work/hirenetix",
    cta: "View Hirenetix Case Study",
    image: {
      src: "/assets/work/hirenetix.jpg",
      w: 1200,
      h: 1200,
      alt: "HireNetix AI product visual showing a customizable career page and hiring workflow panel",
    },
  },
];

/** Sample data for the illustrative Hirenetix pipeline. Not a real candidate. */
export const pipelineSample = {
  stages: ["Resume Upload", "Parsing", "Skill Extraction", "Matching", "Evaluation", "Recruiter Review"],
  resume: { name: "Sample Candidate", role: "Senior Backend Engineer", file: "sample-resume.pdf" },
  skills: ["Node.js", "Python", "PostgreSQL", "REST APIs", "AWS", "Team lead"],
  job: "Backend Engineer · Remote",
  score: 82,
  checks: ["Required skills present", "Experience level fits role", "Gaps flagged for interview"],
};
