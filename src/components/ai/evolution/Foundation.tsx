import { foundation, type FoundationId } from "@/content/ai/evolution";

/** The band under both diagrams: what conventional engineering contributes to every AI system. */
export function Foundation({ lit, className = "" }: { lit: readonly FoundationId[]; className?: string }) {
  return (
    <div className={`ev-foundation ${className}`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <p className="eyebrow text-[var(--fg-muted)]">{foundation.label}</p>
          <h3 className="mt-4 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">{foundation.title}</h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--fg-muted)]">{foundation.note}</p>
        </div>
        <ul className="ev-pillars lg:col-span-9">
          {foundation.items.map((f, i) => (
            <li key={f.id} className="ev-pillar" data-lit={lit.includes(f.id) ? "" : undefined}>
              <span className="ai-kbd text-[var(--fg-muted)]">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-6 block text-[1.02rem] font-semibold tracking-[-0.01em]">{f.name}</span>
              <span className="mt-1.5 block text-[0.85rem] leading-snug text-[var(--fg-muted)]">{f.detail}</span>
              <span className="ev-pillar__bar" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
