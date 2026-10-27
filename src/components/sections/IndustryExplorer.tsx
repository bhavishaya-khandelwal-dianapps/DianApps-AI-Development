"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Industry } from "@/content/home";
import { ArrowRight } from "@/components/ui/icons";

export function IndustryExplorer({ items }: { items: Industry[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const cur = items[active];

  const select = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in map) {
      e.preventDefault();
      select(active + map[e.key], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      select(items.length - 1, true);
    }
  };

  const onPick = (i: number) => {
    select(i);
    // On small screens the panel sits below the chips; bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div
        role="tablist"
        aria-label="Industries"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-[var(--rule)]"
      >
        {items.map((it, i) => {
          const sel = i === active;
          return (
            <button
              key={it.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={sel}
              aria-controls={`${id}-panel`}
              tabIndex={sel ? 0 : -1}
              onClick={() => onPick(i)}
              className={`group relative flex min-h-[48px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[0.95rem] transition-colors duration-300 lg:rounded-none lg:border-b lg:border-[var(--rule)] lg:px-0 lg:py-4 lg:text-lg ${
                sel ? "bg-ink text-white lg:bg-transparent lg:text-text" : "bg-white/60 text-text/80 hover:text-text lg:bg-transparent lg:text-muted"
              }`}
            >
              <span className={`mono hidden w-8 text-xs lg:inline ${sel ? "text-signal" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`font-medium transition-transform duration-500 ease-[var(--ease-expo)] ${sel ? "lg:translate-x-2" : "group-hover:lg:translate-x-1"}`}>
                {it.name}
              </span>
              <span
                aria-hidden="true"
                className={`ml-auto hidden h-2.5 w-2.5 bg-signal transition-transform duration-500 ease-[var(--ease-expo)] lg:block ${sel ? "scale-100" : "scale-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-t${active}`}
        tabIndex={0}
        className="lg:col-span-7 lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:self-start"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-navy sm:aspect-[16/10]">
          <Image
            key={cur.image}
            src={cur.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="animate-[industry-in_0.9s_var(--ease-expo)_both] object-cover [filter:grayscale(1)_contrast(1.15)_brightness(1.05)]"
          />
          {/* Duotone wash keeps supplied imagery inside the brand palette */}
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,#1e3a8a_0%,#2c52be_55%,#0c1130_100%)] mix-blend-color" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="h-2.5 w-2.5 bg-signal" />
            <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/80">
              {String(active + 1).padStart(2, "0")} / {items.length}
            </span>
          </div>
          <p key={cur.heading} className="absolute bottom-5 left-5 right-5 animate-[industry-in_0.8s_var(--ease-expo)_both] text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em] text-white sm:bottom-7 sm:left-7">
            {cur.heading}
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <p key={cur.slug} className="max-w-[38rem] animate-[industry-in_0.8s_var(--ease-expo)_both] text-lg leading-relaxed text-text/80">
            {cur.description}
          </p>
          <Link href={`/industries/${cur.slug}`} className="link-arrow whitespace-nowrap text-text">
            {cur.cta}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
