"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Hero backdrop: soft brand-coloured light drifting behind vertical fluted
 * glass. The palette shifts as the hero scrolls away (scrubbed, reversible).
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(el.querySelector("[data-blobs]"), {
        filter: "hue-rotate(-38deg) saturate(1.25)",
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      {/* Drifting light */}
      <div data-blobs className="absolute inset-0">
        <span className="hero-blob left-[38%] top-[-18%] h-[70vmax] w-[70vmax] bg-[#3A64E0] motion-safe:animate-[blob-a_22s_ease-in-out_infinite]" />
        <span className="hero-blob left-[62%] top-[30%] h-[52vmax] w-[52vmax] bg-[#6C4BEA] opacity-85 motion-safe:animate-[blob-b_26s_ease-in-out_infinite]" />
        <span className="hero-blob left-[70%] top-[62%] h-[34vmax] w-[34vmax] bg-[#F06F15] opacity-60 motion-safe:animate-[blob-c_19s_ease-in-out_infinite]" />
        <span className="hero-blob left-[-10%] top-[40%] h-[46vmax] w-[46vmax] bg-[#1E3A8A] opacity-80 motion-safe:animate-[blob-b_30s_ease-in-out_infinite_reverse]" />
      </div>
      {/* Fluted glass */}
      <div className="fluted absolute inset-0" />
      {/* Keep copy legible and blend into the next section */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,8,22,0.78)_0%,rgba(6,8,22,0.35)_42%,rgba(6,8,22,0)_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
