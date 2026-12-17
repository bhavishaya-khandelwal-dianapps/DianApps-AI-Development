import Link from "next/link";
import type { Domain } from "@/content/ai/services";
import { servicesCopy } from "@/content/ai/services";
import { ArrowRight, Plus } from "@/components/ui/icons";
import { DomainVisual } from "./DomainVisual";

export type CardLayout = "stack" | "featured" | "split" | "band";

/**
 * One service domain. Layouts differ per domain (stacked, featured dark,
 * side-by-side split, wide band) so the grid never reads as identical cards.
 * Every member service from the content doc is rendered as an H4 with its tag
 * line and verbatim description (inside a server-rendered <details>).
 */
export function DomainCard({ domain, layout, className = "" }: { domain: Domain; layout: CardLayout; className?: string }) {
  const dark = layout === "featured";
  const headId = `svc-${domain.id}`;

  const head = (
    <header>
      <p className="ai-kbd flex items-center gap-3 text-[var(--fg-muted)]">
        <span className={dark ? "text-cyan" : "text-blue"}>{domain.index}</span>
        <span className="h-px w-8 bg-[var(--rule)]" />
        Domain
      </p>
      <h3 id={headId} className="mt-4 text-[clamp(1.45rem,2vw,1.9rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
        {domain.name}
      </h3>
      <p className="mt-3 max-w-[40rem] text-[0.98rem] leading-relaxed text-[var(--fg-muted)]">{domain.summary}</p>
    </header>
  );

  const meta = (
    <div className="svc-meta">
      <div>
        <p className="svc-label">Technical capabilities</p>
        <ul className="svc-list">
          {domain.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="svc-label">Real-world use cases</p>
        <ul className="svc-list">
          {domain.useCases.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div className="svc-meta-wide">
        <p className="svc-label">Technologies</p>
        <ul className="flex flex-wrap gap-1.5">
          {domain.technologies.map((t) => (
            <li key={t} className="ai-chip !min-h-[26px] !text-[0.76rem]">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const services = (
    <div>
      <p className="svc-label">{servicesCopy.servicesLabel}</p>
      <div className="svc-services">
        {domain.services.map((s) => (
          <details key={s.n} className="acc svc-acc">
            <summary>
              <h4 className="svc-acc-name">{s.name}</h4>
              <span className="svc-acc-tags">{s.tags.join(" • ")}</span>
              <span className="svc-acc-ico" aria-hidden="true">
                <Plus size={12} />
              </span>
              <span className="sr-only">{servicesCopy.detailsLabel}</span>
            </summary>
            <p className="svc-acc-body">{s.description}</p>
          </details>
        ))}
      </div>
    </div>
  );

  const cta = (
    <Link href="#contact" className="link-arrow mt-auto self-start pt-2 text-[0.95rem]">
      {domain.cta}
      <ArrowRight size={14} />
    </Link>
  );

  return (
    <article
      aria-labelledby={headId}
      data-reveal
      data-layout={layout}
      className={`svc-card ${dark ? "theme-ink svc-card-dark" : "ai-card"} ${className}`}
    >
      {layout === "split" ? (
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-6">
            {head}
            <DomainVisual kind={domain.visual} />
          </div>
          <div className="flex flex-col gap-7">
            {meta}
            {services}
            {cta}
          </div>
        </div>
      ) : layout === "band" ? (
        <div className="flex flex-col gap-7">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
            {head}
            <DomainVisual kind={domain.visual} />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {meta}
            <div className="flex flex-col gap-6">
              {services}
              {cta}
            </div>
          </div>
        </div>
      ) : layout === "featured" ? (
        <div className="flex h-full flex-col gap-7">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-start">
            {head}
            <DomainVisual kind={domain.visual} />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {meta}
            {services}
          </div>
          {cta}
        </div>
      ) : (
        <div className="flex h-full flex-col gap-7">
          {head}
          <DomainVisual kind={domain.visual} />
          {meta}
          {services}
          {cta}
        </div>
      )}
    </article>
  );
}
