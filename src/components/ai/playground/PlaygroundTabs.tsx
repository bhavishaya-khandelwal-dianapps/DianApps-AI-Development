"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { DemoId } from "@/content/ai/playground";
import { useInView } from "../shared/useInView";
import { DemoSkeleton } from "./DemoShell";

/** Reserved heights so the skeleton → demo swap does not shift the layout. */
const sizes: Record<DemoId, string> = {
  rag: "min-h-[1880px] md:min-h-[1080px] lg:min-h-[800px]",
  agents: "min-h-[1320px] md:min-h-[1040px] lg:min-h-[720px]",
  workflow: "min-h-[1560px] md:min-h-[760px] lg:min-h-[740px]",
  models: "min-h-[2860px] md:min-h-[1740px] lg:min-h-[1370px]",
};

const skeleton = (id: DemoId) => {
  function Loading() {
    return <DemoSkeleton className={sizes[id]} />;
  }
  return Loading;
};

// Each demo is its own chunk, loaded only when its tab is active and the section is near the viewport.
const panels: Record<DemoId, React.ComponentType> = {
  rag: dynamic(() => import("./rag/RagDemo").then((m) => m.RagDemo), { ssr: false, loading: skeleton("rag") }),
  agents: dynamic(() => import("./agents/AgentDemo").then((m) => m.AgentDemo), { ssr: false, loading: skeleton("agents") }),
  workflow: dynamic(() => import("./workflow/WorkflowDemo").then((m) => m.WorkflowDemo), {
    ssr: false,
    loading: skeleton("workflow"),
  }),
  models: dynamic(() => import("./models/ModelDemo").then((m) => m.ModelDemo), { ssr: false, loading: skeleton("models") }),
};

type Props = {
  tabs: { id: DemoId; label: string }[];
  /** Server-rendered descriptions, one per tab (kept in the HTML for SEO). */
  intros: React.ReactNode[];
};

export function PlaygroundTabs({ tabs, intros }: Props) {
  const [active, setActive] = useState(0);
  const [zone, near] = useInView<HTMLDivElement>({ rootMargin: "400px", once: true });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    const el = tabRefs.current[n];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(tabs.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div ref={zone}>
      <div className="ai-scroll-x -mx-[var(--gutter)] px-[var(--gutter)] md:mx-0 md:px-0" data-reveal>
        <div role="tablist" aria-label="AI engineering demos" className="pg-tablist" onKeyDown={onKeyDown}>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pg-tab-${t.id}`}
              aria-controls={`pg-panel-${t.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              className="ai-tab flex flex-none items-center gap-2"
              onClick={() => setActive(i)}
            >
              <span className="mono text-[0.7rem] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 md:mt-10">
        {tabs.map((t, i) => {
          const Demo = panels[t.id];
          const on = i === active;
          return (
            <div
              key={t.id}
              role="tabpanel"
              id={`pg-panel-${t.id}`}
              aria-labelledby={`pg-tab-${t.id}`}
              hidden={!on}
              tabIndex={0}
              className="pg-panel"
            >
              {intros[i]}
              <div className={sizes[t.id]}>{on && near ? <Demo /> : <DemoSkeleton className={sizes[t.id]} />}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
