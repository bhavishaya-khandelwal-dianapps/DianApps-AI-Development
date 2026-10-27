"use client";

import { useState } from "react";

/** Concentric "trust layers" around the product core; list and diagram stay in sync. */
export function TrustLayers({ pillars }: { pillars: string[] }) {
  const [hot, setHot] = useState<number | null>(null);
  const n = pillars.length;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-6" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          {pillars.map((p, i) => {
            const inset = 6 + i * 13.5;
            const size = 200 - inset * 2;
            const on = hot === i;
            return (
              <g key={p}>
                <rect
                  x={inset}
                  y={inset}
                  width={size}
                  height={size}
                  rx={size * 0.12}
                  fill={on ? "rgba(240,111,21,0.08)" : "none"}
                  stroke={on ? "#F06F15" : `rgba(255,255,255,${0.1 + (i / n) * 0.18})`}
                  strokeWidth={on ? 0.9 : 0.5}
                  style={{ transition: "stroke 0.4s, fill 0.4s" }}
                />
                <text
                  x={100}
                  y={inset + 7.5}
                  textAnchor="middle"
                  fontSize="4.2"
                  letterSpacing="0.6"
                  fontFamily="var(--font-mono)"
                  fill={on ? "#FF9A52" : "rgba(255,255,255,0.55)"}
                  style={{ transition: "fill 0.4s", textTransform: "uppercase" }}
                >
                  {p.toUpperCase()}
                </text>
              </g>
            );
          })}
          <rect x="91" y="91" width="18" height="18" rx="2" fill="#F06F15" />
          <rect x="91" y="91" width="18" height="18" rx="2" fill="none" stroke="#F06F15" className="motion-safe:animate-[ping-soft_2.6s_ease-out_infinite]" style={{ transformOrigin: "100px 100px" }} />
        </svg>
      </div>

      <ol className="grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-6">
        {pillars.map((p, i) => (
          <li
            key={p}
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onPointerLeave={() => setHot(null)}
            onFocus={() => setHot(i)}
            onBlur={() => setHot(null)}
            className="flex items-center gap-4 bg-ink-2 px-6 py-6 outline-none transition-colors duration-300 hover:bg-ink-3 focus-visible:bg-ink-3"
          >
            <span className={`mono text-xs transition-colors ${hot === i ? "text-signal" : "text-white/55"}`}>
              L{String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-lg font-semibold tracking-[-0.01em]">{p}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
