"use client";

import { useReducer, useState } from "react";
import { agentTask } from "@/content/ai/playground";
import { DemoShell, Segmented, type DemoStatus } from "../DemoShell";
import { useScheduler } from "../useScheduler";
import { AgentGraph, AgentLog, AgentOutputs } from "./AgentPanels";
import { agentReducer, approveCues, initialAgentState, reviseCues, runCues, type Cue, type Phase, type ToolMode } from "./runScript";

const shellStatus: Record<Phase, DemoStatus> = {
  idle: "idle",
  running: "running",
  revising: "running",
  awaiting: "waiting",
  completed: "done",
  failed: "error",
};

export function AgentDemo() {
  const { run, clear } = useScheduler();
  const [state, dispatch] = useReducer(agentReducer, initialAgentState);
  const [mode, setMode] = useState<ToolMode>("healthy");

  const play = (cues: Cue[]) => run(cues.map((c) => ({ at: c.at, fn: () => c.actions.forEach(dispatch) })));
  const lastT = () => state.log[state.log.length - 1]?.t ?? 0;

  const start = () => {
    clear();
    dispatch({ type: "reset", message: "Starting run." });
    play(runCues(mode));
  };
  const reset = () => {
    clear();
    dispatch({ type: "reset", message: "Reset. Ready to start a new run." });
  };

  const busy = state.phase === "running" || state.phase === "revising";

  return (
    <DemoShell
      title="agent-control-room"
      status={shellStatus[state.phase]}
      statusLabel={state.phase === "awaiting" ? "Awaiting approval" : undefined}
      message={state.message}
      controls={
        <>
          <button type="button" className="pg-btn pg-btn--primary" onClick={start} disabled={busy || state.phase === "awaiting"}>
            {state.phase === "idle" ? "Start run" : "Run again"}
          </button>
          <button type="button" className="pg-btn" onClick={reset} disabled={state.phase === "idle"}>
            Reset
          </button>
        </>
      }
      toolbar={
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <p className="text-[0.88rem] text-white/85">
            <span className="ai-kbd mr-2 text-mist">Task</span>
            {agentTask}
          </p>
          <Segmented
            legend="Database tool"
            name="agent-tool-mode"
            value={mode}
            onChange={setMode}
            disabled={state.phase !== "idle" && state.phase !== "completed" && state.phase !== "failed"}
            options={[
              { id: "healthy", label: "Healthy" },
              { id: "recover", label: "Simulate timeout" },
              { id: "fail", label: "Timeout, retry fails" },
            ]}
          />
        </div>
      }
    >
      <div className="grid gap-4 p-4 md:p-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <AgentGraph status={state.status} />
        </div>
        <div className="lg:col-span-5">
          <AgentLog log={state.log} />
        </div>
        <div className="lg:col-span-4">
          <AgentOutputs
            state={state}
            onApprove={() => play(approveCues(lastT(), state.report === "revised" ? 2 : 1))}
            onRevise={() => play(reviseCues(lastT()))}
            onRetry={start}
          />
        </div>
      </div>
    </DemoShell>
  );
}
