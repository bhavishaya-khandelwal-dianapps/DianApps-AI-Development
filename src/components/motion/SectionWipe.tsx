"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const BARS = 16;

/**
 * "Funnel" transition between two sections. The band starts as a solid
 * continuation of the outgoing section, then slices into horizontal bars that
 * narrow into a V (lowest bars first) to reveal the incoming colour. Scrubbed,
 * so it reverses on scroll-up. Hidden entirely under reduced motion.
 */
export function SectionWipe({ from, to }: { from: string; to: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const bars = gsap.utils.toArray<HTMLElement>("[data-bar]", root);
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        // The V is still closing while the band is on screen, so the band
        // never sits there as an empty strip above the next heading.
        scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 15%", scrub: 0.5 },
      });
      bars.forEach((bar, i) => {
        // Bottom bars go first, top bars last → the V shape.
        const start = (1 - i / BARS) * 0.45;
        tl.fromTo(bar, { scaleX: 1, scaleY: 1 }, { scaleX: 0, scaleY: 0.18, duration: 0.55 }, start);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="section-wipe relative flex flex-col motion-reduce:hidden"
      style={{ background: to }}
    >
      {/* Bars overlap by 1px so fractional heights never leave hairline seams */}
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} data-bar className="-mb-px block flex-1 origin-center last:mb-0" style={{ background: from }} />
      ))}
    </div>
  );
}
