"use client";

import Image from "next/image";
import type { AiIndustry } from "@/content/ai/industries";
import { ButtonLink } from "@/components/ui/Button";
import { useRovingTabs } from "./useRovingTabs";
import { WorkflowDiagram } from "./WorkflowDiagram";
import { LogisticsVisual } from "./LogisticsVisual";

/**
 * Industry selector (WAI-ARIA tabs). Every panel is rendered on the server;
 * inactive ones carry `hidden`, so all copy is in the HTML. The visible panel
 * fades in via CSS (`.ai-ind-panel`), which reduced motion switches off.
 */
export function IndustryExplorer({ items }: { items: AiIndustry[] }) {
  const { active, select, onKeyDown, tabRef } = useRovingTabs(items.length);
  const total = String(items.length).padStart(2, "0");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="-mx-[var(--gutter)] min-w-0 lg:col-span-3 lg:mx-0">
        <div
          role="tablist"
          aria-label="Industries"
          onKeyDown={onKeyDown}
          className="ai-scroll-x flex gap-2 px-[var(--gutter)] pb-1 lg:sticky lg:top-[calc(var(--nav-h)+24px)] lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
        >
          {items.map((ind, i) => (
            <button
              key={ind.id}
              ref={tabRef(i)}
              type="button"
              role="tab"
              id={`ind-tab-${ind.id}`}
              aria-selected={active === i}
              aria-controls={`ind-panel-${ind.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)}
              className="ai-tab ai-ind-tab flex shrink-0 items-center gap-3 shadow-[inset_0_0_0_1px_var(--rule)] lg:w-full lg:justify-between lg:shadow-none"
            >
              <span>{ind.name}</span>
              <span aria-hidden="true" className="mono hidden text-[0.7rem] opacity-60 lg:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-9">
        {items.map((ind, i) => (
          <div
            key={ind.id}
            role="tabpanel"
            id={`ind-panel-${ind.id}`}
            aria-labelledby={`ind-tab-${ind.id}`}
            tabIndex={0}
            hidden={active !== i}
            className="ai-ind-panel"
          >
            <div className="grid gap-6 md:grid-cols-12 md:gap-8">
              <figure className="ai-ind-visual relative aspect-[4/3] overflow-hidden rounded-[var(--ai-radius)] bg-paper-2 md:col-span-6 md:aspect-auto md:min-h-[360px]">
                {ind.image ? (
                  <Image
                    src={ind.image.src}
                    alt={ind.image.alt}
                    fill
                    sizes="(min-width: 1024px) 36vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <LogisticsVisual />
                )}
                <figcaption className="ai-kbd absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-text backdrop-blur">
                  {String(i + 1).padStart(2, "0")} / {total} · {ind.name}
                </figcaption>
              </figure>

              <div className="md:col-span-6">
                <h3 className="h3">{ind.title}</h3>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-[var(--fg-muted)]">{ind.intro}</p>

                <div className="mt-7 grid gap-7 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <p className="ai-kbd text-[var(--fg-muted)]">Business challenges</p>
                    <ul className="mt-3 space-y-2.5">
                      {ind.challenges.map((c) => (
                        <li key={c} className="ai-ind-bullet ai-ind-bullet-muted text-[0.93rem] leading-snug">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="ai-kbd text-[var(--fg-muted)]">AI use cases</p>
                    <ul className="mt-3 space-y-2.5">
                      {ind.useCases.map((u) => (
                        <li key={u} className="ai-ind-bullet text-[0.93rem] font-semibold leading-snug">
                          {u}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="ai-card mt-6 p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="ai-kbd text-[var(--fg-muted)]">Example workflow · {ind.name}</p>
                <p className="ai-kbd text-[var(--fg-muted)] opacity-80">Illustrative pattern, human-in-the-loop</p>
              </div>
              <div className="mt-6">
                <WorkflowDiagram steps={ind.workflow} label={`Example ${ind.name} AI workflow`} />
              </div>

              <div className="mt-7 flex flex-col gap-5 border-t border-[var(--rule)] pt-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="ai-kbd mb-3 text-[var(--fg-muted)]">Relevant technologies</p>
                  <ul className="flex flex-wrap gap-2">
                    {ind.tech.map((t) => (
                      <li key={t} className="ai-chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <ButtonLink href={ind.link.href} variant="ghost" className="btn-sm shrink-0 self-start lg:self-auto">
                  {ind.link.label}
                  <span className="sr-only">: {ind.title}</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
