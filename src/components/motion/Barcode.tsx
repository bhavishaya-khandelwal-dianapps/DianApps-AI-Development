"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * A block of fine vertical lines ("barcode" bar) whose tail tapers down to the
 * right. Lines grow upward left-to-right when the block scrolls into view.
 */
export function Barcode({ lines = 34, delay = 0, className = "" }: { lines?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: { each: 0.018, from: "start" },
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} aria-hidden="true" className={`flex h-full items-end gap-[3px] ${className}`}>
      {Array.from({ length: lines }, (_, k) => {
        const t = k / (lines - 1);
        // Flat top, then a soft fall-off over the last third.
        const h = t < 0.66 ? 1 : 1 - 0.55 * Math.pow((t - 0.66) / 0.34, 2);
        return (
          <span
            key={k}
            data-line
            className="block w-[2px] flex-1 origin-bottom rounded-t-[1px] bg-white"
            style={{ height: `${(h * 100).toFixed(1)}%`, opacity: 0.55 + 0.45 * (1 - t * 0.6) }}
          />
        );
      })}
    </div>
  );
}
