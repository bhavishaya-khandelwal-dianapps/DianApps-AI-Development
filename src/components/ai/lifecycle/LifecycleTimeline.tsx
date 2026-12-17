"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { lifecycleCopy, stages } from "@/content/ai/lifecycle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { LifecycleDiagram } from "./LifecycleDiagram";

const DESKTOP = "(min-width: 1024px)";
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Section 07 island. Desktop with motion: stages scroll past a sticky
 * architecture diagram that assembles stage by stage (IntersectionObserver,
 * no pinning). Mobile / reduced motion / SSR: a plain vertical stepper with
 * the complete diagram after it.
 */
export function LifecycleTimeline() {
  const reduced = useReducedMotion();
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  const scrollMode = desktop && !reduced;
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!scrollMode) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = items.current.indexOf(e.target as HTMLElement);
          if (i >= 0) setActive(i);
        }
      },
      // A thin band around 45% of the viewport decides the current stage
      { rootMargin: "-42% 0px -52% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [scrollMode]);

  const stateOf = (i: number) => (!scrollMode ? undefined : i < active ? "past" : i === active ? "current" : "future");
  const current = stages[active];

  return (
    <div className="lc-root grid gap-12 lg:grid-cols-12 lg:gap-10" data-mode={scrollMode ? "scroll" : "static"}>
      <ol className="lc-stages lg:col-span-7 lg:col-start-6 lg:row-start-1">
        {stages.map((s, i) => (
          <li
            key={s.n}
            ref={(el) => {
              items.current[i] = el;
            }}
            className="lc-stage"
            data-state={stateOf(i)}
            aria-current={scrollMode && i === active ? "step" : undefined}
          >
            <span className="lc-rail" aria-hidden="true" />
            <span className="lc-num ai-kbd" aria-hidden="true">
              {String(s.n).padStart(2, "0")}
            </span>
            <div className="lc-body">
              <p className="ai-kbd text-mist">Stage {String(s.n).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em]">
                {s.name}
              </h3>
              <p className="mt-3 max-w-[38rem] text-[1rem] leading-relaxed text-white/80">{s.description}</p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="ai-kbd mb-3 text-cyan">Activities</p>
                  <ul className="lc-list">
                    {s.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="ai-kbd mb-3 text-cyan">Technical components</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {s.components.map((c) => (
                      <li key={c} className="ai-chip text-white/85">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 text-[0.9rem] leading-relaxed text-white/85">
                <span className="ai-kbd mr-2 text-violet-300">Deliverables</span>
                {s.deliverables.join(" • ")}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <aside className="lg:col-span-5 lg:col-start-1 lg:row-start-1" aria-label={lifecycleCopy.diagramLabel}>
        <div className="lc-sticky">
          <div className="ai-panel p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="ai-kbd text-mist">{lifecycleCopy.diagramLabel}</p>
              <p className="ai-kbd text-cyan" aria-hidden="true">
                {scrollMode ? `${active + 1} / ${stages.length}` : "Complete"}
              </p>
            </div>
            <LifecycleDiagram stateOf={(n) => stateOf(n - 1)} />
            {scrollMode ? (
              <div className="mt-5 border-t border-white/10 pt-4" aria-live="polite">
                <p className="ai-kbd text-mist">
                  Stage {String(current.n).padStart(2, "0")} deliverables
                </p>
                <ul key={current.n} className="ai-enter mt-3 flex flex-wrap gap-1.5">
                  {current.deliverables.map((d) => (
                    <li key={d} className="ai-chip !bg-white/[0.06] text-white">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}
