"use client";

import type { AiCase } from "@/content/ai/cases";
import { ButtonLink } from "@/components/ui/Button";
import { useRovingTabs } from "@/components/ai/industries/useRovingTabs";
import { OrbyShowcase } from "./OrbyShowcase";
import { GlagiaShowcase } from "./GlagiaShowcase";
import { HirenetixPipeline } from "./HirenetixPipeline";

const STAGE = { orby: OrbyShowcase, glagia: GlagiaShowcase, hirenetix: HirenetixPipeline } as const;

/**
 * Product showcase switcher (WAI-ARIA tabs). All three case studies are in
 * the SSR HTML; inactive panels are `hidden`. On phones each panel stacks
 * visual above copy.
 */
export function CaseShowcase({ items }: { items: AiCase[] }) {
  const { active, select, onKeyDown, tabRef } = useRovingTabs(items.length);
  const total = String(items.length).padStart(2, "0");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Case studies"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 gap-2 border-b border-[var(--rule)] sm:gap-6"
      >
        {items.map((c, i) => (
          <button
            key={c.slug}
            ref={tabRef(i)}
            type="button"
            role="tab"
            id={`case-tab-${c.slug}`}
            aria-selected={active === i}
            aria-controls={`case-panel-${c.slug}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            className="ai-case-tab group relative min-h-[56px] pb-4 pt-2 text-left"
          >
            <span className="mono block text-[0.68rem] tracking-[0.12em] text-mist">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-1 block text-[1.05rem] font-semibold tracking-[-0.01em] sm:text-[1.35rem]">{c.name}</span>
            <span className="mt-0.5 hidden text-[0.82rem] text-mist md:block">{c.subtitle}</span>
          </button>
        ))}
      </div>

      {items.map((c, i) => {
        const Stage = STAGE[c.slug];
        return (
          <div
            key={c.slug}
            role="tabpanel"
            id={`case-panel-${c.slug}`}
            aria-labelledby={`case-tab-${c.slug}`}
            tabIndex={0}
            hidden={active !== i}
            className="ai-case-panel pt-10 lg:pt-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="ai-case-stage ai-panel p-3 sm:p-5 lg:col-span-7 lg:self-start">
                <Stage c={c} />
              </div>

              <article className="lg:col-span-5" aria-labelledby={`case-h-${c.slug}`}>
                <p className="ai-kbd text-mist">
                  Case {String(i + 1).padStart(2, "0")} / {total}
                </p>
                <h3 id={`case-h-${c.slug}`} className="h3 mt-3 !text-[clamp(2rem,3.2vw,3rem)]">
                  {c.name}
                </h3>
                <p className="mt-2 text-[1.05rem] text-blue-300">{c.subtitle}</p>

                <dl className="mt-8 space-y-6">
                  <div>
                    <dt className="ai-kbd text-mist">The Challenge</dt>
                    <dd className="mt-2 leading-relaxed text-white/85">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="ai-kbd text-mist">The Solution</dt>
                    <dd className="mt-2 leading-relaxed text-white/85">{c.solution}</dd>
                  </div>
                  <div>
                    <dt className="ai-kbd text-mist">The Result</dt>
                    <dd className="mt-2">
                      <ul className="space-y-2">
                        {c.results.map((r) => (
                          <li key={r} className="flex gap-3 leading-snug text-white">
                            <span className="pixel mt-[0.45em]" aria-hidden="true" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <p className="ai-kbd mb-3 text-mist">Highlights</p>
                  <ul className="flex flex-wrap gap-2">
                    {c.highlights.map((h) => (
                      <li key={h} className="ai-chip text-white/90">
                        {h}
                      </li>
                    ))}
                  </ul>
                  {c.stack ? (
                    <p className="mono mt-4 text-[0.75rem] text-mist">Built with {c.stack.join(" · ")}</p>
                  ) : null}
                </div>

                <ButtonLink href={c.href} className="mt-9">
                  {c.cta}
                </ButtonLink>
              </article>
            </div>
          </div>
        );
      })}
    </div>
  );
}
