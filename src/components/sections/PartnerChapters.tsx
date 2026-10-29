"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Partner } from "@/content/home";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

// Brand tints for the active spoke, glow and progress (logos keep their own colours)
const TINT: Record<string, string> = {
  claude: "#D97757",
  aws: "#FF9900",
  openai: "#10A37F",
  salesforce: "#1B96FF",
};

// Light versions of dark logos, for the navy stage
const CENTER_LOGO: Record<string, string> = {
  aws: "/assets/partners/aws-light.svg",
  openai: "/assets/partners/openai-light.svg",
};

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Partnerships as scroll chapters. Desktop: the stage pins and each scroll
 * step turns the ring 60° so the next offering faces the copy, lights its
 * spoke and swaps in its chapter. The partner's logo sits at the centre. The ring's angle is a CSS variable
 * (--turn, in steps) written per frame; React only re-renders when the
 * chapter changes. Phones and reduced motion: no pinning, the ring sits
 * above a list of all six offerings and tapping one highlights it.
 */
export function PartnerChapters({ items }: { items: Partner[] }) {
  const [active, setActive] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const segsRef = useRef<HTMLSpanElement[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const cur = items[active];
  const n = cur.offerings.length;
  const tint = TINT[cur.id] ?? "#F06F15";

  // Pin + scrub on desktop
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(PIN_QUERY, () => {
      setPinned(true);
      const ring = ringRef.current!;
      const arc = ring.querySelector<SVGCircleElement>(".pch-arc");
      const ease = gsap.parseEase("sine.inOut");
      let last = -1;
      const st = ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 4.5}`,
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const f = self.progress * 6;
          // Hold each offering at the front for half its step, then ease round
          const step = Math.min(5, Math.floor(f));
          const within = f - step;
          const turn = step + (step < 5 ? ease(Math.max(0, (within - 0.5) / 0.5)) : 0);
          ring.style.setProperty("--turn", turn.toFixed(4));
          arc?.style.setProperty("stroke-dashoffset", (1 - Math.min(1, f / 6)).toFixed(4));
          segsRef.current.forEach((s, i) => s?.style.setProperty("--k", Math.min(1, Math.max(0, f - i)).toFixed(3)));
          if (step !== last) {
            last = step;
            setChapter(step);
          }
        },
      });
      stRef.current = st;
      return () => {
        st.kill();
        stRef.current = null;
        setPinned(false);
        ring.style.removeProperty("--turn");
        arc?.style.removeProperty("stroke-dashoffset");
        segsRef.current.forEach((s) => s?.style.removeProperty("--k"));
      };
    });
    return () => mm.revert();
  }, []);

  // Unpinned: the ring follows the chosen offering
  useEffect(() => {
    if (pinned) return;
    ringRef.current?.style.setProperty("--turn", String(chapter));
    ringRef.current?.querySelector<SVGCircleElement>(".pch-arc")?.style.setProperty("stroke-dashoffset", String(1 - (chapter + 1) / 6));
  }, [pinned, chapter]);

  const pick = (i: number, focus = false) => {
    const k = (i + items.length) % items.length;
    setActive(k);
    setChapter(0);
    if (focus) tabs.current[k]?.focus();
    // Restart the six chapters for the new partner
    const st = stRef.current;
    const lenis = getLenis();
    if (st && window.scrollY > st.start + 4) {
      if (lenis) lenis.scrollTo(st.start, { duration: 1, userData: { jump: true } });
      else window.scrollTo({ top: st.start, behavior: "smooth" });
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in step) pick(active + step[e.key], true);
    else if (e.key === "Home") pick(0, true);
    else if (e.key === "End") pick(items.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="pch" style={{ "--tint": tint } as React.CSSProperties}>
      <div ref={stageRef} className="pch-stage">
        {/* Partner tabs */}
        <div role="tablist" aria-label="AI partnerships" onKeyDown={onKey} className="pch-tabs">
          {items.map((p, i) => {
            const sel = i === active;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={sel}
                aria-controls={`${id}-panel`}
                tabIndex={sel ? 0 : -1}
                onClick={() => pick(i)}
                className="pch-tab"
                style={{ "--tab": TINT[p.id] } as React.CSSProperties}
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white">
                  <Image src={p.logo} alt="" width={18} height={18} className="h-4 w-auto" />
                </span>
                {p.name}
              </button>
            );
          })}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-t${active}`} className="pch-body">
          {/* Ring: offering i sits at angle (i - turn) × 60°, 0° facing the copy */}
          <div ref={ringRef} className="pch-ring" aria-hidden="true">
            <span className="pch-glow" />
            <svg viewBox="0 0 100 100" className="pch-guides">
              <circle cx="50" cy="50" r="37" className="pch-orbit" />
              {/* Progress through the six chapters */}
              <circle cx="50" cy="50" r="37" pathLength={1} className="pch-arc" />
              <circle cx="50" cy="50" r="24" className="pch-inner" />
            </svg>
            {/* Beam from the hub to the offering at the front */}
            <span className="pch-beam" />
            <span className="pch-hub">
              {/* The partner's own logo sits at the centre */}
              <Image key={cur.id} src={CENTER_LOGO[cur.id] ?? cur.logo} alt="" width={96} height={96} className="pch-logo" />
            </span>
            {cur.offerings.map((o, i) => (
              <span key={`${cur.id}-${o.title}`} className={`pch-node ${i === chapter ? "is-on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <b>{pad(i + 1)}</b>
                <span>{o.title}</span>
              </span>
            ))}
          </div>

          {/* Copy */}
          <div className="pch-copy">
            <div key={cur.id} className="sv-in">
              <p className="mono mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/60">
                <span className="h-2 w-2" style={{ background: tint }} />
                {cur.tab}
              </p>
              <h3 className="h3 max-w-[30ch] !text-[clamp(1.5rem,2.3vw,2.2rem)]">{cur.title}</h3>
              <p className="pch-sub">{cur.sub}</p>
            </div>

            {/* Desktop: one chapter at a time. Phones: every offering, tap to highlight */}
            <ol className="pch-chapters" aria-live={pinned ? "polite" : undefined}>
              {cur.offerings.map((o, i) => (
                <li key={`${cur.id}-${o.title}`} className={`pch-chapter ${i === chapter ? "is-on" : ""}`}>
                  <button type="button" disabled={pinned} onClick={() => setChapter(i)} className="pch-chapter-btn">
                    <span className="mono pch-num">
                      {pad(i + 1)} / {pad(n)}
                    </span>
                    <span className="pch-title">{o.title}</span>
                    <span className="pch-text">{o.text}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Progress (desktop) */}
        <div className="pch-progress" aria-hidden="true">
          <span className="mono">
            {pad(chapter + 1)} / {pad(n)}
          </span>
          <span className="pch-segs">
            {cur.offerings.map((o, i) => (
              <span
                key={o.title}
                ref={(el) => {
                  if (el) segsRef.current[i] = el;
                }}
                className="pch-seg"
              />
            ))}
          </span>
          <span className="mono text-white/40">Scroll</span>
        </div>
      </div>
    </div>
  );
}
