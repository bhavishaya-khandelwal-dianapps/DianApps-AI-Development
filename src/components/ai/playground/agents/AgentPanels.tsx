"use client";

import { useEffect, useRef } from "react";
import { agentDatasetRows, agentReport, agentSteps, agentThemes } from "@/content/ai/playground";
import { Connector } from "../Connector";
import { StatusPill } from "../DemoShell";
import { Code } from "../highlight";
import { clock } from "../useScheduler";
import type { AgentState, LogEntry, StepStatus } from "./runScript";

const pill: Record<StepStatus, "queued" | "running" | "done" | "waiting" | "error"> = {
  queued: "queued",
  running: "running",
  done: "done",
  waiting: "waiting",
  failed: "error",
};
const pillLabel: Record<StepStatus, string> = {
  queued: "Queued",
  running: "Running",
  done: "Done",
  waiting: "Waiting",
  failed: "Failed",
};

export function AgentGraph({ status }: { status: AgentState["status"] }) {
  return (
    <section aria-labelledby="agent-graph-title" className="pg-card p-4">
      <h4 id="agent-graph-title" className="ai-kbd text-mist">
        Agent graph
      </h4>
      <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:gap-0">
        {agentSteps.map((s, i) => {
          const v = status[s.id];
          const next = agentSteps[i + 1] ? status[agentSteps[i + 1].id] : null;
          return (
            <li key={s.id}>
              <div className="pg-step" data-state={v}>
                <div className="min-w-0">
                  <p className="truncate text-[0.88rem] font-semibold text-white">{s.label}</p>
                  <p className="truncate text-[0.74rem] text-mist">{s.role}</p>
                </div>
                <StatusPill status={pill[v]} label={pillLabel[v]} />
              </div>
              {next ? (
                <span className="ml-5 hidden h-4 lg:block" aria-hidden="true">
                  <Connector
                    dir="v"
                    state={next === "running" ? "live" : v === "failed" ? "error" : v === "done" && next !== "queued" ? "done" : "idle"}
                  />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const kindTone: Record<LogEntry["kind"], string> = {
  info: "text-mist",
  plan: "text-violet-300",
  call: "text-cyan",
  result: "pg-t-ok",
  error: "pg-t-err",
  retry: "pg-t-warn",
  human: "pg-t-warn",
  done: "pg-t-ok",
};

export function AgentLog({ log }: { log: LogEntry[] }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log.length]);

  return (
    <section aria-labelledby="agent-log-title" className="pg-card flex flex-col">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h4 id="agent-log-title" className="ai-kbd text-mist">
          Execution log
        </h4>
        <span className="mono text-[0.7rem] text-mist">{log.length} events</span>
      </div>
      <div ref={box} className="pg-log h-[340px] overflow-y-auto px-4 py-3 lg:h-[452px]" tabIndex={0} aria-label="Execution log entries">
        {log.length === 0 ? (
          <p className="pg-empty text-[0.86rem] text-mist">
            No events yet. Start the run to stream timestamped steps and tool calls here.
          </p>
        ) : (
          <ol className="grid gap-3">
            {log.map((e) => (
              <li key={e.id} className="ai-enter grid grid-cols-[auto_1fr] gap-x-3">
                <span className="mono pt-0.5 text-[0.7rem] text-white/40">{clock(e.t)}</span>
                <div className="min-w-0">
                  <p className="text-[0.84rem] leading-snug">
                    <span className={`mono mr-2 text-[0.72rem] uppercase ${kindTone[e.kind]}`}>{e.who}</span>
                    <span className="text-white/85">{e.text}</span>
                  </p>
                  {e.code ? <Code code={e.code} className="mt-1.5" /> : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export function AgentOutputs({
  state,
  onApprove,
  onRevise,
  onRetry,
}: {
  state: AgentState;
  onApprove: () => void;
  onRevise: () => void;
  onRetry: () => void;
}) {
  const max = agentThemes[0].count;
  const lines = state.report === "revised" ? agentReport.revised : agentReport.draft;
  const awaiting = state.phase === "awaiting";
  return (
    <section aria-labelledby="agent-out-title" className="pg-card p-4">
      <h4 id="agent-out-title" className="ai-kbd text-mist">
        Outputs
      </h4>

      {state.phase === "failed" ? (
        <div className="pg-alert mt-3" role="alert">
          <p className="font-semibold text-white">Run stopped safely</p>
          <p className="mt-1 text-[0.84rem] text-white/80">
            The database tool timed out on both attempts. Downstream agents never ran, so no partial or invented report was
            produced.
          </p>
          <button type="button" className="pg-btn mt-3" onClick={onRetry}>
            Retry run
          </button>
        </div>
      ) : null}

      {!state.themes && state.phase !== "failed" ? (
        <p className="pg-empty mt-3 text-[0.86rem] text-mist">Complaint themes and the draft report appear as agents finish.</p>
      ) : null}

      {state.themes ? (
        <div className="ai-enter mt-3">
          <p className="text-[0.8rem] text-mist">
            Top complaint themes · simulated dataset, {agentDatasetRows.toLocaleString("en-US")} rows
          </p>
          <ul className="mt-2 grid gap-2">
            {agentThemes.map((t) => (
              <li key={t.theme}>
                <div className="flex justify-between gap-3 text-[0.82rem]">
                  <span className="text-white/90">{t.theme}</span>
                  <span className="mono text-mist">{t.count}</span>
                </div>
                <div className="pg-bar mt-1" aria-hidden="true">
                  <i style={{ width: `${(t.count / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {state.report ? (
        <div className="pg-report ai-enter mt-4" data-approved={state.approved}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="ai-kbd text-mist">
              Report v{state.report === "revised" ? 2 : 1} · {state.approved ? "approved" : "draft"}
            </p>
            {state.approved ? <StatusPill status="done" label="Approved" /> : null}
          </div>
          <p className="mt-1.5 text-[0.9rem] font-semibold text-white">{agentReport.title}</p>
          <ul className="mt-2 grid gap-1.5 text-[0.8rem] leading-snug text-white/80">
            {lines.map((l) => (
              <li key={l} className="flex gap-2">
                <span className="pg-bullet" aria-hidden="true" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {awaiting ? (
        <div className="pg-approval mt-4">
          <p className="text-[0.84rem] text-white">Human approval required</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="pg-btn pg-btn--primary" onClick={onApprove}>
              Approve
            </button>
            <button type="button" className="pg-btn" onClick={onRevise} disabled={state.report === "revised"}>
              Request changes
            </button>
          </div>
          {state.report === "revised" ? (
            <p className="mt-2 text-[0.75rem] text-mist">This demo allows one revision round.</p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
