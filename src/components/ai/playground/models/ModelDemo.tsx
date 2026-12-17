"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { criteria, modelOptions, ratingsDisclaimer, scenarios, type ModelOption, type Weights } from "@/content/ai/playground";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { DemoShell, Segmented } from "../DemoShell";
import { ModelCompare } from "./ModelCompare";

function fit(o: ModelOption, w: Weights) {
  const total = criteria.reduce((s, c) => s + w[c.id], 0);
  if (!total) return 0;
  return Math.round((criteria.reduce((s, c) => s + w[c.id] * o.ratings[c.id], 0) / (total * 5)) * 100);
}

export function ModelDemo() {
  const reduced = useReducedMotion();
  const [weights, setWeights] = useState<Weights>(scenarios[0].weights);
  const [scenario, setScenario] = useState<string>(scenarios[0].id);
  const [compare, setCompare] = useState<string[]>(["frontier", "open-self"]);
  const [message, setMessage] = useState("Balanced priorities. Adjust weights or pick a scenario to re-rank.");

  const ranked = modelOptions
    .map((o) => ({ o, score: fit(o, weights) }))
    .sort((a, b) => b.score - a.score || a.o.label.localeCompare(b.o.label));
  const order = ranked.map((r) => r.o.id).join("|");
  const allZero = criteria.every((c) => weights[c.id] === 0);

  // FLIP: rows glide to their new rank (Web Animations API, no React state per frame).
  const rows = useRef(new Map<string, HTMLLIElement>());
  const prevTop = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    rows.current.forEach((el, id) => {
      const top = el.offsetTop;
      const before = prevTop.current.get(id);
      prevTop.current.set(id, top);
      if (reduced || before === undefined || before === top || typeof el.animate !== "function") return;
      el.animate([{ transform: `translateY(${before - top}px)` }, { transform: "none" }], {
        duration: 480,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      });
    });
  }, [order, reduced]);

  const announceTop = (w: Weights, prefix: string) => {
    const top = [...modelOptions].sort((a, b) => fit(b, w) - fit(a, w))[0];
    setMessage(`${prefix} Top fit: ${top.label} (${fit(top, w)}%).`);
  };

  const applyScenario = (id: string) => {
    const s = scenarios.find((x) => x.id === id)!;
    setScenario(id);
    setWeights(s.weights);
    announceTop(s.weights, `Scenario: ${s.label}.`);
  };

  const setWeight = (id: keyof Weights, v: number) => {
    const next = { ...weights, [id]: v };
    setWeights(next);
    setScenario("custom");
    if (criteria.every((c) => next[c.id] === 0)) setMessage("All weights are zero. Set at least one priority.");
    else announceTop(next, "Custom weights.");
  };

  const toggleCompare = (id: string) => {
    const label = modelOptions.find((o) => o.id === id)!.label;
    if (compare.includes(id)) {
      setCompare(compare.filter((x) => x !== id));
      setMessage(`${label} removed from comparison.`);
    } else {
      const next = [...compare, id].slice(-2);
      setCompare(next);
      setMessage(`${label} added to comparison.`);
    }
  };

  const selected = compare.map((id) => modelOptions.find((o) => o.id === id)!);

  return (
    <DemoShell
      title="model-intelligence"
      status="idle"
      statusLabel={scenario === "custom" ? "Custom weights" : scenarios.find((s) => s.id === scenario)!.label}
      message={message}
      controls={
        <button type="button" className="pg-btn" onClick={() => applyScenario("balanced")} disabled={scenario === "balanced"}>
          Reset weights
        </button>
      }
      toolbar={
        <Segmented
          legend="Scenario"
          name="model-scenario"
          options={scenarios.map((s) => ({ id: s.id, label: s.label }))}
          value={scenario}
          onChange={applyScenario}
        />
      }
    >
      <div className="grid gap-4 p-4 md:p-6">
        <p className="pg-disclaimer">
          <span className="ai-kbd mr-2">Note</span>
          {ratingsDisclaimer}
        </p>

        <div className="grid gap-4 lg:grid-cols-12">
          <section aria-labelledby="mdl-weights-title" className="pg-card p-4 lg:col-span-4">
            <h4 id="mdl-weights-title" className="ai-kbd text-mist">
              Your priorities (0–5)
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {criteria.map((c) => (
                <div key={c.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor={`w-${c.id}`} className="text-[0.86rem] font-semibold text-white">
                      {c.label}
                    </label>
                    <span className="mono text-[0.78rem] text-cyan" aria-hidden="true">
                      {weights[c.id]}
                    </span>
                  </div>
                  <input
                    id={`w-${c.id}`}
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={weights[c.id]}
                    onChange={(e) => setWeight(c.id, Number(e.target.value))}
                    aria-valuetext={`${weights[c.id]} of 5`}
                    aria-describedby={`w-${c.id}-hint`}
                    className="pg-range"
                    style={{ ["--v" as string]: `${weights[c.id] * 20}%` }}
                  />
                  <p id={`w-${c.id}-hint`} className="text-[0.72rem] text-mist">
                    {c.hint}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="mdl-rank-title" className="pg-card p-4 lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 id="mdl-rank-title" className="ai-kbd text-mist">
                Ranked by fit
              </h4>
              <span className="mono text-[0.7rem] text-mist">Compare: pick two</span>
            </div>
            {allZero ? (
              <p className="pg-empty mt-3 text-[0.86rem] text-mist">
                Every weight is zero, so nothing can be ranked. Raise at least one priority.
              </p>
            ) : null}
            <ol className="mt-3 grid gap-2">
              {ranked.map(({ o, score }, i) => {
                const on = compare.includes(o.id);
                return (
                  <li
                    key={o.id}
                    ref={(el) => {
                      if (el) rows.current.set(o.id, el);
                      else rows.current.delete(o.id);
                    }}
                    className="pg-rank"
                    data-on={on}
                  >
                    <span className="mono w-6 flex-none text-[0.78rem] text-mist">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="text-[0.92rem] font-semibold text-white">{o.label}</p>
                        <p className="mono text-[0.8rem] text-white">
                          {score}
                          <span className="text-mist">% fit</span>
                        </p>
                      </div>
                      <p className="text-[0.74rem] text-mist">{o.kind}</p>
                      <div className="pg-bar mt-1.5" aria-hidden="true">
                        <i style={{ width: `${score}%` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="pg-btn pg-btn--sm flex-none"
                      aria-pressed={on}
                      onClick={() => toggleCompare(o.id)}
                      aria-label={`Compare ${o.label}`}
                    >
                      {on ? "Comparing" : "Compare"}
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <section aria-labelledby="mdl-compare-title" className="pg-card p-4 md:p-5">
          <h4 id="mdl-compare-title" className="ai-kbd mb-4 text-mist">
            Side-by-side comparison
          </h4>
          <ModelCompare options={selected} />
        </section>
      </div>
    </DemoShell>
  );
}
