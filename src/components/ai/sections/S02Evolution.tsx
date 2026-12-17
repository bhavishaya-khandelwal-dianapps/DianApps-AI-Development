import { SectionHead } from "@/components/ai/shared/SectionHead";
import { EvolutionCompare } from "@/components/ai/evolution/EvolutionCompare";
import { WhatIsAi } from "@/components/ai/evolution/WhatIsAi";
import { evolutionHead } from "@/content/ai/evolution";

/**
 * Section 02 — The evolution of engineering. A conventional request path and
 * an AI request path side by side, on a shared engineering foundation, then
 * the "What Is AI Development?" SEO block. Only the comparison is a client island.
 */
export function Evolution() {
  return (
    <section id="evolution" aria-labelledby="evolution-title" className="theme-paper section relative overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[70%] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="shell relative">
        <SectionHead
          id="evolution-title"
          eyebrow={evolutionHead.eyebrow}
          act={evolutionHead.act}
          title={evolutionHead.title}
          lede={evolutionHead.lede}
        />
        <div data-reveal>
          <EvolutionCompare />
        </div>
        <div className="mt-[var(--block-gap)]">
          <WhatIsAi />
        </div>
      </div>
    </section>
  );
}
