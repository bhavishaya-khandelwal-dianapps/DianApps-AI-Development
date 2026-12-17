import { SectionHead } from "@/components/ai/shared/SectionHead";
import { LifecycleTimeline } from "@/components/ai/lifecycle/LifecycleTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { lifecycleCopy } from "@/content/ai/lifecycle";

/** Section 07 — AI engineering lifecycle: scroll-driven stages beside an assembling architecture. */
export function Lifecycle() {
  return (
    <section id="lifecycle" aria-labelledby="ai-lifecycle-title" className="theme-ink section relative">
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "85%", ["--gy" as string]: "6%" }} />

      <div className="shell relative">
        <SectionHead
          id="ai-lifecycle-title"
          eyebrow={lifecycleCopy.eyebrow}
          act={lifecycleCopy.act}
          title={lifecycleCopy.title}
          lede={lifecycleCopy.lede}
        />

        <LifecycleTimeline />

        <div
          className="mt-[var(--block-gap)] flex flex-col gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between"
          data-reveal
        >
          <p className="max-w-[36rem] text-[1.05rem] leading-relaxed text-mist">
            <span className="text-white">{lifecycleCopy.docTitle}.</span> Start with one scored use case and a
            measurable MVP, then grow it into a monitored production system.
          </p>
          <ButtonLink href={lifecycleCopy.cta.href}>{lifecycleCopy.cta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
