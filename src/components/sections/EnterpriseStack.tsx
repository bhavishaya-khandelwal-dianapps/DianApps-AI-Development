"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Layer = { title: string; items: string[] };

const TINTS = ["#F06F15", "#8EA6FF", "#38D3C3"];

/**
 * Isometric architecture: AI Data Infrastructure at the base, Multimodal AI in the
 * middle, Agentic AI on top. Layers separate as the section scrolls into view;
 * hovering or focusing a capability column highlights its layer.
 */
export function EnterpriseStack({ layers }: { layers: Layer[] }) {
  const [hot, setHot] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const planes = gsap.utils.toArray<HTMLElement>("[data-plane]", stageRef.current!);
    const place = (gap: number) => planes.forEach((p, i) => gsap.set(p, { z: (planes.length - 1 - i) * gap }));
    if (prefersReducedMotion()) {
      place(90);
      return;
    }
    place(18);
    const ctx = gsap.context(() => {
      planes.forEach((p, i) => {
        gsap.to(p, {
          z: (planes.length - 1 - i) * 95,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top 75%", end: "center 45%", scrub: 0.6 },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="grid items-center gap-14 lg:grid-cols-12">
      <div className="relative mx-auto aspect-square w-full max-w-[560px] lg:col-span-6 lg:max-w-none" aria-hidden="true">
        <div className="absolute inset-0 [perspective:1800px]">
          <div
            ref={stageRef}
            className="absolute left-1/2 top-[64%] h-[54%] w-[54%] [transform-style:preserve-3d]"
            style={{ transform: "translate(-50%,-50%) rotateX(58deg) rotateZ(-42deg)" }}
          >
            {layers.map((l, i) => {
              const on = hot === null || hot === i;
              return (
                <div
                  key={l.title}
                  data-plane
                  className="absolute inset-0 rounded-[18px] border transition-[border-color,background-color,opacity] duration-500 [transform-style:preserve-3d]"
                  style={{
                    borderColor: on ? `${TINTS[i]}aa` : "rgb(255 255 255 / 0.12)",
                    opacity: on ? 1 : 0.45,
                    backgroundImage: `linear-gradient(135deg, ${TINTS[i]}${on ? "26" : "0d"}, rgba(12,17,48,0.75)), linear-gradient(to right, rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.06) 1px, transparent 1px)`,
                    backgroundSize: "100% 100%, 12.5% 12.5%, 12.5% 12.5%",
                  }}
                >
                  <span className="mono absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.16em] text-white/70">
                    L{layers.length - i} · {l.title}
                  </span>
                  {/* Nodes on each plane */}
                  {[0, 1, 2].map((k) => (
                    <span
                      key={k}
                      className="absolute h-[9%] w-[9%] rounded-[3px]"
                      style={{
                        left: `${22 + k * 24}%`,
                        top: `${30 + ((k + i) % 2) * 22}%`,
                        background: i === 0 && k === 2 ? "#F06F15" : TINTS[i],
                        opacity: on ? 0.95 : 0.4,
                        boxShadow: on ? `0 0 24px ${TINTS[i]}` : "none",
                      }}
                    />
                  ))}
                </div>
              );
            })}
            {/* Data pulses travelling up through the stack */}
            {[18, 46, 70].map((left, k) => (
              <span
                key={left}
                className="absolute h-[3%] w-[3%] rounded-full bg-white motion-safe:animate-[rise_3.2s_linear_infinite]"
                style={{ left: `${left}%`, top: `${40 + k * 10}%`, animationDelay: `${k * 1.05}s`, boxShadow: "0 0 18px #8EA6FF" }}
              />
            ))}
          </div>
        </div>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
        {layers.map((l, i) => (
          <li
            key={l.title}
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onPointerLeave={() => setHot(null)}
            onFocus={() => setHot(i)}
            onBlur={() => setHot(null)}
            className="group bg-ink-2 p-7 outline-none transition-colors duration-300 hover:bg-ink-3 focus-visible:bg-ink-3 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-8"
          >
            <h3 className="flex items-center gap-3 text-xl font-semibold tracking-[-0.01em]">
              <span className="h-2.5 w-2.5" style={{ background: TINTS[i] }} />
              {l.title}
            </h3>
            <ul className="mt-5 space-y-2.5 text-white/70 lg:mt-0">
              {l.items.map((it) => (
                <li key={it} className="flex items-baseline gap-3">
                  <span className="mono text-[10px] text-white/55">→</span>
                  {it}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
