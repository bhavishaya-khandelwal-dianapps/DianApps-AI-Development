"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { capabilities } from "@/content/ai/speed";
import { Editor } from "./Editor";

const PANEL_ID = "sp-panel";

/**
 * Five AI-assisted engineering capabilities as WAI-ARIA tabs (vertical list on
 * desktop, scrollable row on phones) driving one editor mockup.
 */
export function CapabilityTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cap = capabilities[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = capabilities.length;
    const moves: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = (moves[e.key] + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-4">
        <p className="ai-kbd mb-4 text-[var(--fg-muted)]">Five capabilities · select one</p>
        <div
          role="tablist"
          aria-label="AI-assisted engineering capabilities"
          aria-orientation="vertical"
          className="sp-tablist ai-scroll-x"
        >
          {capabilities.map((c, i) => {
            const selected = i === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`sp-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={PANEL_ID}
                aria-labelledby={`sp-tab-${c.id}-name`}
                tabIndex={selected ? 0 : -1}
                className="sp-tab"
                onClick={() => setActive(i)}
                onKeyDown={onKey}
              >
                <span className="sp-tab__n mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span id={`sp-tab-${c.id}-name`} className="sp-tab__name">
                    {c.name}
                  </span>
                  <span className="sp-tab__short">
                    <span>{c.short}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={PANEL_ID}
        role="tabpanel"
        aria-labelledby={`sp-tab-${cap.id}`}
        tabIndex={0}
        className="min-w-0 lg:col-span-8"
      >
        <p className="mb-4 text-[0.95rem] leading-relaxed text-[var(--fg-muted)] lg:hidden">{cap.short}</p>
        <Editor key={cap.id} cap={cap} />
        <div className="sp-human mt-4">
          <span className="ai-kbd shrink-0 text-[var(--color-text)]">Engineer in control</span>
          <p className="text-[0.92rem] leading-relaxed text-[var(--fg-muted)]">{cap.human}</p>
        </div>
      </div>
    </div>
  );
}
