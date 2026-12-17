"use client";

import { ragStages, type RagStageId } from "@/content/ai/playground";
import { Connector, type LinkState } from "../Connector";

export type StageState = "idle" | "active" | "done" | "warn";

const stateLabel: Record<StageState, string> = {
  idle: "",
  active: "running",
  done: "complete",
  warn: "below threshold",
};

type Props = {
  states: StageState[];
  selected: RagStageId;
  onSelect: (id: RagStageId) => void;
};

function linkState(states: StageState[], i: number): LinkState {
  const from = states[i];
  const to = states[i + 1];
  if (to === "active") return "live";
  if (from === "warn" || to === "warn") return "error";
  if (from === "done" && to !== "idle") return "done";
  return "idle";
}

/** Seven-stage RAG pipeline: horizontal on tablet/desktop, a vertical rail on phones. */
export function RagPipeline({ states, selected, onSelect }: Props) {
  return (
    <>
      {/* Tablet / desktop: one row, scrolls horizontally below 1024px */}
      <div className="pg-scroll hidden md:block">
        <ol className="flex min-w-[880px] items-stretch py-1 lg:min-w-0" aria-label="RAG pipeline stages">
          {ragStages.map((s, i) => (
            <li key={s.id} className="contents">
              <button
                type="button"
                className="pg-node w-[118px] flex-none flex-col items-start gap-1 p-3 text-left lg:w-auto lg:min-w-[104px] lg:flex-1"
                data-state={states[i]}
                aria-pressed={selected === s.id}
                onClick={() => onSelect(s.id)}
                onFocus={() => onSelect(s.id)}
              >
                <span className="flex w-full items-center justify-between">
                  <span className="mono text-[0.68rem] text-mist">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pg-dot pg-node-dot" aria-hidden="true" />
                </span>
                <span className="text-[0.9rem] font-semibold leading-tight text-white">{s.label}</span>
                <span className="text-[0.74rem] leading-snug text-mist">{s.short}</span>
                {stateLabel[states[i]] ? <span className="sr-only">, {stateLabel[states[i]]}</span> : null}
              </button>
              {i < ragStages.length - 1 ? (
                <span className="w-6 flex-none self-center lg:w-auto lg:min-w-3 lg:flex-[0.35]" aria-hidden="true">
                  <Connector dir="h" state={linkState(states, i)} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      {/* Phones: vertical rail */}
      <ol className="md:hidden" aria-label="RAG pipeline stages">
        {ragStages.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className="pg-node w-full items-center gap-3 px-3 py-2.5 text-left"
              data-state={states[i]}
              aria-pressed={selected === s.id}
              onClick={() => onSelect(s.id)}
            >
              <span className="mono w-6 text-[0.7rem] text-mist">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">
                <span className="block text-[0.92rem] font-semibold text-white">{s.label}</span>
                <span className="block text-[0.76rem] text-mist">{s.short}</span>
              </span>
              <span className="pg-dot pg-node-dot" aria-hidden="true" />
              {stateLabel[states[i]] ? <span className="sr-only">, {stateLabel[states[i]]}</span> : null}
            </button>
            {i < ragStages.length - 1 ? (
              <span className="ml-[22px] block h-4" aria-hidden="true">
                <Connector dir="v" state={linkState(states, i)} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}
