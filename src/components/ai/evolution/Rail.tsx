import type { KeyboardEvent, PointerEvent } from "react";
import { kindLabel, type NodeKind, type Track } from "@/content/ai/evolution";

type Props = {
  track: Track;
  /** Index of the active node in this track, or -1 when the other track is active. */
  active: number;
  /** Changes on every selection so the data pulse replays. */
  run: string;
  controls: string;
  onSelect: (index: number) => void;
  className?: string;
};

const STEP = 0.32; // seconds between stages as the pulse moves through the rail

function moveFocus(e: KeyboardEvent<HTMLButtonElement>) {
  const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  const list = e.currentTarget.closest("ol");
  if (!list) return;
  const btns = Array.from(list.querySelectorAll<HTMLButtonElement>("[data-ev-node]"));
  const i = btns.indexOf(e.currentTarget);
  let next = -1;
  if (e.key in keys) next = (i + keys[e.key] + btns.length) % btns.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = btns.length - 1;
  if (next < 0) return;
  e.preventDefault();
  btns[next].focus();
}

/** One architecture diagram: a row (md+) or column (mobile) of stage buttons joined by wires. */
export function Rail({ track, active, run, controls, onSelect, className = "" }: Props) {
  const isAi = track.id === "ai";
  const kinds = Array.from(new Set(track.nodes.map((n) => n.kind))) as NodeKind[];

  return (
    <div
      className={`ev-track ${isAi ? "theme-ink ev-track--ai" : "ev-track--trad"} ${className}`}
      data-has-active={active >= 0 ? "" : undefined}
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 md:mb-8">
        <div>
          <p className="ai-kbd text-[var(--fg-muted)]">{isAi ? "B · Builds on A" : "A · The foundation"}</p>
          <h3 className="mt-2 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] md:text-[1.45rem]">
            {track.name}
          </h3>
          <p className="mt-1 text-[0.95rem] text-[var(--fg-muted)]">{track.tagline}</p>
        </div>
        {isAi ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1" aria-label="Legend">
            {kinds.map((k) => (
              <li key={k} className="flex items-center gap-2 text-[0.78rem] text-[var(--fg-muted)]">
                <span className="ev-kind-dot" data-kind={k} aria-hidden="true" />
                {kindLabel[k]}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <ol className="ev-rail" aria-label={`${track.name} architecture`}>
        {track.nodes.map((n, i) => {
          const lit = active >= 0 && i <= active;
          const delay = `${(i * STEP).toFixed(2)}s`;
          const loop = isAi && n.kind === "model";
          return (
            <li key={n.id} className="ev-step" style={{ ["--d" as string]: delay }}>
              <button
                type="button"
                data-ev-node=""
                className="ev-node"
                data-kind={n.kind}
                data-lit={lit ? "" : undefined}
                data-active={i === active ? "" : undefined}
                aria-pressed={i === active}
                aria-controls={controls}
                onClick={() => onSelect(i)}
                onFocus={() => onSelect(i)}
                onPointerEnter={(e: PointerEvent) => {
                  if (e.pointerType === "mouse") onSelect(i);
                }}
                onKeyDown={moveFocus}
              >
                <span className="ev-node__idx mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="ev-node__text">
                  <span className="ev-node__label">{n.label}</span>
                  <span className="ev-node__meta">{n.meta}</span>
                </span>
                <span className="ev-kind-dot ev-node__dot" data-kind={n.kind} aria-hidden="true" />
              </button>
              {i < track.nodes.length - 1 ? (
                <span
                  className={`ev-wire${loop ? " ev-wire--loop" : ""}`}
                  data-lit={active >= 0 && i < active ? "" : undefined}
                  style={{ ["--d" as string]: `${((i + 0.5) * STEP).toFixed(2)}s` }}
                  aria-hidden="true"
                >
                  {active >= 0 && i < active ? <i key={run} className="ev-dot" /> : null}
                  {loop ? (
                    <svg className="ev-loop" viewBox="0 0 40 16" preserveAspectRatio="none">
                      <path
                        d="M36 15 C 36 2, 4 2, 4 15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        vectorEffect="non-scaling-stroke"
                        className={active >= 3 ? "ai-flow-slow" : ""}
                      />
                    </svg>
                  ) : null}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
