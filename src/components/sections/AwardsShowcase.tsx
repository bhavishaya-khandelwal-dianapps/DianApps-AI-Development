"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Badge = { src: string; w: number; h: number; alt: string };

/**
 * Badge wall: cards rise from depth on first view, float at rest, and tilt toward
 * the pointer with a following spotlight and a light sweep on hover.
 */
export function AwardsShowcase({ badges }: { badges: Badge[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const cards = gsap.utils.toArray<HTMLElement>("[data-badge]", root);
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 90,
        rotateX: -40,
        scale: 0.86,
        opacity: 0,
        duration: 1.3,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });
    }, root);

    const offs = cards.map((card) => {
      const tilt = card.querySelector<HTMLElement>("[data-tilt]")!;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        gsap.to(tilt, { rotateY: (x - 0.5) * 18, rotateX: (0.5 - y) * 14, duration: 0.6, ease: "power3.out" });
      };
      const leave = () => gsap.to(tilt, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1, 0.6)" });
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      return () => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      ctx.revert();
      offs.forEach((f) => f());
    };
  }, []);

  return (
    <ul ref={ref} className="grid grid-cols-2 gap-3 [perspective:1400px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {badges.map((b, i) => (
        <li key={b.src} data-badge className="group relative">
          <div
            data-tilt
            className="award-card relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[22px] border border-[var(--rule)] bg-white shadow-[0_1px_0_rgba(11,15,36,0.04)] transition-[box-shadow,border-color] duration-500 [transform-style:preserve-3d] group-hover:border-transparent group-hover:shadow-[0_40px_80px_-30px_rgba(30,58,138,0.45)]"
          >
            {/* Pointer-following spotlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(240,111,21,0.16), rgba(44,82,190,0.08) 45%, transparent 70%)",
              }}
            />
            {/* Light sweep */}
            <span aria-hidden="true" className="award-sweep pointer-events-none absolute inset-0" />
            <span aria-hidden="true" className="mono absolute left-4 top-4 text-[10px] tracking-[0.16em] text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="absolute right-4 top-4 h-2 w-2 bg-signal transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125" />
            <div
              className="award-float relative w-[72%] [transform:translateZ(40px)]"
              style={{ animationDelay: `${i * -0.7}s` }}
            >
              <Image
                src={b.src}
                alt={b.alt}
                width={b.w}
                height={b.h}
                sizes="(min-width: 1024px) 160px, 40vw"
                className="mx-auto h-auto max-h-[150px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(11,15,36,0.18)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-110"
              />
            </div>
            {/* Soft floor shadow */}
            <span aria-hidden="true" className="award-shadow absolute bottom-[12%] left-1/2 h-3 w-[46%] -translate-x-1/2 rounded-[50%] bg-ink/15 blur-md" style={{ animationDelay: `${i * -0.7}s` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
