"use client";

import { useEffect, useId, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";

type Props = {
  eyebrow: string;
  title: string;
  sub: string;
};

/**
 * Case-studies intro: a centred statement over a glowing horizon arc; the
 * case cards follow directly.
 * The title's first sentence is bright, the rest muted.
 */
export function CaseIntro({ eyebrow, title, sub }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [first, ...rest] = title.split(/(?<=\.)\s+/);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        wrap.querySelector("[data-arc]"),
        { autoAlpha: 0, scale: 0.9 },
        { autoAlpha: 1, scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: wrap, start: "top 75%", once: true } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapRef} className="shell relative">
      <div className="relative isolate overflow-hidden pb-[clamp(100px,13vw,180px)] pt-[clamp(8px,2vw,24px)] text-center">
        <HorizonArc />

        <p className="eyebrow mb-6 inline-flex text-white/60">{eyebrow}</p>
        <h2 id="work-title" className="mx-auto max-w-[24ch] text-balance text-[clamp(2.3rem,5vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-white">
          <span className="block">{first}</span> <span className="block text-white/45">{rest.join(" ")}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/65">{sub}</p>
        <div className="mt-9 flex justify-center">
          <ButtonLink href="/work" className="btn-sm">View all work</ButtonLink>
        </div>
      </div>

    </div>
  );
}

// Arc: the lower rim of a large circle, tips at y=120, lowest point y=400
const ARC = "M-33 120 A1100 1100 0 0 0 1433 120";

/**
 * Glowing horizon behind the heading: a thin white rim, brightest on its
 * lower flanks and fading at the centre and tips, with layered blur glow and
 * a spray of light dust just inside the curve.
 */
function HorizonArc() {
  const id = useId().replace(/:/g, "");
  return (
    <svg data-arc aria-hidden="true" className="work-arc" viewBox="0 0 1400 440" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <defs>
        {/* Brightness along the curve */}
        <linearGradient id={`${id}-lit`} x1="0" x2="1400" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.1" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.24" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.58" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.76" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="0.9" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* Faint rim that keeps the centre continuous and tapers to nothing at the tips */}
        <linearGradient id={`${id}-thin`} x1="0" x2="1400" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.1" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.9" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-warm`} x1="0" x2="1400" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.12" stopColor="#f06f15" stopOpacity="0" />
          <stop offset="0.28" stopColor="#f06f15" stopOpacity="1" />
          <stop offset="0.42" stopColor="#f06f15" stopOpacity="0" />
          <stop offset="0.58" stopColor="#f06f15" stopOpacity="0" />
          <stop offset="0.72" stopColor="#f06f15" stopOpacity="1" />
          <stop offset="0.88" stopColor="#f06f15" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-b1`} filterUnits="userSpaceOnUse" x="-300" y="-200" width="2000" height="800">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={`${id}-b2`} filterUnits="userSpaceOnUse" x="-300" y="-200" width="2000" height="800">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`${id}-b3`} filterUnits="userSpaceOnUse" x="-300" y="-200" width="2000" height="800">
          <feGaussianBlur stdDeviation="40" />
        </filter>
        {/* Fine dust: high-frequency noise thresholded into sparse specks */}
        <filter id={`${id}-dust`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 16 -10.4" />
        </filter>
        {/* Dust lives in a soft band just inside the rim */}
        <mask id={`${id}-band`} maskUnits="userSpaceOnUse" x="-200" y="0" width="1800" height="460">
          <path d={ARC} transform="translate(0 -22)" fill="none" stroke={`url(#${id}-lit)`} strokeWidth="46" filter={`url(#${id}-b2)`} />
        </mask>
      </defs>

      {/* Wide atmospheric haze with a hint of DianApps orange */}
      <path d={ARC} fill="none" stroke={`url(#${id}-lit)`} strokeOpacity="0.5" strokeWidth="60" filter={`url(#${id}-b3)`} transform="translate(0 -26)" style={{ mixBlendMode: "screen" }} />
      <path d={ARC} fill="none" stroke={`url(#${id}-warm)`} strokeOpacity="0.2" strokeWidth="60" filter={`url(#${id}-b3)`} transform="translate(0 -40)" />
      <path d={ARC} fill="none" stroke={`url(#${id}-lit)`} strokeOpacity="0.55" strokeWidth="26" filter={`url(#${id}-b2)`} transform="translate(0 -8)" />
      {/* Dust spray */}
      <rect x="-200" y="0" width="1800" height="460" filter={`url(#${id}-dust)`} mask={`url(#${id}-band)`} opacity="0.9" />
      {/* Bloom and the crisp rim */}
      <path d={ARC} fill="none" stroke={`url(#${id}-lit)`} strokeWidth="7" filter={`url(#${id}-b1)`} />
      <path d={ARC} fill="none" stroke={`url(#${id}-thin)`} strokeWidth="1.2" />
      <path d={ARC} fill="none" stroke={`url(#${id}-lit)`} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
