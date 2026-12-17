import { SectionHead } from "@/components/ai/shared/SectionHead";
import { IndustryExplorer } from "@/components/ai/industries/IndustryExplorer";
import { aiIndustries, industriesHead } from "@/content/ai/industries";

/** Section 08 — AI development by industry. Selector is a client island; every panel's copy is SSR'd. */
export function AiIndustries() {
  return (
    <section id="industries" aria-labelledby="ai-industries-title" className="theme-paper section relative">
      <div className="shell">
        <SectionHead
          id="ai-industries-title"
          eyebrow={industriesHead.eyebrow}
          act={industriesHead.act}
          title={industriesHead.title}
          lede={industriesHead.lede}
        />
        <div data-reveal>
          <IndustryExplorer items={aiIndustries} />
        </div>
      </div>
    </section>
  );
}
