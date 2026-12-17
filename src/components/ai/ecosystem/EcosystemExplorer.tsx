"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { connections, layers, techById, tracePresets } from "@/content/ai/ecosystem";
import { LayerSlab } from "./LayerSlab";
import { TechGlyph } from "./TechGlyph";

type Pt = { x: number; top: number; bottom: number };

/** Smooth vertical path from the bottom of each traced tile to the top of the next. */
function tracePath(pts: Pt[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].bottom}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const k = Math.max(12, (b.top - a.bottom) * 0.5);
    d += ` C ${a.x} ${a.bottom + k} ${b.x} ${b.top - k} ${b.x} ${b.top}`;
    if (i < pts.length - 1) d += ` M ${b.x} ${b.bottom}`;
  }
  return d;
}

/**
 * Section 05 island: six-layer architecture with technology inspector,
 * expandable layer details and an application trace through the stack.
 */
export function EcosystemExplorer() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [openLayer, setOpenLayer] = useState<string | null>(null);
  const [traceId, setTraceId] = useState<string | null>(null);
  const [pts, setPts] = useState<Pt[]>([]);

  const stackRef = useRef<HTMLDivElement>(null);
  const tiles = useRef(new Map<string, HTMLButtonElement>());
  const registerTile = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) tiles.current.set(id, el);
    else tiles.current.delete(id);
  }, []);

  const trace = tracePresets.find((t) => t.id === traceId) ?? null;
  const shown = hovered ?? pinned;
  const related = useMemo(() => new Set(shown ? (connections[shown] ?? []) : []), [shown]);
  const tracedByLayer = useMemo(() => {
    const m: Record<string, string> = {};
    trace?.steps.forEach((s, i) => (m[layers[i].id] = s.tech));
    return m;
  }, [trace]);

  // Measure traced tiles; re-measure when the stack resizes (layer details expanding, viewport changes).
  const measure = useCallback(() => {
    const root = stackRef.current;
    if (!root || !trace) return setPts([]);
    const box = root.getBoundingClientRect();
    setPts(
      trace.steps.flatMap((s) => {
        const el = tiles.current.get(s.tech);
        if (!el) return [];
        const r = el.getBoundingClientRect();
        return [{ x: r.left - box.left + r.width / 2, top: r.top - box.top, bottom: r.bottom - box.top }];
      }),
    );
  }, [trace]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const root = stackRef.current;
    if (!root || !trace || typeof ResizeObserver === "undefined") return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    });
    ro.observe(root);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [trace, measure]);

  const d = tracePath(pts);
  const shownTech = shown ? techById[shown] : null;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Control + inspector rail */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+24px)]">
          <div className="ai-panel p-5 sm:p-6">
            <p className="ai-kbd text-mist" id="eco-trace-label">
              Trace an application
            </p>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-labelledby="eco-trace-label">
              {tracePresets.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="ai-tab eco-preset"
                  aria-pressed={traceId === t.id}
                  onClick={() => setTraceId((cur) => (cur === t.id ? null : t.id))}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="mt-5">
              {trace ? (
                <div key={trace.id} className="ai-enter">
                  <p className="text-[0.92rem] leading-relaxed text-white/85">{trace.summary}</p>
                  <ol className="eco-trace-list mt-4">
                    {trace.steps.map((s, i) => {
                      const t = techById[s.tech];
                      return (
                        <li key={s.tech}>
                          <span className="ai-kbd text-mist">{layers[i].index}</span>
                          <span>
                            <span className="flex items-center gap-2 font-semibold text-white">
                              <TechGlyph mark={t.mark} size={14} />
                              {t.name}
                            </span>
                            <span className="block text-[0.82rem] leading-snug text-mist">{s.role}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  <button
                    type="button"
                    className="mt-4 min-h-[44px] text-[0.85rem] font-semibold text-mist underline-offset-4 hover:text-white hover:underline"
                    onClick={() => setTraceId(null)}
                  >
                    Clear trace
                  </button>
                </div>
              ) : (
                <p className="text-[0.88rem] leading-relaxed text-mist">
                  Pick an application to see one technology light up in every layer, and how the layers combine into a
                  single working system. Example compositions; the right stack depends on your constraints.
                </p>
              )}
            </div>
          </div>

          {/* Inspector (desktop). Small screens show the purpose inside the layer instead. */}
          <div className="ai-panel mt-4 hidden min-h-[11rem] p-6 lg:block">
            <p className="ai-kbd text-mist">Inspector</p>
            {shownTech ? (
              <div key={shownTech.id} className="ai-enter mt-4">
                <p className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-white">
                  <TechGlyph mark={shownTech.mark} size={20} />
                  {shownTech.name}
                  <span className="ai-kbd ml-auto text-cyan">{shownTech.layer}</span>
                </p>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-white/80">{shownTech.purpose}</p>
                {related.size ? (
                  <p className="mt-4 text-[0.8rem] leading-relaxed text-mist">
                    <span className="ai-kbd mr-2 text-cyan">Connects with</span>
                    {[...related].map((id) => techById[id]?.name).join(" · ")}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="mt-4 text-[0.88rem] leading-relaxed text-mist">
                Hover or focus a technology to see what it does and what it connects to. Select a layer name to open
                the decisions made in that layer.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* The stack */}
      <div className="lg:col-span-8">
        <div ref={stackRef} className="eco-stack" data-tracing={trace ? true : undefined}>
          <ol className="eco-slabs" aria-label="AI application architecture, six layers">
            {layers.map((l) => (
              <LayerSlab
                key={l.id}
                layer={l}
                open={openLayer === l.id}
                onToggle={() => setOpenLayer((cur) => (cur === l.id ? null : l.id))}
                shown={shown}
                pinned={pinned}
                related={related}
                traced={tracedByLayer[l.id] ?? null}
                onHover={setHovered}
                onPin={(id) => setPinned((cur) => (cur === id ? null : id))}
                registerTile={registerTile}
              />
            ))}
          </ol>
          {d ? (
            <svg className="eco-trace-svg" aria-hidden="true" width="100%" height="100%">
              <path key={`${traceId}-base`} d={d} className="eco-trace-base" pathLength={1} />
              <path d={d} className="eco-trace-flow ai-flow" />
              {pts.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.top} r={3} className="eco-trace-dot" />
                  <circle cx={p.x} cy={p.bottom} r={3} className="eco-trace-dot" />
                </g>
              ))}
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  );
}
