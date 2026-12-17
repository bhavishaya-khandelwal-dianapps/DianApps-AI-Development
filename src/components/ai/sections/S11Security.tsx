import { SectionHead } from "@/components/ai/shared/SectionHead";
import { SecurityArchitecture } from "@/components/ai/security/SecurityArchitecture";
import { securityHead } from "@/content/ai/security";

/** Section 11 — Security & responsible AI. Copy is server-rendered inside the island's SSR output. */
export function AiSecurity() {
  return (
    <section id="security" aria-labelledby="ai-security-title" className="theme-ink grain section relative overflow-hidden">
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "85%", ["--gy" as string]: "20%" }} />
      <div className="shell relative">
        <SectionHead
          id="ai-security-title"
          eyebrow={securityHead.eyebrow}
          title={securityHead.title}
          lede={securityHead.lede}
        />
        <div data-reveal>
          <SecurityArchitecture />
        </div>
      </div>
    </section>
  );
}
