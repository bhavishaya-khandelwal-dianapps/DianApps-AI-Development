"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { brandIcons } from "./brandIcons";
import type { FlowIcon, FlowNode, ServiceFlowData } from "./serviceFlows";

/**
 * n8n-style workflow canvas for a service. On mount (it remounts per service)
 * a prompt types out, the nodes and connectors build left to right, then the
 * run lights each connector in orange and ticks each node; the branch not
 * taken dims. Everything after the typing is CSS keyframes driven by per-node
 * delays, so React renders once. Wide screens lay the flow out horizontally,
 * phones vertically (both are rendered; CSS shows one).
 */

const TYPE_MS = 15; // per prompt character
const STEP = { build: 0.12, run: 0.4 }; // seconds per column

type Orient = "h" | "v";
type Geo = { W: number; H: number; T: number; at: (n: FlowNode) => { x: number; y: number } };

function geometry(o: Orient, cols: number): Geo {
  if (o === "h") {
    const W = 620;
    const m = 50;
    const step = (W - 2 * m) / Math.max(cols, 1);
    return { W, H: 318, T: 60, at: (n) => ({ x: m + n.col * step, y: [56, 152, 248][n.row] }) };
  }
  // Vertical: main line and the first branch down the left, the other branch
  // in a second column; labels sit to the right of each tile
  const step = 96;
  return { W: 340, H: 52 + cols * step + 52, T: 52, at: (n) => ({ x: n.row === 2 ? 212 : 46, y: 52 + n.col * step }) };
}

function Icon({ icon }: { icon: FlowIcon }) {
  if (icon === "dianapps") return <LogoMark tone="dark" className="h-[52%] w-auto" />;
  if (icon === "if")
    return (
      <svg viewBox="0 0 24 24" className="h-[46%] w-[46%]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20c4 0 5-4 5-8s1-8 5-8h6M16 1.5 20 4l-4 2.5M9 12c0 4 1 8 5 8h6M16 17.5l4 2.5-4 2.5" />
      </svg>
    );
  const b = brandIcons[icon];
  return (
    <svg viewBox="0 0 24 24" className="h-[46%] w-[46%]" role="img" aria-label={b.title}>
      <path d={b.d} fill={b.hex} />
    </svg>
  );
}

function Canvas({ flow, o, t }: { flow: ServiceFlowData; o: Orient; t: Timing }) {
  const cols = Math.max(...flow.nodes.map((n) => n.col));
  const g = geometry(o, cols);
  const pos = Object.fromEntries(flow.nodes.map((n) => [n.id, g.at(n)]));
  const skipped = new Set(flow.edges.filter((e) => e.skip).map((e) => e.to));
  const half = g.T / 2;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  const edges = flow.edges.map((e) => {
    const a = pos[e.from];
    const b = pos[e.to];
    const [sx, sy, ex, ey] = o === "h" ? [a.x + half, a.y, b.x - half, b.y] : [a.x, a.y + half, b.x, b.y - half];
    const d =
      o === "h"
        ? `M${sx} ${sy} C${(sx + ex) / 2} ${sy} ${(sx + ex) / 2} ${ey} ${ex} ${ey}`
        : `M${sx} ${sy} C${sx} ${(sy + ey) / 2} ${ex} ${(sy + ey) / 2} ${ex} ${ey}`;
    return { ...e, d, sx, sy, ex, ey };
  });
  const node = (id: string) => flow.nodes.find((n) => n.id === id)!;

  return (
    <div className={`flow-canvas flow-${o}`} style={{ aspectRatio: `${g.W} / ${g.H}`, "--u": `calc(100cqw / ${g.W})` } as React.CSSProperties}>
      <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {edges.map((e) => (
          <g key={e.from + e.to}>
            <path d={e.d} pathLength={1} className="flow-edge" style={{ "--in": `${t.appear(node(e.to))}s` } as React.CSSProperties} />
            {!e.skip && <path d={e.d} pathLength={1} className="flow-live" style={{ "--run": `${t.run(node(e.from)) + 0.08}s` } as React.CSSProperties} />}
            {e.tag && (
              <text
                x={e.sx + (e.ex - e.sx) * (o === "h" ? 0.42 : 0.55) + (o === "v" ? 8 : 0)}
                y={e.sy + (e.ey - e.sy) * (o === "h" ? 0.32 : 0.42) + (o === "h" ? -6 : 0)}
                className={`flow-tag ${e.skip ? "is-skip" : ""}`}
                style={{ "--in": `${t.appear(node(e.to))}s` } as React.CSSProperties}
              >
                {e.tag}
              </text>
            )}
          </g>
        ))}
        {edges.map((e) => (
          <g key={`p${e.from}${e.to}`} className="flow-ports" style={{ "--in": `${t.appear(node(e.to))}s` } as React.CSSProperties}>
            <circle cx={e.sx} cy={e.sy} r="3.5" />
            <circle cx={e.ex} cy={e.ey} r="3.5" />
          </g>
        ))}
      </svg>

      {flow.nodes.map((n) => {
        const p = pos[n.id];
        const b = n.icon in brandIcons ? brandIcons[n.icon as keyof typeof brandIcons] : null;
        return (
          <div
            key={n.id}
            className={`flow-node ${n.trigger ? "is-trigger" : ""} ${skipped.has(n.id) ? "is-skip" : ""}`}
            style={
              {
                left: pct(p.x, g.W),
                top: pct(p.y, g.H),
                "--t": g.T,
                "--in": `${t.appear(n)}s`,
                "--run": `${t.run(n)}s`,
                "--brand": b?.hex ?? "#f06f15",
              } as React.CSSProperties
            }
          >
            <span className="flow-tile">
              <Icon icon={n.icon} />
              <span className="flow-tick" aria-hidden="true">
                <svg viewBox="0 0 12 12">
                  <path d="M3 6.2 5 8.2 9 3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
            <span className="flow-label">{n.label}</span>
          </div>
        );
      })}
    </div>
  );
}

type Timing = { appear: (n: FlowNode) => number; run: (n: FlowNode) => number; typed: number };

function timing(flow: ServiceFlowData): Timing {
  const typed = 0.2 + (flow.prompt.length * TYPE_MS) / 1000;
  const build0 = typed - 0.25;
  const cols = Math.max(...flow.nodes.map((n) => n.col));
  const run0 = build0 + cols * STEP.build + 0.6;
  return {
    typed,
    appear: (n) => +(build0 + n.col * STEP.build + (n.row === 1 ? 0 : 0.05)).toFixed(2),
    run: (n) => +(run0 + n.col * STEP.run).toFixed(2),
  };
}

export function ServiceFlow({ flow }: { flow: ServiceFlowData }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const t = timing(flow);

  // Type the prompt into the DOM directly (no re-render per character)
  useEffect(() => {
    const el = textRef.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = flow.prompt;
      return;
    }
    let i = 0;
    el.textContent = "";
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        i += 1;
        el.textContent = flow.prompt.slice(0, i);
        if (i >= flow.prompt.length) window.clearInterval(timer);
      }, TYPE_MS);
    }, 200);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [flow.prompt]);

  return (
    <div className="flow" style={{ "--typed": `${t.typed}s` } as React.CSSProperties}>
      <div className="flow-prompt">
        <p className="min-w-0 flex-1">
          <span ref={textRef} />
          <i className="flow-caret" aria-hidden="true" />
        </p>
        <span className="flow-send" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <Canvas flow={flow} o="h" t={t} />
      <Canvas flow={flow} o="v" t={t} />
    </div>
  );
}
