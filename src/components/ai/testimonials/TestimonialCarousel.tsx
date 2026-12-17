"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { testimonials as all } from "@/content/home";
import { ArrowRight } from "@/components/ui/icons";

// Order follows the AI page content doc; quotes are used exactly as stored.
const ORDER = ["Manish Goel", "Rachael Thien", "Mike Lee", "René Stavnes", "Shivek Agarwal"];
const testimonials = [...all].sort((a, b) => {
  const ia = ORDER.indexOf(a.name);
  const ib = ORDER.indexOf(b.name);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

/** "Founder, Committees" → designation + company. */
const splitRole = (role: string) => {
  const k = role.indexOf(", ");
  return k < 0 ? { title: role, company: "" } : { title: role.slice(0, k), company: role.slice(k + 2) };
};

function Avatar({ t, size }: { t: (typeof testimonials)[number]; size: number }) {
  return t.photo ? (
    <Image src={t.photo} alt="" width={size} height={size} sizes={`${size}px`} className="rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span
      aria-hidden="true"
      className="grid flex-none place-items-center rounded-full bg-ink text-[0.8rem] font-semibold text-white"
      style={{ width: size, height: size }}
    >
      {initials(t.name)}
    </span>
  );
}

/**
 * APG-style carousel without autoplay. All slides are server-rendered and
 * stacked in one grid cell (no height jumps); inactive ones are inert.
 */
export function TestimonialCarousel() {
  const n = testimonials.length;
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = testimonials[i];
  const curRole = splitRole(cur.role);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Slides */}
      <div
        className="ai-quote-stage lg:col-span-8"
        tabIndex={0}
        aria-label="Testimonial slides. Use left and right arrow keys to move between them."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
        onPointerCancel={() => (startX.current = null)}
      >
        <span aria-hidden="true" className="ai-quote-mark">
          “
        </span>
        <div className="grid">
          {testimonials.map((t, k) => {
            const r = splitRole(t.role);
            const on = k === i;
            return (
              <figure
                key={t.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${n}`}
                aria-hidden={!on || undefined}
                inert={!on}
                className="ai-quote-slide [grid-area:1/1]"
                data-on={on || undefined}
              >
                <blockquote className="text-[clamp(1.3rem,2.35vw,2.1rem)] font-medium leading-[1.32] tracking-[-0.02em] text-pretty">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <Avatar t={t} size={56} />
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-muted">
                      {r.title}
                      {r.company ? (
                        <>
                          {", "}
                          <span className="text-text">{r.company}</span>
                        </>
                      ) : null}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Controls + position indicator */}
      <div className="flex flex-col lg:col-span-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="ai-car-btn">
            <ArrowRight className="rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="ai-car-btn ai-car-btn-solid">
            <ArrowRight />
          </button>
          <p className="mono ml-3 text-sm text-muted">
            <span className="text-text">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
          </p>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Testimonial {i + 1} of {n}: {cur.name}, {curRole.title}
          {curRole.company ? `, ${curRole.company}` : ""}
        </p>

        <ul className="mt-8 border-t border-[var(--rule)] max-lg:flex max-lg:gap-2 max-lg:border-0 lg:mt-auto" aria-label="Choose a testimonial">
          {testimonials.map((t, k) => {
            const r = splitRole(t.role);
            return (
              <li key={t.name} className="lg:border-b lg:border-[var(--rule)]">
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-current={k === i ? "true" : undefined}
                  className="ai-car-pick"
                >
                  <Avatar t={t} size={40} />
                  <span className="text-left max-lg:sr-only">
                    <span className="block text-[0.95rem] font-semibold">{t.name}</span>
                    <span className="block text-[0.82rem] text-muted">{r.company}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
