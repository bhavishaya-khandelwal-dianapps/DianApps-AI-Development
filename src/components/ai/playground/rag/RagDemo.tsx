"use client";

import { useState } from "react";
import { ragScenarios, ragStages, ragThreshold, type RagScenario, type RagStageId } from "@/content/ai/playground";
import { DemoShell, Segmented, type DemoStatus } from "../DemoShell";
import { useScheduler } from "../useScheduler";
import { RagPipeline, type StageState } from "./RagPipeline";
import { RagInspector, RagResult } from "./RagPanels";

type Phase = "idle" | "running" | "done";
const STEP_MS = 580;
const RETRIEVE = ragStages.findIndex((s) => s.id === "retrieve");
const LLM = ragStages.findIndex((s) => s.id === "llm");

export function RagDemo() {
  const { run, clear } = useScheduler();
  const [scenarioId, setScenarioId] = useState<RagScenario["id"]>("grounded");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(-1);
  const [selected, setSelected] = useState<RagStageId>("docs");
  const [message, setMessage] = useState("Ready. Pick a stage to inspect it, or run the sample query.");

  const scenario = ragScenarios.find((s) => s.id === scenarioId)!;
  const grounded = scenario.chunks.some((c) => c.score >= ragThreshold);

  const states: StageState[] = ragStages.map((_, i) => {
    if (phase === "idle" || i > step) return "idle";
    if (i === step && phase === "running") return "active";
    if (!grounded && i === RETRIEVE) return "warn";
    return "done";
  });

  const reset = (msg = "Reset. Ready to run the sample query.") => {
    clear();
    setPhase("idle");
    setStep(-1);
    setMessage(msg);
  };

  const start = () => {
    setPhase("running");
    setMessage(`Running query: “${scenario.question}”`);
    const steps = ragStages.map((s, i) => ({
      at: i * STEP_MS,
      fn: () => {
        setStep(i);
        setSelected(s.id);
        if (i === RETRIEVE) {
          const best = Math.max(...scenario.chunks.map((c) => c.score)).toFixed(2);
          setMessage(
            grounded
              ? `Retrieval: ${scenario.chunks.filter((c) => c.score >= ragThreshold).length} chunks above threshold ${ragThreshold}.`
              : `Retrieval: best score ${best} is below threshold ${ragThreshold}. No grounded context.`,
          );
        }
      },
    }));
    steps.push({
      at: ragStages.length * STEP_MS,
      fn: () => {
        setPhase("done");
        setStep(ragStages.length - 1);
        setMessage(
          grounded
            ? "Completed. Grounded answer returned with 3 source citations."
            : "Completed. The model declined to answer because no source matched.",
        );
      },
    });
    run(steps);
  };

  const status: DemoStatus = phase === "running" ? "running" : phase === "done" ? (grounded ? "done" : "waiting") : "idle";

  return (
    <DemoShell
      title="rag-visualizer"
      status={status}
      statusLabel={phase === "done" && !grounded ? "Declined safely" : undefined}
      message={message}
      controls={
        <>
          <button type="button" className="pg-btn pg-btn--primary" onClick={start} disabled={phase === "running"}>
            {phase === "done" ? "Run again" : "Run query"}
          </button>
          <button type="button" className="pg-btn" onClick={() => reset()} disabled={phase === "idle"}>
            Reset
          </button>
        </>
      }
      toolbar={
        <Segmented
          legend="Sample question"
          name="rag-scenario"
          options={ragScenarios.map((s) => ({ id: s.id, label: s.label }))}
          value={scenarioId}
          disabled={phase === "running"}
          onChange={(v) => {
            setScenarioId(v);
            reset(`Question changed to: “${ragScenarios.find((s) => s.id === v)!.question}”`);
          }}
        />
      }
    >
      <div className="grid gap-5 p-4 md:p-6">
        <div className="pg-query">
          <span className="ai-kbd text-mist">Query</span>
          <p className="mono text-[0.88rem] text-white md:text-[0.95rem]">
            <span className="text-cyan" aria-hidden="true">
              ›{" "}
            </span>
            {scenario.question}
            {phase === "idle" ? <span className="ai-caret ml-1 text-white/50" aria-hidden="true" /> : null}
          </p>
        </div>

        <RagPipeline states={states} selected={selected} onSelect={setSelected} />

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RagInspector stageId={selected} />
          </div>
          <div className="lg:col-span-7">
            <RagResult
              scenario={scenario}
              retrieved={phase !== "idle" && step >= RETRIEVE}
              generating={phase === "running" && step >= LLM}
              done={phase === "done"}
            />
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
