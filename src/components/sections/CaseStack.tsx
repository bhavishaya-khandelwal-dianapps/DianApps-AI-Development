"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/** Desktop-only: earlier cards recede as the next card slides over them. */
export function CaseStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      // Sticky elements report shifting rects, so measure from the (static) container
      // using each card's natural offset: card i recedes while card i+1 travels up to it.
      const cards = gsap.utils.toArray<HTMLElement>("[data-case]", root);
      const stickTop = () => parseFloat(getComputedStyle(cards[0]).top) || 0;
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        // offsetTop is unreliable on stuck elements; sum the static heights instead.
        const nextOffset = () => cards.slice(0, i + 1).reduce((h, c) => h + c.offsetHeight, 0);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: () => `top+=${nextOffset()} bottom`,
            end: () => `top+=${nextOffset()} top+=${stickTop()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        tl.to(card.querySelector("[data-case-inner]"), { scale: 0.93 }, 0).to(
          card.querySelector("[data-case-shade]"),
          { opacity: 0.6 },
          0,
        );
      });
      ScrollTrigger.refresh();
    });

    // Pointer tilt on product imagery (fine pointers only).
    const frames = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
    const offs = frames.map((el) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotateY: x * 10, rotateX: -y * 8, duration: 0.8, ease: "power3.out" });
      };
      const leave = () => gsap.to(el, { rotateY: -6, rotateX: 4, duration: 1.2, ease: "power3.out" });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      mm.revert();
      offs.forEach((f) => f());
    };
  }, []);

  return (
    <div ref={ref} className="grid gap-6 lg:gap-0">
      {children}
    </div>
  );
}
