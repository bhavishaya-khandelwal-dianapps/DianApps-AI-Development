"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Industry } from "@/content/home";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";

// Fixed per-chip tilt (deg) and a few larger chips, so the set feels hand-placed
const TILT = [-2.5, 1.5, -1, 2.5, -1.5, 1, -3, 2, -1, 1.5, -2, 3, -1.5, 2];
const BIG = new Set([0, 4, 8, 12]);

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

  // Mouse: hovering a button selects it after a short pause, so sweeping
  // across other buttons on the way to the panel doesn't switch it. Touch and
  // keyboard still select on tap / Enter / arrows.
  const hoverTimer = useRef(0);
  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  const onHover = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelHover();
    hoverTimer.current = window.setTimeout(() => setActive(i), 120);
  };
  useEffect(() => cancelHover, []);

  const onPick = (i: number) => {
    select(i);
    // On small screens the panel sits below the chips; bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
      <div
        role="tablist"
        aria-label="Industries"
        onKeyDown={onKey}
        className="flex flex-wrap content-start gap-x-2.5 gap-y-3.5 py-2 lg:col-span-5 lg:col-start-1 lg:row-start-1"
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
              onPointerEnter={(e) => onHover(i, e)}
              onPointerLeave={cancelHover}
              className={`ichip ${BIG.has(i) ? "is-big" : ""} ${sel ? "is-on" : ""}`}
              style={{ "--r": `${TILT[i % TILT.length]}deg` } as React.CSSProperties}
            >
              {it.name}
              {sel && <span aria-hidden="true" className="ichip-spark" />}
            </button>
          );
        })}
      </div>

      {/* Right: the featured project's image fills the column, with the
          industry title, description and link over its lower half */}
      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-t${active}`}
        tabIndex={0}
        className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-navy sm:aspect-[4/3] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[clamp(520px,70svh,700px)]"
      >
        <Image
          key={cs.image}
          src={cs.image}
          alt={`${cs.name} project`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="animate-[industry-in_0.9s_var(--ease-expo)_both] object-cover"
        />
        {/* Dark fades keep the counter and the copy legible over any image */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent to-[75%]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/60 to-transparent" />
        <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
          <span className="h-2.5 w-2.5 bg-signal" />
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/80">
            {String(active + 1).padStart(2, "0")} / {items.length}
          </span>
        </div>
        <div key={cur.slug} className="absolute inset-x-5 bottom-5 animate-[industry-in_0.8s_var(--ease-expo)_both] sm:inset-x-7 sm:bottom-7">
          <p className="text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em] text-white">{cur.heading}</p>
          <p className="mt-4 max-w-[40rem] text-[0.95rem] leading-relaxed text-white/80 sm:text-base">{cur.description}</p>
          <Link href={`/industries/${cur.slug}`} className="link-arrow mt-4 w-fit whitespace-nowrap text-white">
            {cur.cta}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* A project we shipped in this industry; opens the case study on dianapps.com */}
      <a
        key={`case-${cur.slug}`}
        href={cs.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cs.name} case study (opens in a new tab)`}
        className="group grid animate-[industry-in_0.8s_var(--ease-expo)_both] grid-cols-[104px_1fr] gap-4 self-start rounded-[18px] border border-[var(--rule)] bg-white/75 p-3 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5 hover:border-text/20 hover:shadow-[0_24px_50px_-28px_rgba(11,15,36,0.45)] sm:grid-cols-[176px_1fr] sm:gap-6 sm:p-4 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:gap-5 lg:self-stretch lg:p-5"
      >
        {/* Client logo on a white tile. Desktop: the card stretches to the
            image's bottom edge and this tile takes up the spare height */}
        <span className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[12px] border border-[var(--rule)] bg-white p-3 sm:p-5 lg:aspect-auto lg:min-h-[110px] lg:flex-1">
          {/* Fills the tile minus even padding: wide logos span the width,
              tall ones the height */}
          <span className="absolute inset-[14%_12%] lg:inset-[18%_14%]">
            <Image src={cs.logo} alt="" fill sizes="(min-width: 1024px) 420px, 176px" className="object-contain transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
          </span>
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="flex items-center justify-between gap-3">
            <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Case study</span>
            <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-[var(--rule)] text-text transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
              <ArrowUpRight size={13} />
            </span>
          </span>
          <span className="mt-1 text-lg font-semibold tracking-[-0.02em] text-text sm:text-xl">{cs.name}</span>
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
  );
}
