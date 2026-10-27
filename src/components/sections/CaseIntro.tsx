"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Props = {
  eyebrow: string;
  title: string;
  sub: string;
  image: { src: string; alt: string };
  /** Number of title words before the inline image slot. */
  splitAt?: number;
};

/**
 * Case-studies intro. A product shot opens inside the headline; on desktop the
 * block then pins while that shot grows to fill the screen and fades to ink,
 * handing off to the first case card. Mobile and reduced motion keep it inline.
 */
export function CaseIntro({ eyebrow, title, sub, image, splitAt = 2 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  const words = title.split(" ");
  const before = words.slice(0, splitAt).join(" ");
  const after = words.slice(splitAt).join(" ");

  useEffect(() => {
    const wrap = wrapRef.current!;
    const slot = slotRef.current!;
    const overlay = overlayRef.current!;
    const mm = gsap.matchMedia();

    // Inline slot opens from a sliver (all sizes).
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        [slot.querySelector("[data-slot-img]"), overlay],
        { clipPath: "inset(0% 50% 0% 50% round 999px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 999px)",
          duration: 1.2,
          ease: "expo.inOut",
          scrollTrigger: { trigger: wrap, start: "top 70%", once: true },
          // Hand shape control to border-radius once open, so growth stays a rounded rect.
          onComplete: () => gsap.set(overlay, { clearProps: "clipPath" }),
        },
      );
    });

    // Desktop: pin and grow the shot into a full-screen backdrop.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const rect = () => {
        const w = wrap.getBoundingClientRect();
        const s = slot.getBoundingClientRect();
        return { x: s.left - w.left, y: s.top - w.top, w: s.width, h: s.height, W: w.width, H: w.height };
      };
      // The overlay stands in for the inline image while this effect is active.
      const slotImg = slot.querySelector("[data-slot-img]");
      gsap.set(slotImg, { visibility: "hidden" });
      gsap.set(overlay, { autoAlpha: 1 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "+=80%",
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(
        overlay,
        { left: () => rect().x, top: () => rect().y, width: () => rect().w, height: () => rect().h, borderRadius: 40 },
        { left: 0, top: 0, width: () => rect().W, height: () => rect().H, borderRadius: 0, duration: 0.7, ease: "power2.inOut" },
        0,
      )
        .fromTo(gsap.utils.toArray("[data-intro-copy]", wrap), { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.05)
        .fromTo(shadeRef.current, { opacity: 0.15 }, { opacity: 1, duration: 0.3, ease: "power1.in" }, 0.6)
        .to(overlay, { autoAlpha: 0, duration: 0.1 }, 0.9);
      ScrollTrigger.refresh();
      return () => {
        gsap.set(overlay, { clearProps: "all" });
        gsap.set(slotImg, { clearProps: "visibility" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative lg:flex lg:items-end lg:motion-safe:h-[100svh] lg:motion-safe:pb-[12svh]">
      <div className="shell relative w-full">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <p data-intro-copy className="eyebrow mb-6 text-white/60">
              {eyebrow}
            </p>
            <h2 id="work-title" className="h2 !text-[clamp(2.3rem,5vw,4.75rem)]">
              <span data-intro-copy>{before}</span>{" "}
              <span ref={slotRef} className="relative mx-[0.08em] inline-block h-[0.78em] w-[2.3em] translate-y-[0.06em] align-baseline">
                <span data-slot-img className="absolute inset-0 overflow-hidden rounded-full">
                  <Image src={image.src} alt="" fill sizes="200px" className="object-cover" />
                </span>
              </span>{" "}
              <span data-intro-copy>{after}</span>
            </h2>
          </div>
          <p data-intro-copy className="lede self-end lg:col-span-3">
            {sub}
          </p>
        </div>
      </div>

      {/* Desktop overlay that grows out of the slot */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-0 z-20 hidden size-px overflow-hidden lg:block"
      >
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1023px) 1px, 100vw" className="object-cover" />
        <div ref={shadeRef} className="absolute inset-0 bg-ink opacity-0" />
      </div>
    </div>
  );
}
