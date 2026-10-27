"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { testimonials } from "@/content/home";
import { ArrowRight } from "@/components/ui/icons";

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export function Testimonials() {
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const n = testimonials.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const t = testimonials[i];

  return (
    <section id="testimonials" aria-labelledby="t-title" className="theme-paper section">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-4" data-reveal>
          <p className="eyebrow mb-6 text-muted">Client voices</p>
          <h2 id="t-title" className="h2">
            What Our Clients Say
          </h2>
          <div className="mt-10 flex items-center gap-3 lg:mt-auto">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-[var(--rule)] transition-colors hover:bg-ink hover:text-white">
              <ArrowRight className="rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-signal">
              <ArrowRight />
            </button>
            <p className="mono ml-3 text-sm text-muted" aria-hidden="true">
              <span className="text-text">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div
          className="lg:col-span-8"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            startX.current = null;
          }}
          data-reveal
        >
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-live="polite"
            className="animate-[industry-in_0.8s_var(--ease-expo)_both] select-none"
          >
          <figure>
            <span aria-hidden="true" className="block h-6 text-[5rem] font-semibold leading-none text-signal">
              “
            </span>
            <blockquote className="mt-6 text-[clamp(1.4rem,2.5vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.02em] text-pretty">
              {t.quote}
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              {t.photo ? (
                <Image src={t.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                  {initials(t.name)}
                </span>
              )}
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-muted">{t.role}</span>
              </span>
            </figcaption>
          </figure>
          </div>

          <ul className="mt-12 flex flex-wrap gap-2 border-t border-[var(--rule)] pt-6" aria-label="Choose a testimonial">
            {testimonials.map((x, k) => (
              <li key={x.name}>
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-current={k === i ? "true" : undefined}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${k === i ? "bg-ink text-white" : "bg-white/60 text-muted hover:text-text"}`}
                >
                  {x.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
