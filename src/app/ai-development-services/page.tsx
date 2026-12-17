import type { Metadata } from "next";
import { HydrationMark } from "@/components/layout/HydrationMark";
import { Hero } from "@/components/ai/sections/S01Hero";
import { Evolution } from "@/components/ai/sections/S02Evolution";
import { Playground } from "@/components/ai/sections/S03Playground";
import { AiSpeed } from "@/components/ai/sections/S04AiSpeed";
import { Ecosystem } from "@/components/ai/sections/S05Ecosystem";
import { AiServices } from "@/components/ai/sections/S06Services";
import { Lifecycle } from "@/components/ai/sections/S07Lifecycle";
import { AiIndustries } from "@/components/ai/sections/S08Industries";
import { AiCaseStudies } from "@/components/ai/sections/S09CaseStudies";
import { Excellence } from "@/components/ai/sections/S10Excellence";
import { AiSecurity } from "@/components/ai/sections/S11Security";
import { Engagement } from "@/components/ai/sections/S12Engagement";
import { AiTestimonials } from "@/components/ai/sections/S13Testimonials";
import { FaqCta } from "@/components/ai/sections/S14FaqCta";
import { aiFaqs } from "@/content/ai/faq";
import { SITE_URL } from "@/lib/site";
import "./ai.css";

const PATH = "/ai-development-services";
const TITLE = "AI Development Services | AI Development Company";
const DESCRIPTION =
  "AI development services from strategy to production: generative AI and LLM apps, AI agents, RAG, machine learning, computer vision, NLP, AI integration and MLOps, built by DianApps.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DianApps` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: PATH, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function StructuredData() {
  const url = `${SITE_URL}${PATH}`;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI Development Services",
      serviceType: "AI development",
      url,
      description: DESCRIPTION,
      provider: { "@type": "Organization", name: "DianApps", url: SITE_URL },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "AI Services", item: `${SITE_URL}/services/ai-services` },
        { "@type": "ListItem", position: 3, name: "AI Development Services", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: aiFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * AI Development Services. The page tells one story in four acts, from
 * software engineering to production AI systems:
 *   Act 1 (traditional engineering): hero, evolution comparison
 *   Act 2 (data & intelligence): playground, AI-assisted engineering
 *   Act 3 (models & agents): ecosystem, services, lifecycle
 *   Act 4 (intelligent applications in production): industries → final CTA
 */
export default function AiDevelopmentPage() {
  return (
    <div className="ai-page">
      <StructuredData />
      <Hero />
      <Evolution />
      <Playground />
      <AiSpeed />
      <Ecosystem />
      <AiServices />
      <Lifecycle />
      <AiIndustries />
      <AiCaseStudies />
      <Excellence />
      <AiSecurity />
      <Engagement />
      <AiTestimonials />
      <FaqCta />
      <HydrationMark />
    </div>
  );
}
