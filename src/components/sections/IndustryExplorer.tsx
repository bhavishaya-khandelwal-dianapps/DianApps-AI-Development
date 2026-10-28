"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Industry } from "@/content/home";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";

export function IndustryExplorer({ items }: { items: Industry[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const cur = items[active];
  const cs = cur.caseStudy;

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
        {/* Desktop: image height follows the viewport so the whole sticky panel,
            case study included, fits on screen */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-navy sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(200px,33svh,420px)]">
          <Image
            key={cur.image}
            src={cur.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="animate-[industry-in_0.9s_var(--ease-expo)_both] object-cover"
          />
          {/* Natural colour; a dark fade at the bottom keeps the title legible */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/35 to-transparent" />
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
        <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end lg:mt-6 lg:grid-cols-1 lg:gap-3">
          <p key={cur.slug} className="max-w-[38rem] animate-[industry-in_0.8s_var(--ease-expo)_both] text-lg leading-relaxed text-text/80 lg:max-w-none lg:text-base">
            {cur.description}
          </p>
          <Link href={`/industries/${cur.slug}`} className="link-arrow w-fit whitespace-nowrap text-text">
            {cur.cta}
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* A project we shipped in this industry; opens the case study on dianapps.com */}
        <a
          key={`case-${cur.slug}`}
          href={cs.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${cs.name} case study (opens in a new tab)`}
          className="group mt-8 grid lg:mt-6 animate-[industry-in_0.8s_var(--ease-expo)_both] grid-cols-[104px_1fr] gap-4 rounded-[18px] border border-[var(--rule)] bg-white/75 p-3 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5 hover:border-text/20 hover:shadow-[0_24px_50px_-28px_rgba(11,15,36,0.45)] sm:grid-cols-[176px_1fr] sm:gap-6 sm:p-4"
        >
          <span className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/5">
            <Image src={cs.image} alt="" fill sizes="(min-width: 640px) 176px, 104px" className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="flex items-center justify-between gap-3">
              <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Case study</span>
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-[var(--rule)] text-text transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                <ArrowUpRight size={13} />
              </span>
            </span>
            <Image src={cs.logo} alt={cs.name} width={160} height={40} className="mt-1 h-6 w-auto max-w-[150px] self-start object-contain object-left sm:h-7" />
            <span className="mt-2 hidden text-[0.92rem] leading-snug text-text/75 sm:line-clamp-2">{cs.summary}</span>
            <span className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-3">
              {cs.stats.map((st) => (
                <span key={st.label} className="flex items-baseline gap-1.5">
                  <span className="text-lg font-semibold tracking-[-0.02em] text-text sm:text-xl">{st.value}</span>
                  <span className="text-xs text-muted">{st.label}</span>
                </span>
              ))}
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
