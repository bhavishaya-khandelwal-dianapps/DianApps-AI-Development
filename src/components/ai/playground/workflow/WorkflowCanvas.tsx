"use client";

import { useState } from "react";
import { nodeKinds } from "@/content/ai/playground";
import { Connector, type LinkState } from "../Connector";
import { NodeIcon } from "../NodeIcon";
import type { Issue, WfNode } from "./validate";

export type NodeRun = "idle" | "running" | "done" | "error";

type Props = {
  nodes: WfNode[];
  runState: (i: number) => NodeRun;
  issues: Issue[];
  locked: boolean;
  onMove: (uid: number, dir: -1 | 1) => void;
  onRemove: (uid: number) => void;
  onDrop: (uid: number, toIndex: number) => void;
};

function Arrow({ dir }: { dir: "up" | "down" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d={dir === "up" ? "M7 11V3M3.5 6.5 7 3l3.5 3.5" : "M7 3v8M3.5 7.5 7 11l3.5-3.5"}
        stroke="currentColor"
        strokeWidth="1.5"
        className="pg-arrow"
      />
    </svg>
  );
}

/** The node canvas: a horizontal flow on tablet/desktop, a vertical stack on phones. */
export function WorkflowCanvas({ nodes, runState, issues, locked, onMove, onRemove, onDrop }: Props) {
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);

  const link = (i: number): LinkState => {
    const a = runState(i);
    const b = runState(i + 1);
    if (b === "running") return "live";
    if (a === "done" && b === "done") return "done";
    return "idle";
  };

  return (
    <ol className="flex flex-col md:min-w-max md:flex-row md:items-stretch" aria-label="Workflow steps">
      {nodes.map((n, i) => {
        const meta = nodeKinds[n.kind];
        const st = runState(i);
        const flagged = issues.filter((x) => x.uid === n.uid);
        const err = flagged.some((x) => x.level === "error");
        const warn = !err && flagged.length > 0;
        return (
          <li key={n.uid} className="flex flex-col md:flex-row md:items-center">
            <div
              className="pg-wf-node"
              data-state={st}
              data-flag={err ? "error" : warn ? "warn" : undefined}
              data-over={over === i && drag !== null && drag !== n.uid ? "" : undefined}
              draggable={!locked}
              onDragStart={(e) => {
                setDrag(n.uid);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", String(n.uid));
              }}
              onDragOver={(e) => {
                if (drag === null) return;
                e.preventDefault();
                setOver(i);
              }}
              onDragLeave={() => setOver((o) => (o === i ? null : o))}
              onDrop={(e) => {
                e.preventDefault();
                if (drag !== null) onDrop(drag, i);
                setDrag(null);
                setOver(null);
              }}
              onDragEnd={() => {
                setDrag(null);
                setOver(null);
              }}
            >
              <div className="flex items-start gap-3">
                <span className="pg-wf-icon" data-kind={n.kind}>
                  <NodeIcon kind={n.kind} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="ai-kbd flex items-center gap-2 text-mist">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="pg-dot pg-wf-dot" aria-hidden="true" />
                  </p>
                  <p className="mt-0.5 text-[0.95rem] font-semibold text-white">{meta.label}</p>
                  <p className="truncate text-[0.76rem] text-mist">{n.config ?? meta.config}</p>
                </div>
              </div>
              {st === "done" ? (
                <p className="pg-wf-out mono ai-enter">{meta.sample}</p>
              ) : flagged[0] ? (
                <p className={`mt-2 text-[0.72rem] leading-snug ${err ? "pg-t-err" : "pg-t-warn"}`}>{flagged[0].text}</p>
              ) : null}
              <div className="mt-2 flex items-center justify-end gap-0.5 border-t border-white/10 pt-1.5">
                <button
                  type="button"
                  className="pg-icon-btn"
                  data-focus={`${n.uid}-up`}
                  onClick={() => onMove(n.uid, -1)}
                  disabled={locked || i === 0}
                  aria-label={`Move ${meta.label} (step ${i + 1}) earlier`}
                >
                  <span className="md:-rotate-90">
                    <Arrow dir="up" />
                  </span>
                </button>
                <button
                  type="button"
                  className="pg-icon-btn"
                  data-focus={`${n.uid}-down`}
                  onClick={() => onMove(n.uid, 1)}
                  disabled={locked || i === nodes.length - 1}
                  aria-label={`Move ${meta.label} (step ${i + 1}) later`}
                >
                  <span className="md:-rotate-90">
                    <Arrow dir="down" />
                  </span>
                </button>
                <button
                  type="button"
                  className="pg-icon-btn"
                  data-focus={`${n.uid}-remove`}
                  onClick={() => onRemove(n.uid)}
                  disabled={locked}
                  aria-label={`Remove ${meta.label} (step ${i + 1})`}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>
            </div>
            {i < nodes.length - 1 ? (
              <span className="ml-8 block h-6 md:ml-0 md:h-auto md:w-10" aria-hidden="true">
                <span className="block h-full md:hidden">
                  <Connector dir="v" state={link(i)} />
                </span>
                <span className="hidden md:block">
                  <Connector dir="h" state={link(i)} />
                </span>
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
