import type { Capability, CodeLine } from "@/content/ai/speed";
import { highlight } from "@/components/ai/evolution/highlight";

const MARK: Partial<Record<NonNullable<CodeLine["k"]>, string>> = { add: "+", del: "−" };

/** Gutter numbers: diffs number the original file (added lines get none); otherwise every line. */
function numbers(lines: CodeLine[], start: number) {
  const isDiff = lines.some((l) => l.k === "del");
  let n = start - 1;
  return lines.map((l) => (isDiff && l.k === "add" ? "" : String(++n)));
}

/**
 * Dark editor window mockup. Lines reveal with a short CSS stagger (new and
 * suggested lines come in last); reduced motion shows everything at once.
 */
export function Editor({ cap }: { cap: Capability }) {
  const nums = numbers(cap.lines, cap.start ?? 1);
  let reveal = 0;

  return (
    <div className="sp-editor" data-cap={cap.id}>
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="sp-light" />
          <i className="sp-light" />
          <i className="sp-light" />
        </span>
        <span className="mono truncate text-[0.72rem] text-mist/80">billing-service — src/billing</span>
        <span className="ai-kbd ml-auto hidden shrink-0 !text-[0.6rem] text-mist/60 sm:inline">Illustrative mockup</span>
      </div>

      <div className="ai-scroll-x flex border-b border-white/[0.07]" aria-hidden="true">
        {cap.tabs.map((t) => (
          <span key={t.name} className="sp-ftab mono" data-active={t.active ? "" : undefined}>
            {t.name}
            {t.badge ? <span className="sp-badge">{t.badge}</span> : null}
          </span>
        ))}
      </div>

      <pre className="ai-code sp-code" aria-label={`Code: ${cap.tabs.find((t) => t.active)?.name ?? ""}`}>
        <code>
          {cap.lines.map((l, i) => {
            const staged = l.k === "new" || l.k === "ghost" || l.k === "add" || l.k === "del";
            const delay = staged ? 260 + reveal++ * (l.k === "new" ? 110 : 140) : i * 18;
            const firstGhost = l.k === "ghost" && cap.lines[i - 1]?.k !== "ghost";
            return (
              <span
                key={i}
                className="sp-ln"
                data-k={l.k}
                style={{ animationDelay: `${delay}ms` }}
              >
                <span className="sp-ln__n" aria-hidden="true">
                  {nums[i]}
                </span>
                <span className="sp-ln__m" aria-hidden="true">
                  {l.k ? MARK[l.k] ?? "" : ""}
                </span>
                <span className="sp-ln__c">
                  {firstGhost ? <span className="sp-caret" aria-hidden="true" /> : null}
                  {l.k === "ghost" ? l.c : highlight(l.c)}
                </span>
              </span>
            );
          })}
        </code>
      </pre>

      <div className="sp-panel" data-kind={cap.panel.kind}>
        <p className="ai-kbd mb-3 flex items-center gap-2 !text-[0.62rem] text-mist/70">
          <span className="sp-panel__dot" aria-hidden="true" />
          {cap.panel.title}
        </p>
        <ul className="grid gap-1.5">
          {cap.panel.rows.map((r, i) => (
            <li
              key={i}
              className="sp-row"
              data-tone={r.tone}
              style={{ animationDelay: `${420 + reveal * 120 + i * 140}ms` }}
            >
              {r.tone === "ai" ? (
                <span className="sp-ai-tag">AI</span>
              ) : null}
              <span>{r.t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4 border-t border-white/[0.07] bg-white/[0.025] px-4 py-2 text-[0.68rem] text-mist/70">
        <span className="mono truncate">⎇ feat/tax-regions</span>
        <span className="mono ml-auto truncate">{cap.status}</span>
      </div>
    </div>
  );
}
