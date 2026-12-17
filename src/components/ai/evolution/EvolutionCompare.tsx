"use client";

import { useCallback, useEffect, useState } from "react";
import { tracks } from "@/content/ai/evolution";
import { useInView } from "@/components/ai/shared/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Rail } from "./Rail";
import { Inspector } from "./Inspector";
import { Foundation } from "./Foundation";

type Sel = { t: 0 | 1; i: number };

/** Every stage of both systems in reading order, for auto-play and prev/next. */
const ORDER: Sel[] = tracks.flatMap((tr, t) => tr.nodes.map((_, i) => ({ t: t as 0 | 1, i })));
const AUTO_MS = 1900;
const INSPECTOR_ID = "ev-inspector";

/**
 * Interactive comparison of a conventional request path and an AI request path.
 * While the section is on screen and the visitor hasn't interacted yet, it
 * steps through every stage once (not with reduced motion). Any hover, focus
 * or click takes over.
 */
export function EvolutionCompare() {
  const [sel, setSel] = useState<Sel>({ t: 0, i: 0 });
  const [touched, setTouched] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "-25% 0px -25% 0px" });
  const reduced = useReducedMotion();
  const k = ORDER.findIndex((s) => s.t === sel.t && s.i === sel.i);

  const select = useCallback((next: Sel) => {
    setSel(next);
    setTouched(true);
  }, []);

  // Auto-play: one timeout per stage, stops at the last stage or on first interaction.
  useEffect(() => {
    if (touched || reduced || !inView || k >= ORDER.length - 1) return;
    const next = ORDER[k + 1];
    // Below xl the inspector moves between diagrams; don't relocate it under a reader's thumb.
    if (next.t !== ORDER[k].t && !window.matchMedia("(min-width: 1280px)").matches) return;
    const id = window.setTimeout(() => setSel(next), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [k, touched, reduced, inView]);

  const step = (dir: 1 | -1) => select(ORDER[(k + dir + ORDER.length) % ORDER.length]);

  const track = tracks[sel.t];
  const node = track.nodes[sel.i];
  // Below xl the inspector sits directly under the diagram that is active.
  const inspectorOrder = sel.t === 0 ? 2 : 4;

  return (
    <div ref={ref} className="ev-compare grid gap-5 md:gap-6 xl:grid-cols-12 xl:gap-x-8">
      {tracks.map((tr, t) => (
        <Rail
          key={tr.id}
          track={tr}
          active={sel.t === t ? sel.i : -1}
          run={`${sel.t}-${sel.i}`}
          controls={INSPECTOR_ID}
          onSelect={(i) => select({ t: t as 0 | 1, i })}
          className={`xl:col-span-7 ${t === 0 ? "order-1 xl:row-start-1" : "order-3 xl:row-start-2"}`}
        />
      ))}
      <Inspector
        id={INSPECTOR_ID}
        track={track}
        node={node}
        index={sel.i}
        announce={touched}
        onStep={step}
        style={{ order: inspectorOrder }}
        className="xl:col-span-5 xl:col-start-8 xl:row-span-2 xl:row-start-1"
      />
      <Foundation lit={node.uses} className="order-5 mt-4 xl:col-span-12 xl:mt-6" />
    </div>
  );
}
