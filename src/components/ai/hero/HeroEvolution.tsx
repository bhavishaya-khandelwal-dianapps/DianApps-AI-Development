"use client";

import { useEffect, useRef } from "react";
import { createScene, INTRO_END, STAGES } from "./scene";

const fontVar = (name: string, fallback: string) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
};

/**
 * Hero evolution canvas. Plays the 7-second intro once, then idles with a
 * light signal flow. Scrolling advances the intro (so it is never missed),
 * the pointer adds depth parallax, and the loop pauses off-screen or in a
 * hidden tab. Reduced motion renders the finished system as a still frame.
 */
export function HeroEvolution() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dense = window.matchMedia("(min-width: 1024px)").matches;
    const scene = createScene(canvas, {
      mono: fontVar("--font-jetbrains", "ui-monospace, monospace"),
      sans: fontVar("--font-figtree", "system-ui, sans-serif"),
      dense,
    });
    if (!scene) return;

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let start = performance.now();
    let scrollBoost = 0;
    let raf = 0;
    let visible = true;
    let running = false;

    const size = () => {
      const r = wrap.getBoundingClientRect();
      scene.resize(r.width, r.height, Math.min(window.devicePixelRatio || 1, 2));
    };

    const frame = (now: number) => {
      const t = Math.max((now - start) / 1000, scrollBoost);
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;
      scene.render(t, now, mouse, true);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const still = () => scene.render(INTRO_END + 1, performance.now(), { x: 0, y: 0 }, false);

    size();
    if (reduced) still();
    else play();

    const ro = new ResizeObserver(() => {
      size();
      if (reduced) still();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) play();
      else pause();
    });
    io.observe(wrap);

    const onVis = () => {
      if (document.hidden) pause();
      else if (visible) play();
    };
    document.addEventListener("visibilitychange", onVis);

    // Scrolling through the hero fast-forwards the intro
    const onScroll = () => {
      const r = wrap.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
      scrollBoost = Math.max(scrollBoost, (p - 0.45) * 2.4 * INTRO_END);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Fonts arrive after first paint; restart the clock once so typing uses them
    document.fonts?.ready.then(() => {
      if (performance.now() - start < 600) start = performance.now();
      if (reduced) still();
    });

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <figure className="relative m-0 h-full w-full">
      <div ref={wrapRef} className="absolute inset-0">
        <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      </div>
      <figcaption className="sr-only">
        Animated diagram of software evolving into an intelligent system: {STAGES.join(", then ")}. A hand-written
        ticket-routing function emits data, which feeds a model, which drives planner, retriever and executor agents
        that power a support copilot, a demand forecast and a document AI application.
      </figcaption>
    </figure>
  );
}
