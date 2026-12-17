import { SectionHead } from "@/components/ai/shared/SectionHead";
import { ModelComparison } from "@/components/ai/engagement/ModelComparison";
import { TalentRoster } from "@/components/ai/engagement/TalentRoster";
import { engagementHead } from "@/content/ai/engagement";

/** Section 12 — Engagement models (interactive comparison table) and hireable AI roles. */
export function Engagement() {
  return (
    <section id="engagement" aria-labelledby="ai-engagement-title" className="theme-paper section">
      <div className="shell">
        <SectionHead
          id="ai-engagement-title"
          eyebrow={engagementHead.eyebrow}
          title={engagementHead.title}
          lede={engagementHead.lede}
        />
        <div data-reveal>
          <ModelComparison />
        </div>
        <TalentRoster />
      </div>
    </section>
  );
}
