import { ArrowRight } from "@/components/ui/icons";

type Card = { problem: string; fix: string };

/**
 * Two-column ledger of failure modes and fixes. On hover the failure mode is
 * struck through and the fix takes focus; without hover both read normally.
 */
export function ProblemFixLedger({ cards }: { cards: Card[] }) {
  return (
    <ol className="border-t border-[var(--rule)]">
      {cards.map((c, i) => (
        <li
          key={c.problem}
          className="ai-ex-row group grid gap-4 border-b border-[var(--rule)] py-6 md:grid-cols-[2.5rem_minmax(0,1fr)_2rem_minmax(0,1.15fr)] md:items-start md:gap-6 md:py-7"
          data-reveal
        >
          <span aria-hidden="true" className="mono pt-1 text-[0.72rem] text-[var(--fg-muted)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="ai-kbd text-[var(--fg-muted)]">Problem</p>
            <p className="ai-ex-problem mt-2 text-[1.08rem] font-medium leading-snug">
              <span>{c.problem}</span>
            </p>
          </div>
          <span aria-hidden="true" className="ai-ex-arrow hidden pt-7 text-[var(--fg-muted)] md:block">
            <ArrowRight size={18} />
          </span>
          <div className="ai-ex-fix rounded-[var(--ai-radius-sm)] md:-m-3 md:p-3">
            <p className="ai-kbd text-blue">How we fix it</p>
            <p className="mt-2 text-[1.02rem] leading-relaxed">{c.fix}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
