"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Hero backdrop: warm black with DianApps orange light rising from the lower
 * right (roughly 70% black / 30% orange). The light drifts slowly and lifts
 * as the hero scrolls; in the pinned desktop sequence LaptopHero drives that
 * lift via `--glow` instead.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(el.querySelector("[data-blobs]"), {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="hero-backdrop grain pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      {/* One continuous light field (no blurred shapes), so the orange falls off smoothly */}
      <div data-blobs className="hero-blobs absolute inset-0">
        <div className="hero-light absolute -inset-[12%] motion-safe:animate-[light-drift_26s_ease-in-out_infinite]" />
      </div>
      {/* Keep the copy column dark and legible; melt into the next section */}
      <div className="hero-veil absolute inset-0" />
    </div>
  );
}
