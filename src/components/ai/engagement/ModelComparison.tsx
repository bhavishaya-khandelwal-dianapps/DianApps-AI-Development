"use client";

import { useState } from "react";
import { criteria, models, type ModelId } from "@/content/ai/engagement";
import { TeamGlyph } from "./TeamGlyph";

/**
 * One real <table>. On desktop the selected model's column is emphasised; below
 * 768px only the selected column is shown, chosen with the segmented control.
 */
export function ModelComparison() {
  const [active, setActive] = useState<ModelId>("dedicated");

  return (
    <div>
      <div role="group" aria-label="Choose an engagement model to compare" className="ai-eng-seg">
        {models.map((m) => (
          <button key={m.id} type="button" aria-pressed={active === m.id} onClick={() => setActive(m.id)}>
            {m.name.split(" / ")[0]}
          </button>
        ))}
      </div>

      <div className="ai-card mt-5 overflow-hidden md:mt-0">
        <table className="ai-eng-table" data-active={active}>
          <caption className="sr-only">
            Comparison of AI engagement models: Fixed-Scope Project, Dedicated AI Team, and AI Pod / Staff Augmentation
          </caption>
          <thead>
            <tr>
              <th scope="col" className="ai-eng-corner">
                <span className="ai-kbd text-muted">Criteria</span>
              </th>
              {models.map((m) => (
                <th key={m.id} scope="col" data-model={m.id}>
                  <button
                    type="button"
                    aria-pressed={active === m.id}
                    onClick={() => setActive(m.id)}
                    className="ai-eng-head"
                  >
                    <TeamGlyph id={m.id} className="text-text" />
                    <span className="mt-4 block text-[1.15rem] font-semibold leading-snug tracking-[-0.01em]">{m.name}</span>
                    <span className="ai-kbd mt-2 block text-muted">{active === m.id ? "Selected" : "Compare"}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => (
              <tr key={c.key}>
                <th scope="row">
                  <span className="ai-kbd text-muted">{c.label}</span>
                </th>
                {models.map((m) => (
                  <td key={m.id} data-model={m.id}>
                    {m.values[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
