"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
// Design reference: everything is sized for a 1512×900 viewport and scaled by
// --fit = min(vw/1512, vh/900), so spacing holds on short laptop screens too.
const BASE_W = 1512;
const BASE_H = 900;
const ORBIT_STEP = Math.PI / 4; // 45° of orbit per card step



/**
 * Desktop "conveyor": the section pins and the step cards travel up a
 * diagonal — entering small from bottom-right, peaking in the centre, then
 * swinging away on their Y-axis off the left edge. Everything is a pure
 * function of scroll progress, so it reverses exactly.
 * Mobile and reduced motion keep the static card list (CSS handles layout).
 */
export function ProcessConveyor({ count, children }: { count: number; children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
    const counter = root.querySelector<HTMLElement>("[data-counter]");
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]", root);
    const heads = gsap.utils.toArray<HTMLElement>("[data-conveyor-title]", root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      root.dataset.mode = "conveyor";
      const LEAD_IN = 0.6; // first card starts just before centre
      const LEAD_OUT = 0.15; // last card settles at centre before the pin releases
      let W = window.innerWidth;
      let H = window.innerHeight;
      let fit = 1;
      const measure = () => {
        W = window.innerWidth;
        H = window.innerHeight;
        fit = clamp(Math.min(W / BASE_W, H / BASE_H), 0.5, 1.3);
        root.style.setProperty("--fit", fit.toFixed(4));
      };
      measure();

      // Tiles live everywhere; any tile a visible card (or the headline) covers
      // fades out, and returns once that space is empty again.
      const hideCoveredTiles = () => {
        const M = 14;
        const blockers: DOMRect[] = [];
        cards.forEach((c) => {
          if (parseFloat(c.style.opacity || "1") > 0.08) blockers.push(c.getBoundingClientRect());
        });
        heads.forEach((h) => h.offsetParent && blockers.push(h.getBoundingClientRect()));
        tiles.forEach((t) => {
          const r = t.getBoundingClientRect();
          const hit = blockers.some(
            (b) => r.right > b.left - M && r.left < b.right + M && r.bottom > b.top - M && r.top < b.bottom + M,
          );
          if (hit) t.setAttribute("data-hide", "");
          else t.removeAttribute("data-hide");
        });
      };

      const layout = (progress: number) => {
        const p = -LEAD_IN + progress * (count - 1 + LEAD_IN + LEAD_OUT);
        cards.forEach((card, i) => {
          const d = i - p; // >0 still to come (bottom-right), <0 already passed (top-left)
          let x: number, y: number, z: number, ry: number, rz: number, s: number, o: number;
          if (d >= 0) {
            x = d * W * 0.27;
            y = d * H * 0.2;
            z = -d * 120;
            ry = d * 16; // right side of the cylinder, turning toward the viewer as it arrives
            rz = -d * 2.5;
            s = 1 - d * 0.1;
            o = clamp(3 - d, 0, 1);
          } else {
            // Passed cards ride a helix around a vertical axis (like the reference):
            // they keep climbing left across the front, wrap round the left side
            // edge-on, then continue mirrored and smaller along the back, top-left.
            // Passed cards orbit an ellipse, like the reference video. The angle
            // θ grows continuously with scroll (45° per step) and the card turns
            // with it: front/left-middle (45°) → edge-on at the left edge (90°) →
            // mirrored along the top, drifting slightly right (135°) → gone (~150°),
            // before it reaches the headline. Positions are computed in screen
            // space so they hold on every viewport.
            const a = -d;
            const th = a * ORBIT_STEP;
            const lift = (1 - Math.cos(th)) / 2; // 0 at front → 1 at back
            x = -W * 0.44 * Math.sin(th);
            y = -H * 0.57 * lift;
            z = -lift * 160;
            ry = (th * 180) / Math.PI;
            rz = Math.sin(th) * 3;
            s = 1 - 0.38 * lift;
            o = clamp((2.6 - th) / 0.45, 0, 1); // fade over ~125°→150°
          }
          card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(s * fit).toFixed(3)})`;
          card.style.opacity = o.toFixed(3);
          card.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
          card.style.setProperty("--active", clamp(1 - Math.abs(d) * 1.6, 0, 1).toFixed(3));
        });
        root.style.setProperty("--p", progress.toFixed(4));
        hideCoveredTiles();
        const current = clamp(Math.round(p), 0, count - 1);
        if (counter) counter.textContent = String(current + 1).padStart(2, "0");
        if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      };

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${count * 70}%`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => layout(self.progress),
        onRefresh: (self) => {
          measure();
          layout(self.progress);
        },
      });
      layout(0);

      return () => {
        st.kill();
        delete root.dataset.mode;
        root.style.removeProperty("--fit");
        cards.forEach((c) => {
          c.style.cssText = "";
        });
        tiles.forEach((t) => t.removeAttribute("data-hide"));
        root.style.removeProperty("--p");
      };
    });

    return () => mm.revert();
  }, [count]);

  return (
    <div ref={rootRef} className="process-root">
      {children}
    </div>
  );
}
