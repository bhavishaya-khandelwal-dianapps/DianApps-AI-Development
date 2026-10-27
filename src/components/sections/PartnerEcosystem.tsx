"use client";

import Image from "next/image";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Partner } from "@/content/home";
import { LogoMark } from "@/components/ui/Logo";
import { Plus } from "@/components/ui/icons";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Brand tints used for glows and beams (logos keep their own colours).
const TINT: Record<string, string> = {
  claude: "#D97757",
  aws: "#FF9900",
  openai: "#10A37F",
  salesforce: "#00A1E0",
};

// Hexagonal orbit for six offerings, in % of the stage.
const R = 38;
const NODES = Array.from({ length: 6 }, (_, i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
});

const CYCLE_MS = 3200;

export function PartnerEcosystem({ items }: { items: Partner[] }) {
  const [active, setActive] = useState(0);
  const [hot, setHot] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const id = useId();
  const cur = items[active];
  const tint = TINT[cur.id] ?? "#F06F15";

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(rootRef.current!);
    return () => io.disconnect();
  }, []);

  // Sliding indicator under the active partner tab.
  useLayoutEffect(() => {
    const measure = () => {
      const t = tabs.current[active];
      const bar = barRef.current;
      if (!t || !bar) return;
      setPill({ left: t.offsetLeft, top: t.offsetTop, width: t.offsetWidth, height: t.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Gently step through offerings while idle and in view.
  useEffect(() => {
    if (!visible || paused || reduced) return;
    const t = window.setTimeout(() => setHot((h) => (h + 1) % cur.offerings.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [visible, paused, reduced, hot, cur.offerings.length]);

  const pick = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    setHot(0);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in step) pick(active + step[e.key], true);
    else if (e.key === "Home") pick(0, true);
    else if (e.key === "End") pick(items.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      style={{ "--tint": tint } as React.CSSProperties}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      {/* Partner switcher */}
      <div className="mb-12 lg:mb-16">
        <div
          ref={barRef}
          role="tablist"
          aria-label="AI partnerships"
          onKeyDown={onKey}
          className="relative grid grid-cols-2 gap-1 rounded-3xl border border-white/10 bg-white/[0.04] p-1.5 sm:inline-flex sm:rounded-full"
        >
          <span
            aria-hidden="true"
            className="absolute rounded-full transition-all duration-500 ease-[var(--ease-expo)]"
            style={{
              left: pill.left,
              top: pill.top,
              width: pill.width,
              height: pill.height,
              background: `color-mix(in oklab, ${tint} 22%, transparent)`,
              boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${tint} 70%, transparent), 0 10px 40px -10px ${tint}`,
            }}
          />
          {items.map((p, i) => {
            const sel = i === active;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={sel}
                aria-controls={`${id}-panel`}
                tabIndex={sel ? 0 : -1}
                onClick={() => pick(i)}
                className={`relative z-10 flex flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:flex-none sm:px-5 ${
                  sel ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white">
                  <Image src={p.logo} alt="" width={18} height={18} className="h-4 w-auto" />
                </span>
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-t${active}`} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Constellation */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px] lg:col-span-6 lg:max-w-none" aria-hidden="true">
          <div
            className="absolute inset-[18%] rounded-full blur-[70px] transition-[background] duration-700"
            style={{ background: `color-mix(in oklab, ${tint} 35%, transparent)` }}
          />
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
            <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.25" />
            <circle
              cx="50"
              cy="50"
              r={R + 6}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.25"
              strokeDasharray="0.6 2"
              className="origin-center motion-safe:animate-[spin_60s_linear_infinite]"
            />
            <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.25" />
            {NODES.map((n, i) => {
              const on = i === hot;
              return (
                <g key={`${cur.id}-${i}`}>
                  <line x1="50" y1="50" x2={n.x} y2={n.y} stroke={on ? tint : "rgba(255,255,255,0.12)"} strokeWidth={on ? 0.5 : 0.3} style={{ transition: "stroke 0.4s" }} />
                  <line
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    stroke={tint}
                    strokeWidth={on ? 0.9 : 0.5}
                    strokeDasharray="1.5 6"
                    strokeLinecap="round"
                    opacity={on ? 1 : 0.45}
                    className="motion-safe:animate-[beam_1.6s_linear_infinite]"
                    style={{ animationDelay: `${i * -0.27}s` }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Core with docked partner badge */}
          <div className="absolute left-1/2 top-1/2 grid h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[26%] border border-white/10 bg-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
            <LogoMark className="h-[42%] w-auto" />
            <span className="absolute inset-0 rounded-[26%] border motion-safe:animate-[ping-soft_2.6s_var(--ease-expo)_infinite]" style={{ borderColor: tint }} />
            <span
              key={cur.id}
              className="sv-pop absolute -right-[22%] -top-[22%] grid h-[52%] w-[52%] place-items-center rounded-[30%] bg-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] ring-4"
              style={{ "--tw-ring-color": `color-mix(in oklab, ${tint} 55%, transparent)` } as React.CSSProperties}
            >
              <Image src={cur.logo} alt="" width={40} height={40} className="h-[58%] w-auto" />
            </span>
          </div>

          {/* Offering nodes */}
          {NODES.map((n, i) => {
            const on = i === hot;
            const o = cur.offerings[i];
            return (
              <button
                key={`${cur.id}-${i}`}
                type="button"
                tabIndex={-1}
                onPointerEnter={() => setHot(i)}
                onClick={() => setHot(i)}
                className="sv-pop absolute w-[28%] -translate-x-1/2 -translate-y-1/2 text-left"
                style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${0.1 + i * 0.07}s` }}
              >
                <span
                  className={`block rounded-2xl border px-3 py-2.5 backdrop-blur-sm transition-all duration-500 ease-[var(--ease-expo)] ${
                    on ? "scale-105 bg-ink-2" : "border-white/10 bg-ink-2/70 hover:bg-ink-2"
                  }`}
                  style={on ? { borderColor: tint, boxShadow: `0 18px 50px -14px ${tint}` } : undefined}
                >
                  <span className="mono block text-[10px]" style={{ color: on ? tint : "rgba(255,255,255,0.5)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 line-clamp-2 hidden text-[11.5px] font-medium leading-snug text-white/90 sm:block">{o.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <div className="lg:col-span-6">
          <div key={cur.id} className="sv-in">
            <p className="mono mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
              <span className="h-2 w-2" style={{ background: tint }} />
              {cur.tab}
            </p>
            <h3 className="h3 max-w-[30ch] !text-[clamp(1.6rem,2.5vw,2.35rem)]">{cur.title}</h3>
            <p className="lede mt-5 max-w-[40rem]">{cur.sub}</p>
          </div>

          <ul className="mt-9 border-t border-white/10">
            {cur.offerings.map((o, i) => {
              const on = i === hot;
              return (
                <li key={`${cur.id}-${o.title}`} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setHot(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}
                    onFocus={() => setHot(i)}
                    className="flex w-full items-center gap-4 py-4 text-left"
                  >
                    <span className="mono w-6 text-xs transition-colors" style={{ color: on ? tint : "rgba(255,255,255,0.5)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-[1.05rem] font-semibold tracking-[-0.01em] transition-colors ${on ? "text-white" : "text-white/70"}`}>{o.title}</span>
                    <span
                      className="grid h-7 w-7 flex-none place-items-center rounded-full border transition-all duration-500"
                      style={on ? { background: tint, borderColor: tint, transform: "rotate(45deg)" } : { borderColor: "rgba(255,255,255,0.2)" }}
                    >
                      <Plus size={12} />
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-expo)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden pl-10 pr-12 text-[0.98rem] leading-relaxed text-white/65">
                      <span className="block pb-5">{o.text}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
