"use client";

import { useEffect, useRef, useState } from "react";
import { nodeKinds, paletteOrder, workflowPresets, type NodeKind } from "@/content/ai/playground";
import { DemoShell, type DemoStatus } from "../DemoShell";
import { NodeIcon } from "../NodeIcon";
import { useScheduler } from "../useScheduler";
import { validate, type WfNode } from "./validate";
import { WorkflowCanvas, type NodeRun } from "./WorkflowCanvas";

type Phase = "idle" | "running" | "done" | "error";
const MAX = 10;
const STEP_MS = 650;
const INITIAL: WfNode[] = workflowPresets[0].nodes.map((n, i) => ({ ...n, uid: i + 1 }));

export function WorkflowDemo() {
  const { run, clear } = useScheduler();
  const uid = useRef(INITIAL.length);
  const root = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<string[] | null>(null);

  const fromPreset = (id: string): WfNode[] =>
    workflowPresets.find((p) => p.id === id)!.nodes.map((n) => ({ ...n, uid: ++uid.current }));

  const [nodes, setNodes] = useState<WfNode[]>(INITIAL);
  const [phase, setPhase] = useState<Phase>("idle");
  const [at, setAt] = useState(-1);
  const [message, setMessage] = useState("RAG assistant preset loaded. Edit the flow or run the simulation.");

  const issues = validate(nodes);
  const errors = issues.filter((i) => i.level === "error");
  const locked = phase === "running";

  // Restore keyboard focus after a reorder/remove re-renders the list.
  useEffect(() => {
    const keys = pendingFocus.current;
    if (!keys || !root.current) return;
    pendingFocus.current = null;
    for (const k of keys) {
      const el = root.current.querySelector<HTMLButtonElement>(`[data-focus="${k}"]`);
      if (el && !el.disabled) {
        el.focus();
        return;
      }
    }
  }, [nodes]);

  const edit = (next: WfNode[], msg: string) => {
    clear();
    setNodes(next);
    setPhase("idle");
    setAt(-1);
    setMessage(msg);
  };

  const add = (kind: NodeKind) => {
    if (nodes.length >= MAX) return setMessage(`This canvas holds up to ${MAX} steps. Remove one first.`);
    const node = { uid: ++uid.current, kind };
    const endsWithOutput = nodes.at(-1)?.kind === "output" && kind !== "output";
    const next = endsWithOutput ? [...nodes.slice(0, -1), node, nodes[nodes.length - 1]] : [...nodes, node];
    edit(next, `${nodeKinds[kind].label} added as step ${next.indexOf(node) + 1} of ${next.length}.`);
  };

  const move = (id: number, dir: -1 | 1) => {
    const i = nodes.findIndex((n) => n.uid === id);
    const j = i + dir;
    if (j < 0 || j >= nodes.length) return;
    const next = [...nodes];
    [next[i], next[j]] = [next[j], next[i]];
    pendingFocus.current = [`${id}-${dir < 0 ? "up" : "down"}`, `${id}-${dir < 0 ? "down" : "up"}`];
    edit(next, `${nodeKinds[nodes[i].kind].label} moved to step ${j + 1}.`);
  };

  const drop = (id: number, to: number) => {
    const from = nodes.findIndex((n) => n.uid === id);
    if (from === -1 || from === to) return;
    const next = [...nodes];
    const [n] = next.splice(from, 1);
    next.splice(to, 0, n);
    edit(next, `${nodeKinds[n.kind].label} moved to step ${to + 1}.`);
  };

  const remove = (id: number) => {
    const i = nodes.findIndex((n) => n.uid === id);
    const next = nodes.filter((n) => n.uid !== id);
    const neighbour = next[i] ?? next[i - 1];
    pendingFocus.current = neighbour ? [`${neighbour.uid}-remove`] : ["palette-input"];
    edit(next, `${nodeKinds[nodes[i].kind].label} removed. ${next.length} steps left.`);
  };

  const simulate = () => {
    if (errors.length) {
      setPhase("error");
      setAt(-1);
      setMessage(`Can't run: ${errors.length} issue${errors.length > 1 ? "s" : ""} to fix. ${errors.map((e) => e.text).join(" ")}`);
      return;
    }
    setPhase("running");
    setMessage("Simulation running. Passing a sample payload through each step.");
    const steps = nodes.map((_, i) => ({ at: i * STEP_MS, fn: () => setAt(i) }));
    steps.push({
      at: nodes.length * STEP_MS,
      fn: () => {
        setAt(nodes.length);
        setPhase("done");
        setMessage(`Completed. ${nodes.length} steps ran with sample data${issues.length ? `; ${issues.length} design hint(s) remain` : ""}.`);
      },
    });
    run(steps);
  };

  const runState = (i: number): NodeRun => {
    if (phase === "error") return errors.some((e) => e.uid === nodes[i].uid) ? "error" : "idle";
    if (at < 0 || i > at) return "idle";
    return i === at && phase === "running" ? "running" : "done";
  };

  const status: DemoStatus = phase === "running" ? "running" : phase === "done" ? "done" : phase === "error" ? "error" : "idle";

  return (
    <DemoShell
      title="workflow-builder"
      status={status}
      statusLabel={phase === "error" ? "Invalid workflow" : nodes.length === 0 ? "Empty" : undefined}
      message={message}
      controls={
        <>
          <button type="button" className="pg-btn pg-btn--primary" onClick={simulate} disabled={locked || !nodes.length}>
            Run simulation
          </button>
          <button
            type="button"
            className="pg-btn"
            disabled={!nodes.length}
            onClick={() => {
              pendingFocus.current = ["palette-input"];
              edit([], "Canvas cleared. Add an Input step or load a preset.");
            }}
          >
            Clear
          </button>
        </>
      }
      toolbar={
        <div className="flex flex-wrap items-center gap-2">
          <span className="ai-kbd mr-2 text-mist">Presets</span>
          {workflowPresets.map((p) => (
            <button
              key={p.id}
              type="button"
              className="pg-btn pg-btn--sm"
              disabled={locked}
              onClick={() => edit(fromPreset(p.id), `${p.label} preset loaded with ${p.nodes.length} steps.`)}
            >
              {p.label}
            </button>
          ))}
        </div>
      }
    >
      <div ref={root} className="grid gap-4 p-4 md:p-6 lg:grid-cols-12">
        <section aria-labelledby="wf-palette-title" className="pg-card p-4 lg:col-span-3">
          <h4 id="wf-palette-title" className="ai-kbd text-mist">
            Add node
          </h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
            {paletteOrder.map((k) => (
              <li key={k}>
                <button
                  type="button"
                  className="pg-palette"
                  data-focus={`palette-${k}`}
                  onClick={() => add(k)}
                  disabled={locked}
                  aria-label={`Add ${nodeKinds[k].label} step`}
                >
                  <span className="pg-wf-icon pg-wf-icon--sm" data-kind={k}>
                    <NodeIcon kind={k} size={16} />
                  </span>
                  <span className="flex-1 text-left">{nodeKinds[k].label}</span>
                  <span className="text-mist" aria-hidden="true">
                    +
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 hidden text-[0.75rem] leading-snug text-mist lg:block">
            Drag cards to reorder, or use the arrow buttons on each card.
          </p>
        </section>

        <div className="grid min-w-0 gap-4 lg:col-span-9">
          <section aria-label="Workflow canvas" className="pg-card pg-canvas min-h-[236px] min-w-0 p-4">
            {nodes.length ? (
              <div className="pg-scroll md:pb-2">
                <WorkflowCanvas
                  nodes={nodes}
                  runState={runState}
                  issues={issues}
                  locked={locked}
                  onMove={move}
                  onRemove={remove}
                  onDrop={drop}
                />
              </div>
            ) : (
              <div className="pg-empty grid min-h-[200px] place-content-center text-center">
                <p className="text-[0.95rem] font-semibold text-white">Your canvas is empty</p>
                <p className="mx-auto mt-1 max-w-[34ch] text-[0.85rem] text-mist">
                  Start with an <b className="text-white">Input</b>, add the steps your process needs, and finish with an{" "}
                  <b className="text-white">Output</b>. Or load a preset above.
                </p>
              </div>
            )}
          </section>

          <section aria-labelledby="wf-checks-title" className="pg-card min-w-0 p-4">
            <div className="flex items-center justify-between gap-3">
              <h4 id="wf-checks-title" className="ai-kbd text-mist">
                Design checks
              </h4>
              <span className="mono text-[0.7rem] text-mist">
                {errors.length} errors · {issues.length - errors.length} hints
              </span>
            </div>
            {nodes.length === 0 ? (
              <p className="mt-2 text-[0.85rem] text-mist">Checks run as soon as you add a step.</p>
            ) : issues.length === 0 ? (
              <p className="pg-t-ok mt-2 flex items-center gap-2 text-[0.86rem]">
                <span className="pg-dot" aria-hidden="true" />
                No issues found. This flow is ready to simulate.
              </p>
            ) : (
              <ul className={`mt-2 grid gap-1.5 ${phase === "error" ? "pg-issues-alert" : ""}`}>
                {issues.map((x, i) => (
                  <li key={i} className={`flex gap-2 text-[0.84rem] leading-snug ${x.level === "error" ? "pg-t-err" : "pg-t-warn"}`}>
                    <span className="mono mt-0.5 flex-none text-[0.68rem] uppercase">{x.level === "error" ? "Error" : "Hint"}</span>
                    <span className="text-white/85">{x.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </DemoShell>
  );
}
