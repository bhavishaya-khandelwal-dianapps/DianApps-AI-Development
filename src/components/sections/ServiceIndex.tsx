"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Service } from "@/content/home";
import { ArrowRight } from "@/components/ui/icons";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { previews } from "./ServicePreviews";

const CYCLE_MS = 6500;

/**
 * Service selector + live preview stage. Auto-advances while visible and idle;
 * pauses on hover/focus; never auto-advances under reduced motion.
 */
export function ServiceIndex({ items }: { items: Service[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const cur = items[active];
  const Preview = previews[cur.slug];
  const running = visible && !paused && !reduced;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(rootRef.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % items.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [running, active, items.length]);

  const select = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in step) select(active + step[e.key], true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(items.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div
        role="tablist"
        aria-label="Core services"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-white/12"
      >
        {items.map((s, i) => {
          const sel = i === active;
          return (
            <button
              key={s.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={sel}
              aria-controls={`${id}-panel`}
              tabIndex={sel ? 0 : -1}
              onClick={() => {
                select(i);
                if (window.matchMedia("(max-width: 1023px)").matches)
                  requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
              }}
              className={`group relative flex min-h-[48px] items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-left transition-colors duration-300 lg:rounded-none lg:border-b lg:border-white/12 lg:px-0 lg:py-5 ${
                sel ? "bg-white/[0.08] text-white lg:bg-transparent" : "bg-white/[0.03] text-white/60 hover:text-white lg:bg-transparent"
              }`}
            >
              <span className="mono hidden w-8 text-xs text-white/55 lg:inline">{String(i + 1).padStart(2, "0")}</span>
              <span
                className="h-2.5 w-2.5 flex-none transition-transform duration-500"
                style={{ background: s.color, transform: sel ? "rotate(45deg) scale(1.2)" : "none" }}
              />
              <span
                className={`text-[0.95rem] font-medium transition-all duration-500 ease-[var(--ease-expo)] lg:text-[1.35rem] lg:tracking-[-0.02em] ${
                  sel ? "lg:translate-x-1.5" : ""
                }`}
              >
                {s.name}
              </span>
              <ArrowRight
                size={16}
                className={`ml-auto hidden transition-all duration-500 lg:block ${sel ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
              />
              {/* Auto-advance progress */}
              {sel && !reduced && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5 lg:-bottom-px">
                  <span
                    key={active}
                    className="block h-full origin-left animate-[sv-progress_linear_forwards]"
                    style={{
                      background: s.color,
                      animationDuration: `${CYCLE_MS}ms`,
                      animationPlayState: running ? "running" : "paused",
                    }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-t${active}`}
        tabIndex={0}
        className="scroll-mt-28 lg:col-span-8"
        style={{ "--c": cur.color } as React.CSSProperties}
      >
        <div key={cur.slug} className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="sv-in">
            <p className="mono mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
              <span className="h-2 w-2" style={{ background: cur.color }} />
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} · {cur.short}
            </p>
            <h3 className="text-[clamp(1.9rem,3.2vw,3rem)] font-semibold leading-none tracking-[-0.035em]">{cur.name}</h3>
            <p className="mt-4 max-w-[40rem] text-[1.05rem] leading-relaxed text-white/72">{cur.description}</p>
          </div>
          <Link href={`/services/${cur.slug}`} className="link-arrow sv-in whitespace-nowrap text-white" style={{ animationDelay: "0.15s" }}>
            {cur.linkLabel}
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Preview stage */}
        <div className="relative mt-8 overflow-hidden rounded-[26px] border border-white/10 bg-ink-2/60 p-4 sm:p-6" aria-hidden="true">
          <div
            className="pointer-events-none absolute inset-0 transition-[background] duration-700"
            style={{
              background: `radial-gradient(70% 70% at 70% 30%, color-mix(in oklab, ${cur.color} 26%, transparent), transparent 70%), radial-gradient(40% 50% at 10% 100%, rgba(240,111,21,0.12), transparent 70%)`,
            }}
          />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(80%_80%_at_50%_40%,black,transparent)]" />
          <div className="relative max-[420px]:[zoom:0.5] min-[421px]:max-[767px]:[zoom:0.75]">
            <div key={cur.slug} className="h-[330px] min-w-[620px] sm:h-[340px]">
              <Preview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
