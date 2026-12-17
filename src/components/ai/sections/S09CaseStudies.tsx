import { SectionHead } from "@/components/ai/shared/SectionHead";
import { CaseShowcase } from "@/components/ai/cases/CaseShowcase";
import { aiCases, casesHead } from "@/content/ai/cases";

/** Section 09 — AI products & case studies: dark product showcase with a unique stage per project. */
export function AiCaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="ai-cases-title" className="theme-ink grain section relative overflow-hidden">
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "18%", ["--gy" as string]: "40%" }} />
      <div className="shell relative">
        <SectionHead id="ai-cases-title" eyebrow={casesHead.eyebrow} title={casesHead.title} lede={casesHead.lede} />
        <div data-reveal>
          <CaseShowcase items={aiCases} />
        </div>
      </div>
    </section>
  );
}
