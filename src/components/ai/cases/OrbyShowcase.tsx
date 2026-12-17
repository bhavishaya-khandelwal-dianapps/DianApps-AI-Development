import Image from "next/image";
import type { AiCase } from "@/content/ai/cases";

const STEPS = [
  { t: "Observe", d: "Open vendor record in ERP", s: "done" },
  { t: "Act", d: "Match invoice lines to purchase order", s: "done" },
  { t: "Act", d: "Post reconciled entry", s: "run" },
  { t: "Escalate", d: "Route mismatches to process owner", s: "wait" },
] as const;

const STATUS = { done: "Done", run: "Running", wait: "Queued" } as const;

/** Real Orby screenshot plus an illustrative LAM-driven workflow / agent-training panel. */
export function OrbyShowcase({ c }: { c: AiCase }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[var(--ai-radius-sm)] bg-black shadow-[inset_0_0_0_1px_var(--ai-line)]">
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="mono ml-3 truncate text-[0.68rem] text-mist">orby.ai</span>
        </div>
        <Image
          src={c.image.src}
          alt={c.image.alt}
          width={c.image.w}
          height={c.image.h}
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="ai-case-shot h-auto w-full"
        />
      </div>

      <div
        role="img"
        aria-label="Illustrative interface: an AI agent working through an enterprise invoice workflow step by step, with a panel for training the agent from recorded demonstrations"
        className="ai-case-float relative -mt-10 ml-auto grid w-[94%] gap-3 rounded-[var(--ai-radius-sm)] bg-ink-2/95 p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),0_30px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur sm:-mt-16 sm:w-[86%] sm:grid-cols-[1.4fr_1fr] sm:p-5"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="ai-kbd text-mist">Workflow · Invoice reconciliation</p>
            <span className="ai-kbd rounded-full bg-white/10 px-2 py-0.5 text-[0.62rem] text-mist">Illustrative</span>
          </div>
          <ol className="mt-3 space-y-2">
            {STEPS.map((s, i) => (
              <li key={i} className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-2 text-[0.78rem]">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${s.s === "done" ? "bg-blue-300" : s.s === "run" ? "ai-pulse bg-cyan" : "bg-white/25"}`}
                />
                <span className="mono w-[4.5rem] shrink-0 text-[0.66rem] uppercase tracking-[0.08em] text-mist">{s.t}</span>
                <span className="min-w-0 flex-1 truncate text-white/90">{s.d}</span>
                <span className="mono hidden text-[0.62rem] text-mist sm:inline">{STATUS[s.s]}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="ai-kbd text-mist">Agent training</p>
          <ul className="mt-3 space-y-2.5 text-[0.76rem]">
            <li className="flex items-center gap-2 text-white/90">
              <span className="grid h-5 w-5 place-items-center rounded bg-violet/25 text-[0.6rem] text-violet-300">1</span>
              Record a demonstration
            </li>
            <li className="flex items-center gap-2 text-white/90">
              <span className="grid h-5 w-5 place-items-center rounded bg-violet/25 text-[0.6rem] text-violet-300">2</span>
              LAM learns the actions
            </li>
            <li className="flex items-center gap-2 text-white/90">
              <span className="grid h-5 w-5 place-items-center rounded bg-violet/25 text-[0.6rem] text-violet-300">3</span>
              Owner reviews &amp; approves
            </li>
          </ul>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="ai-case-bar h-full w-2/3 rounded-full bg-gradient-to-r from-blue to-violet" />
          </div>
        </div>
      </div>
    </div>
  );
}
