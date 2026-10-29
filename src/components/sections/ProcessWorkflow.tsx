"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { brandIcons, type BrandId } from "./flows/brandIcons";

export type WorkflowStep = { n: string; title: string; text: string };

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Canvas design size; node pads sit on a gentle zig-zag across it
const PW = 1800;
const PH = 820;
const PADS = [
  { x: 190, y: 520 },
  { x: 490, y: 300 },
  { x: 790, y: 540 },
  { x: 1090, y: 300 },
  { x: 1390, y: 540 },
  { x: 1650, y: 320 },
];
const TILT_X = 56; // camera pitch onto the canvas
const TILT_Z = -10; // canvas yaw

// Stage glyphs (24px stroke) and illustrative tools per stage
const GLYPH = [
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
  "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16",
  "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
];
const TOOLS: BrandId[][] = [
  ["miro", "notion"],
  ["kubernetes", "amazons3"],
  ["figma"],
  ["jira", "github"],
  ["githubactions", "snyk"],
  ["grafana", "slack"],
];

function link(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
}
const LINKS = PADS.slice(1).map((b, i) => link(PADS[i], b));

/** Point on a Catmull-Rom spline through the pads, u in [0, pads - 1]. */
function cameraAt(u: number) {
  const i = Math.min(PADS.length - 2, Math.floor(u));
  const t = u - i;
  const p0 = PADS[Math.max(0, i - 1)];
  const p1 = PADS[i];
  const p2 = PADS[i + 1];
  const p3 = PADS[Math.min(PADS.length - 1, i + 2)];
  const cr = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  return { x: cr(p0.x, p1.x, p2.x, p3.x), y: cr(p0.y, p1.y, p2.y, p3.y) };
}

function splitTitle(t: string) {
  const i = t.lastIndexOf(" ");
  return i < 0 ? ["", t] : [t.slice(0, i), t.slice(i + 1)];
}

/**
 * Our Process as a 3D workflow. Desktop: the section pins; a dotted canvas
 * is tilted into perspective and the six stages stand on it as upright
 * cards over glowing pads. Scrolling glides the camera along the workflow,
 * draws each connector in orange with travelling data pulses, lifts the
 * active card and swaps the stage detail. Every frame is a function of
 * scroll progress written to CSS variables, so React only re-renders when
 * the active stage changes. Phones and reduced motion: a vertical workflow.
 */
export function ProcessWorkflow({ title, sub, steps }: { title: string; sub: string; steps: WorkflowStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current!;
    const plane = root.querySelector<HTMLElement>("[data-plane]")!;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", root);
    const links = gsap.utils.toArray<SVGPathElement>("[data-link]", root);
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    const mm = gsap.matchMedia();

    mm.add(PIN_QUERY, () => {
      root.dataset.mode = "3d";
      let last = -1;
      const measure = () => {
        const fit = clamp(Math.min(window.innerWidth / 1512, window.innerHeight / 900), 0.55, 1.25);
        root.style.setProperty("--fit", fit.toFixed(4));
      };
      measure();

      const render = (p: number) => {
        const n = steps.length;
        const f = -0.35 + p * (n - 1 + 0.7); // a little lead-in and hold at each end
        // Camera: follow the stage being built, eased between pads
        // Continuous Catmull-Rom path through the pads: no stop at each stage
        const { x: cx, y: cy } = cameraAt(clamp(f, 0, n - 1));
        // Keep the focus right of centre, clear of the detail panel
        plane.style.setProperty("--cam-x", `${(PW / 2 - cx).toFixed(1)}px`);
        plane.style.setProperty("--cam-y", `${(PH / 2 - cy + 10).toFixed(1)}px`);

        nodes.forEach((node, i) => {
          const built = clamp((f - i + 0.9) / 0.5); // rises in just before the camera arrives
          const on = clamp(1 - Math.abs(f - i) * 1.4); // lift while it is the focus
          node.style.setProperty("--built", built.toFixed(3));
          node.style.setProperty("--on", on.toFixed(3));
          node.style.setProperty("--past", clamp(f - i - 0.8).toFixed(3)); // fades once the camera has moved on
        });
        links.forEach((l, i) => {
          l.style.setProperty("stroke-dashoffset", (1 - clamp(f - i)).toFixed(4));
          // Data pulses run only on connectors that are fully drawn
          l.parentElement?.style.setProperty("--done", f - i >= 1 ? "1" : "0");
        });
        if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
        const cur = clamp(Math.round(f), 0, n - 1);
        if (cur !== last) {
          last = cur;
          setActive(cur);
        }
      };

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${steps.length * 75}%`,
        pin: true,
        scrub: 1.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => {
          measure();
          render(self.progress);
        },
      });
      render(0);

      return () => {
        st.kill();
        delete root.dataset.mode;
        root.style.removeProperty("--fit");
        plane.style.removeProperty("--cam-x");
        plane.style.removeProperty("--cam-y");
        nodes.forEach((n) => {
          n.style.removeProperty("--built");
          n.style.removeProperty("--on");
          n.style.removeProperty("--past");
        });
        links.forEach((l) => {
          l.style.removeProperty("stroke-dashoffset");
          l.parentElement?.style.removeProperty("--done");
        });
        setActive(0);
      };
    });

    return () => mm.revert();
  }, [steps.length]);

  const [first, ...rest] = title.split(/(?<=\.)\s+/);
  const cur = steps[active];
  const [head, tail] = splitTitle(cur.title);

  return (
    <div ref={rootRef} className="wf" style={{ "--tz": `${TILT_Z}deg`, "--tx": `${TILT_X}deg` } as React.CSSProperties}>
      <div className="wf-frame">
        <div className="wf-head shell">
          <p className="eyebrow mb-5 justify-center text-muted">Our process · 06 stages</p>
          <h2 id="process-title" className="h2 wf-title mx-auto max-w-[20ch]">
            {first} <span className="text-text/45">{rest.join(" ")}</span>
          </h2>
          <p className="wf-sub lede mx-auto mt-5 max-w-[40rem]">{sub}</p>
        </div>

        {/* 3D canvas (decorative; the detail panel and the static list carry the content) */}
        <div className="wf-viewport" aria-hidden="true">
          <div data-plane className="wf-plane" style={{ width: PW, height: PH }}>
            <svg className="wf-links" viewBox={`0 0 ${PW} ${PH}`}>
              {LINKS.map((d, i) => (
                <g key={i} className="wf-link">
                  <path d={d} className="wf-link-base" />
                  <path d={d} pathLength={1} data-link className="wf-link-live" />
                  <circle r="5" className="wf-pulse">
                    <animateMotion dur={`${2.2 + (i % 3) * 0.3}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              ))}
            </svg>
            {steps.map((s, i) => {
              const p = PADS[i];
              return (
                <div key={s.n} data-node className="wf-node" style={{ left: p.x, top: p.y }}>
                  <span className="wf-pad">
                    <i />
                  </span>
                  <span className="wf-shadow" />
                  <span className="wf-card">
                    <span className="wf-stem" />
                    <span className="wf-card-face">
                      <span className="wf-icon">
                        <svg viewBox="0 0 24 24">
                          <path d={GLYPH[i]} />
                        </svg>
                      </span>
                      <span className="wf-card-body">
                        <span className="mono wf-num">Stage {s.n}</span>
                        <span className="wf-name">{s.title}</span>
                        <span className="wf-tools">
                          {TOOLS[i].map((t) => (
                            <span key={t} className="wf-tool" title={brandIcons[t].title}>
                              <svg viewBox="0 0 24 24">
                                <path d={brandIcons[t].d} fill={brandIcons[t].hex} />
                              </svg>
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail for the active stage */}
        <div className="wf-hud shell">
          <div key={cur.n} className="wf-hud-card" aria-live="polite">
            <p className="mono flex items-center gap-2 text-[11px] tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 bg-signal" />
              {cur.n} / {String(steps.length).padStart(2, "0")}
            </p>
            <h3 className="wf-hud-title">
              {head} <span className="font-light text-signal">{tail}</span>
            </h3>
            <p className="wf-hud-text">{cur.text}</p>
            <span className="wf-bar" aria-hidden="true">
              <span data-bar />
            </span>
          </div>
        </div>

        {/* Static workflow (phones, reduced motion) */}
        <ol className="wf-list shell">
          {steps.map((s, i) => {
            const [h, tl] = splitTitle(s.title);
            return (
              <li key={s.n} className="wf-item">
                <span className="wf-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={GLYPH[i]} />
                  </svg>
                </span>
                <div>
                  <p className="mono text-[11px] tracking-[0.16em] text-muted">Stage {s.n}</p>
                  <h3 className="mt-1 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em]">
                    {h} <span className="font-light text-signal">{tl}</span>
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
