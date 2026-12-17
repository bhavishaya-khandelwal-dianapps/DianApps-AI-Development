import { SectionHead } from "@/components/ai/shared/SectionHead";
import { DomainCard, type CardLayout } from "@/components/ai/services/DomainCard";
import { domains, servicesCopy } from "@/content/ai/services";

/** Bento placement per domain: spans and inner layout vary so no two rows repeat. */
const placement: Record<string, { layout: CardLayout; className: string }> = {
  strategy: { layout: "stack", className: "lg:col-span-5" },
  genai: { layout: "featured", className: "lg:col-span-7" },
  agents: { layout: "split", className: "lg:col-span-12" },
  rag: { layout: "stack", className: "lg:col-span-7" },
  ml: { layout: "stack", className: "lg:col-span-5" },
  integration: { layout: "band", className: "lg:col-span-12" },
};

/** Section 06 — AI development services, grouped into six domains. Fully server-rendered. */
export function AiServices() {
  return (
    <section id="services" aria-labelledby="ai-services-title" className="theme-paper section relative">
      <div className="shell">
        <SectionHead
          id="ai-services-title"
          eyebrow={servicesCopy.eyebrow}
          act={servicesCopy.act}
          title={servicesCopy.title}
          lede={servicesCopy.lede}
        />

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {domains.map((d) => {
            const p = placement[d.id];
            return <DomainCard key={d.id} domain={d} layout={p.layout} className={p.className} />;
          })}
        </div>
      </div>
    </section>
  );
}
