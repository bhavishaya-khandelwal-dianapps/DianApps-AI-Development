import { SectionHead } from "@/components/ai/shared/SectionHead";
import { EcosystemExplorer } from "@/components/ai/ecosystem/EcosystemExplorer";
import { ecosystemCopy, fullStack } from "@/content/ai/ecosystem";

/** Section 05 — AI technology ecosystem: a layered architecture, not a logo wall. */
export function Ecosystem() {
  return (
    <section id="ecosystem" aria-labelledby="ai-ecosystem-title" className="theme-ink section relative overflow-clip">
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "18%", ["--gy" as string]: "12%" }} />
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_50%_at_70%_40%,black,transparent)]"
      />

      <div className="shell relative">
        <SectionHead
          id="ai-ecosystem-title"
          eyebrow={ecosystemCopy.eyebrow}
          act={ecosystemCopy.act}
          title={ecosystemCopy.title}
          lede={ecosystemCopy.lede}
        />

        <div data-reveal>
          <EcosystemExplorer />
        </div>

        <div className="mt-[var(--block-gap)] border-t border-white/10 pt-10" data-reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="ai-kbd text-mist">{ecosystemCopy.fullStackLabel}</p>
              <h3 className="mt-3 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">
                {ecosystemCopy.fullStackTitle}
              </h3>
            </div>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
              {fullStack.map((g) => (
                <div key={g.group}>
                  <dt className="ai-kbd mb-2 text-cyan">{g.group}</dt>
                  <dd className="text-[0.92rem] leading-relaxed text-white/80">{g.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
