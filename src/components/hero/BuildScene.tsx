"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * "Live build" hero scene. One anchor product (web dashboard) with a mobile app,
 * an AI agent and a release bar layered in front, plus an activity feed that
 * cycles through work happening across the other disciplines.
 * Server-rendered in its finished state; JS adds entrance, loop and parallax.
 * All UI content is illustrative.
 */

const W = 640;
const H = 560;

const FEED = [
  { c: "#38D3C3", k: "Salesforce", t: "Deal moved to Closed Won" },
  { c: "#C9D1FF", k: "AWS", t: "Auto-scaled API to 6 nodes" },
  { c: "#7FE0A3", k: "Team", t: "2 engineers joined Sprint 14" },
  { c: "#E8E1D2", k: "Code", t: "PR #482 merged · tests passed" },
  { c: "#A8E2FF", k: "Cloud", t: "Migration to new region complete" },
];

function Slot({ x, y, w, h, z, children }: { x: number; y: number; w: number; h?: number; z: number; children: React.ReactNode }) {
  return (
    <div data-slot className="bslot absolute" style={{ left: x, top: y, width: w, height: h, "--z": z } as React.CSSProperties}>
      {children}
    </div>
  );
}

export function BuildScene() {
  const fitRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = fitRef.current!;
    const ro = new ResizeObserver(() => {
      const s = Math.min(fit.clientWidth / W, fit.clientHeight / H);
      fit.style.setProperty("--fit", String(Math.max(0.35, Math.min(s, 1.25))));
    });
    ro.observe(fit);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const stage = stageRef.current!;
    const q = gsap.utils.selector(stage);
    const ctx = gsap.context(() => {
      gsap.from(q("[data-slot]"), { "--enter": -300, opacity: 0, duration: 1.6, stagger: 0.12, ease: "expo.out", delay: 0.2 });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5, delay: 1.2, defaults: { ease: "power2.out" } });

      // Dashboard: skeleton → content, numbers count, chart draws.
      tl.fromTo(q("[data-skel]"), { opacity: 1 }, { opacity: 0, duration: 0.4, stagger: 0.06 }, 0)
        .fromTo(q("[data-fill]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.1)
        .fromTo(q("[data-kpi]"), { textContent: 0 }, { textContent: (_: number, el: HTMLElement) => el.dataset.kpi, duration: 1.4, snap: { textContent: 1 } }, 0.3)
        .fromTo(q("[data-chart-line]"), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0.5)
        .fromTo(q("[data-chart-area]"), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.6)
        .fromTo(q("[data-chart-dot]"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(3)" }, 2.2);

      // Mobile app.
      tl.fromTo(q("[data-phone-item]"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.15 }, 0.8)
        .fromTo(q("[data-toast]"), { opacity: 0, y: 16, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(2)" }, 2.6)
        .to(q("[data-toast]"), { opacity: 0, y: -10, duration: 0.4 }, 6.6);

      // AI agent steps.
      q("[data-step]").forEach((el, i) => {
        const at = 1.4 + i * 1;
        tl.fromTo(el, { opacity: 0.3 }, { opacity: 1, duration: 0.3 }, at)
          .fromTo(el.querySelector("[data-spin]"), { opacity: 1 }, { opacity: 0, duration: 0.15 }, at + 0.8)
          .fromTo(el.querySelector("[data-check]"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)" }, at + 0.8);
      });
      tl.fromTo(q("[data-agent-done]"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4 }, 4.4);

      // Release.
      tl.fromTo(q("[data-deploy-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: "power1.inOut" }, 3.6)
        .fromTo(q("[data-deploy-run]"), { opacity: 1 }, { opacity: 0, duration: 0.2 }, 6.0)
        .fromTo(q("[data-deploy-live]"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, 6.05)
        .to({}, { duration: 1.2 });

      // Activity feed cycles independently of the build loop.
      const items = q("[data-feed]");
      gsap.set(items, { opacity: 0 });
      const feed = gsap.timeline({ repeat: -1, delay: 1.8 });
      items.forEach((el, i) => {
        const at = i * 2.4;
        feed.fromTo(el, { opacity: 0, y: 18, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "expo.out" }, at)
          .to(el, { opacity: 0, y: -14, duration: 0.4, ease: "power2.in" }, at + 2);
      });

      // Exploded depth as the hero scrolls away (reversible).
      gsap.fromTo(
        stage,
        { "--spread": 1, rotateX: 8, rotateY: -12 },
        { "--spread": 1.9, rotateX: 16, rotateY: -20, ease: "none", scrollTrigger: { trigger: fitRef.current, start: "top 20%", end: "bottom top", scrub: 0.6 } },
      );

      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          tl.play();
          feed.play();
        } else {
          tl.pause();
          feed.pause();
        }
      });
      io.observe(stage);
      return () => io.disconnect();
    }, stage);

    // quickTo can't drive 3D rotations, so use overwriting tweens.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      gsap.to(tiltRef.current, {
        rotateY: (e.clientX / window.innerWidth - 0.5) * 8,
        rotateX: -(e.clientY / window.innerHeight - 0.5) * 6,
        duration: 1.2,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={fitRef} className="relative h-full w-full [perspective:1800px]" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2" style={{ width: W, height: H, transform: "translate(-50%,-50%) scale(var(--fit,1))" }}>
        <div ref={tiltRef} className="h-full w-full [transform-style:preserve-3d]">
          <div
            ref={stageRef}
            className="relative h-full w-full [transform-style:preserve-3d]"
            style={{ transform: "rotateX(8deg) rotateY(-12deg)", "--spread": 1 } as React.CSSProperties}
          >
            {/* Glow plate behind everything */}
            <div className="absolute inset-[8%] rounded-[40px] bg-blue/30 blur-[70px]" style={{ transform: "translateZ(-160px)" }} />

            {/* Anchor: web product */}
            <Slot x={40} y={78} w={560} h={350} z={0}>
              <div className="bcard h-full">
                <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#06d6a0]/70" />
                  <span className="mono ml-3 flex-1 rounded-md bg-white/6 px-3 py-1 text-[11px] text-white/55">app.yourproduct.com</span>
                </div>
                <div className="flex h-[calc(100%-2.6rem)]">
                  <div className="flex w-14 flex-col items-center gap-3 border-r border-white/8 py-4">
                    <span className="h-5 w-5 rounded-md bg-signal" />
                    {[0, 1, 2, 3].map((k) => (
                      <span key={k} className={`h-4 w-4 rounded ${k === 0 ? "bg-white/30" : "bg-white/10"}`} />
                    ))}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="relative mb-4 flex items-center justify-between">
                      <span data-fill className="text-[17px] font-semibold tracking-tight text-white">
                        Operations overview
                      </span>
                      <span data-fill className="rounded-full bg-blue px-3 py-1 text-[10.5px] font-medium text-white">
                        Live
                      </span>
                      <span data-skel className="absolute inset-y-1 left-0 w-1/2 rounded-md bg-white/10 opacity-0" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        ["Active users", "12480", "#4DB5FF", ""],
                        ["Automated tasks", "86", "#A194FF", "%"],
                        ["Response time", "140", "#38D3C3", "ms"],
                      ].map(([l, v, c, u]) => (
                        <div key={l} className="relative rounded-xl bg-white/[0.05] p-3">
                          <span data-fill className="block text-[10.5px] text-white/55">
                            {l}
                          </span>
                          <span data-fill className="mt-1 block text-[22px] font-semibold tracking-tight" style={{ color: c }}>
                            <span data-kpi={v}>{v}</span>
                            <span className="text-[13px]">{u}</span>
                          </span>
                          <span data-skel className="absolute inset-3 rounded-md bg-white/8 opacity-0" />
                        </div>
                      ))}
                    </div>
                    <div className="relative mt-3 h-[150px] rounded-xl bg-white/[0.04] p-3">
                      <svg viewBox="0 0 440 120" className="h-full w-full overflow-visible" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="hs-area" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0" stopColor="#4DB5FF" stopOpacity="0.4" />
                            <stop offset="1" stopColor="#4DB5FF" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {[30, 60, 90].map((y) => (
                          <line key={y} x1="0" x2="440" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
                        ))}
                        <path data-chart-area d="M0 96 C 50 92, 70 70, 110 72 S 170 44, 220 50 S 300 24, 340 30 S 410 10, 440 12 L440 120 L0 120Z" fill="url(#hs-area)" />
                        <path data-chart-line d="M0 96 C 50 92, 70 70, 110 72 S 170 44, 220 50 S 300 24, 340 30 S 410 10, 440 12" fill="none" stroke="#4DB5FF" strokeWidth="2.5" strokeDasharray="700" />
                        <circle data-chart-dot cx="440" cy="12" r="5" fill="#F06F15" style={{ transformOrigin: "440px 12px" }} />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Slot>

            {/* Release status */}
            <Slot x={330} y={18} w={290} z={110}>
              <div className="bcard flex items-center gap-3 !rounded-2xl px-4 py-3">
                <span className="relative grid h-7 w-7 flex-none place-items-center">
                  <span data-deploy-run className="absolute inset-0 rounded-full border-2 border-white/20 border-t-signal opacity-0 motion-safe:animate-spin" />
                  <span data-deploy-live className="absolute inset-0 grid place-items-center rounded-full bg-signal text-[12px] font-bold text-white">
                    ✓
                  </span>
                </span>
                <span className="flex-1">
                  <span className="block text-[12.5px] font-semibold text-white">Release 2.4 → production</span>
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10">
                    <span data-deploy-bar className="block h-full origin-left rounded-full bg-gradient-to-r from-blue-300 to-signal" />
                  </span>
                </span>
              </div>
            </Slot>

            {/* Activity feed across disciplines */}
            <Slot x={0} y={8} w={300} h={56} z={140}>
              <div className="relative h-full">
                {FEED.map((f, i) => (
                  <div
                    key={f.t}
                    data-feed
                    className={`bcard absolute inset-x-0 top-0 flex items-center gap-3 !rounded-2xl px-4 py-3 ${i === 0 ? "" : "opacity-0"}`}
                  >
                    <span className="grid h-7 w-7 flex-none place-items-center rounded-lg" style={{ background: `${f.c}22` }}>
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: f.c }} />
                    </span>
                    <span className="min-w-0">
                      <span className="mono block text-[9.5px] uppercase tracking-[0.16em]" style={{ color: f.c }}>
                        {f.k}
                      </span>
                      <span className="block truncate text-[12.5px] font-medium text-white">{f.t}</span>
                    </span>
                  </div>
                ))}
              </div>
            </Slot>

            {/* Mobile app */}
            <Slot x={-10} y={250} w={176} h={310} z={90}>
              <div className="bcard h-full !rounded-[30px] p-1.5">
                <div className="relative h-full overflow-hidden rounded-[25px] bg-[#0b1030]">
                  <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-black/70" />
                  <div className="px-3.5 pt-2.5">
                    <p className="text-[10px] text-white/55">Good morning</p>
                    <p className="text-[15px] font-semibold text-white">Your orders</p>
                  </div>
                  <div className="mt-3 space-y-2 px-3">
                    {[
                      ["#6F8DFF", "Fresh bowl", "Arriving in 12 min"],
                      ["#F06F15", "Cold brew", "Preparing"],
                      ["#38D3C3", "Salad box", "Delivered"],
                    ].map(([c, t, s]) => (
                      <div data-phone-item key={t} className="flex items-center gap-2.5 rounded-xl bg-white/[0.07] p-2">
                        <span className="h-8 w-8 rounded-lg" style={{ background: c }} />
                        <span>
                          <span className="block text-[11px] font-medium text-white">{t}</span>
                          <span className="block text-[9px] text-white/55">{s}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                  <div data-toast className="absolute inset-x-3 bottom-12 flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[10.5px] font-semibold text-ink shadow-lg">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-[#06d6a0] text-[9px] text-white">✓</span>
                    Order confirmed
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-white/8 bg-black/20 py-2.5">
                    {[0, 1, 2, 3].map((k) => (
                      <span key={k} className={`h-3.5 w-3.5 rounded ${k === 0 ? "bg-blue-300" : "bg-white/15"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </Slot>

            {/* AI agent */}
            <Slot x={384} y={330} w={276} z={70}>
              <div className="bcard">
                <div className="flex items-center gap-2.5 border-b border-white/8 px-4 py-3">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#A194FF] to-blue">
                    <span className="h-2 w-2 bg-signal" />
                  </span>
                  <span className="text-[12.5px] font-semibold text-white">AI Operations Agent</span>
                  <span className="ml-auto flex items-center gap-1 rounded-full bg-[#06d6a0]/15 px-2 py-0.5 text-[9.5px] text-[#7FE0A3]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7FE0A3] motion-safe:animate-pulse" /> running
                  </span>
                </div>
                <div className="space-y-2 p-3.5">
                  {["Reading invoices from ERP", "Matching records in Salesforce", "Flagging exceptions for review"].map((s) => (
                    <div data-step key={s} className="flex items-center gap-2.5 rounded-lg bg-white/[0.05] px-2.5 py-2 text-[11px] text-white/90">
                      <span className="relative h-4 w-4 flex-none">
                        <span data-spin className="absolute inset-0 rounded-full border-2 border-white/25 border-t-white opacity-0 motion-safe:animate-spin" />
                        <span data-check className="absolute inset-0 grid place-items-center rounded-full bg-[#06d6a0] text-[9px] text-white">
                          ✓
                        </span>
                      </span>
                      {s}
                    </div>
                  ))}
                  <p data-agent-done className="flex items-center gap-2 pt-1 text-[10.5px] text-[#7FE0A3]">
                    <span className="h-2 w-2 bg-signal" /> Summary ready · awaiting human approval
                  </p>
                </div>
              </div>
            </Slot>
          </div>
        </div>
      </div>
    </div>
  );
}
