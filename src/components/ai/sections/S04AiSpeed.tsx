import { SectionHead } from "@/components/ai/shared/SectionHead";
import { CapabilityTabs } from "@/components/ai/speed/CapabilityTabs";
import { Toolchain } from "@/components/ai/speed/Toolchain";
import { Pipeline } from "@/components/ai/speed/Pipeline";
import { Comparison } from "@/components/ai/speed/Comparison";
import { speedHead } from "@/content/ai/speed";

/**
 * Section 04 — Engineering at AI speed. How AI assists the conventional SDLC:
 * a capability workbench (client island), the toolchain, a pipeline showing
 * where humans keep control, and a qualitative comparison.
 */
export function AiSpeed() {
  return (
    <section id="ai-speed" aria-labelledby="ai-speed-title" className="theme-white section relative overflow-hidden">
      <div aria-hidden="true" className="sp-backdrop" />
      <div className="shell relative">
        <SectionHead
          id="ai-speed-title"
          eyebrow={speedHead.eyebrow}
          act={speedHead.act}
          title={speedHead.title}
          lede={speedHead.lede}
        />
        <div data-reveal>
          <CapabilityTabs />
        </div>
        <div className="mt-10 border-t border-[var(--rule)] pt-8" data-reveal>
          <Toolchain />
        </div>
        <div className="mt-[var(--block-gap)]" data-reveal>
          <Pipeline />
        </div>
        <div className="mt-[var(--block-gap)]">
          <Comparison />
        </div>
      </div>
    </section>
  );
}
