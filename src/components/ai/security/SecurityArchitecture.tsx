"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { domains, simulations, type DomainId, type StageId, type SimStep } from "@/content/ai/security";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { RequestPath, domainTone } from "./RequestPath";

type SimKind = keyof typeof simulations;
const STEP_MS = 750;

export function SecurityArchitecture() {
  const [domain, setDomain] = useState<DomainId>("design");
  const [control, setControl] = useState<string | null>(null);
  const [sim, setSim] = useState<{ kind: SimKind; idx: number } | null>(null);
  const reduced = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = domains.find((d) => d.id === domain)!;
  const script = sim ? simulations[sim.kind] : null;
  const running = !!(sim && script && sim.idx < script.steps.length - 1);

  // Advance the scripted run one stage at a time (state changes per step, not per frame).
  useEffect(() => {
    if (!sim || !running) return;
    const t = window.setTimeout(() => setSim((s) => (s ? { ...s, idx: s.idx + 1 } : s)), reduced ? 0 : STEP_MS);
    return () => window.clearTimeout(t);
  }, [sim, running, reduced]);

  const simOn = !!sim;
  const lit = useMemo(() => {
    if (simOn) return new Set<StageId>();
    const stages = control
      ? active.controls.find((c) => c.name === control)?.stages ?? []
      : active.controls.flatMap((c) => c.stages);
    return new Set<StageId>(stages);
  }, [active, control, simOn]);

  const simMap = useMemo(() => {
    if (!sim || !script) return null;
    return new Map<StageId, SimStep["status"]>(script.steps.slice(0, sim.idx + 1).map((s) => [s.stage, s.status]));
  }, [sim, script]);

  const selectDomain = (id: DomainId) => {
    setDomain(id);
    setControl(null);
    setSim(null);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = domains.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    selectDomain(domains[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Domains and controls */}
      <div className="lg:col-span-5">
        <div role="tablist" aria-label="Security domains" className="flex flex-wrap gap-1">
          {domains.map((d, i) => (
            <button
              key={d.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`sec-tab-${d.id}`}
              role="tab"
              type="button"
              aria-selected={d.id === domain}
              aria-controls={`sec-panel-${d.id}`}
              tabIndex={d.id === domain ? 0 : -1}
              onClick={() => selectDomain(d.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className="ai-tab flex-none whitespace-nowrap"
            >
              <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-[2px]" style={{ background: domainTone[d.id] }} />
              {d.title}
            </button>
          ))}
        </div>

        {domains.map((d) => (
          <div
            key={d.id}
            id={`sec-panel-${d.id}`}
            role="tabpanel"
            aria-labelledby={`sec-tab-${d.id}`}
            hidden={d.id !== domain}
            className="mt-8"
          >
            <h3 className="h3" style={{ color: domainTone[d.id] }}>
              {d.title}
            </h3>
            <p className="mt-3 text-mist">{d.summary}</p>
            <p className="ai-kbd mt-6 text-mist/80">Select a control to see where it acts</p>
            <ul className="mt-3 border-t border-white/10">
              {d.controls.map((c) => {
                const on = control === c.name;
                return (
                  <li key={c.name} className="border-b border-white/10">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setSim(null);
                        setControl(on ? null : c.name);
                      }}
                      className="ai-sec-control group"
                      style={{ ["--tone" as string]: domainTone[d.id] }}
                    >
                      <span className="ai-sec-tick" aria-hidden="true" />
                      <span>
                        <span className="block font-semibold text-white">{c.name}</span>
                        <span className="mt-1 block text-[0.9rem] leading-relaxed text-mist">{c.desc}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Architecture */}
      <div className="lg:col-span-7">
        <div className="ai-panel p-4 sm:p-7">
          <RequestPath activeDomain={domain} lit={lit} sim={simMap} current={sim && script ? script.steps[sim.idx].stage : null} />

          <div className="mt-6 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ai-kbd mr-1 text-mist">Simulate</span>
              {(Object.keys(simulations) as SimKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    if (running) return;
                    setControl(null);
                    setSim({ kind: k, idx: 0 });
                  }}
                  aria-disabled={running || undefined}
                  aria-pressed={sim?.kind === k}
                  className="ai-sec-simbtn"
                  data-kind={k}
                >
                  {simulations[k].label}
                </button>
              ))}
              {sim && !running ? (
                <button type="button" onClick={() => setSim(null)} className="ai-sec-simbtn" data-kind="reset">
                  Reset
                </button>
              ) : null}
            </div>
            <p className="mt-3 text-[0.8rem] text-mist/80">Simulated run. No external systems are called.</p>

            <div className="ai-code mt-4 min-h-[8.5rem] rounded-[var(--ai-radius-sm)] bg-black/30 p-4 text-[0.76rem]">
              {script ? (
                <p className="mb-2 break-words">
                  <span className="tok-c">input › </span>
                  <span className="tok-s">“{script.input}”</span>
                </p>
              ) : (
                <p className="tok-c">{"// Choose a simulation to trace a request through the controls."}</p>
              )}
              <ol role="log" aria-live="polite" aria-label="Simulation log" className="space-y-0.5">
                {script && sim
                  ? script.steps.slice(0, sim.idx + 1).map((s) => (
                      <li key={s.stage} className="ai-enter whitespace-pre-wrap">
                        <span className={s.status === "block" ? "text-[#ff8a7a]" : s.status === "skip" ? "tok-c" : "tok-f"}>
                          {s.status === "block" ? "BLOCK" : s.status === "skip" ? "SKIP " : "PASS "}
                        </span>{" "}
                        <span className="tok-n">{s.stage.padEnd(10, " ")}</span>
                        <span className="text-white/80">{s.log}</span>
                      </li>
                    ))
                  : null}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
