"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

/** Must match the `.hero-frame` sequence media query in globals.css. */
export const SEQ_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const inOut = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const out = (k: number) => 1 - Math.pow(1 - k, 3);

// Timeline (fractions of the pinned scroll)
const MOVE = [0, 0.28] as const; // slide in from the right to centre
const COPY = [0.02, 0.16] as const; // headline + client strip leave
const OPEN = [0.24, 0.42] as const; // lid opens, camera lowers to face the screen
const POWER = [0.36, 0.44] as const; // display wakes
const SCREENS = [0.44, 0.98] as const; // five screen states share this span
const ECO = [0.84, 0.97] as const; // ecosystem nodes connect
const FOLLOW = [0, 0.1] as const; // cursor follow fades out as scrolling begins
const FADE = 0.03; // screen cross-fade width
const SEQ_VARS = ["--lx", "--ly", "--ls", "--cx", "--cy", "--lid", "--power", "--copy", "--eco", "--glow", "--follow"];
const TILT = 6; // max cursor-follow lean, degrees

/**
 * Pinned, scroll-scrubbed hero sequence. Every frame is a pure function of
 * scroll progress written to CSS variables on the frame, so it reverses
 * exactly and React never re-renders while scrolling. Below 1024px or with
 * reduced motion nothing here runs and CSS shows the finished, open laptop.
 */
export function LaptopHero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const screens = gsap.utils.toArray<HTMLElement>("[data-screen]", root);
    const captions = gsap.utils.toArray<HTMLElement>("[data-caption]", root);
    const segs = gsap.utils.toArray<HTMLElement>("[data-seg]", root);
    const copy = gsap.utils.toArray<HTMLElement>("[data-copy]", root);
    const counts = screens.map((s) => gsap.utils.toArray<HTMLElement>("[data-count]", s));
    const mm = gsap.matchMedia();

    mm.add(SEQ_QUERY, () => {
      const n = screens.length;
      const span = (SCREENS[1] - SCREENS[0]) / n;
      let W = window.innerWidth;
      let H = window.innerHeight;
      const set = (k: string, v: string) => root.style.setProperty(k, v);

      const render = (p: number) => {
        const m = inOut(seg(p, ...MOVE));
        const o = inOut(seg(p, ...OPEN));
        const end = inOut(seg(p, ...ECO));
        const drift = seg(p, ...SCREENS);

        set("--lx", `${lerp(W * 0.25, 0, m).toFixed(1)}px`);
        // The closed laptop hangs below its hinge, so lift it to sit on the
        // vertical centre; opening the lid raises the mass, so the lift eases off.
        set("--ly", `${(lerp(-H * 0.26, -H * 0.22, m) + o * H * 0.22 - end * H * 0.03).toFixed(1)}px`);
        set("--ls", (lerp(0.56, 0.78, m) + o * 0.04 - end * 0.08).toFixed(4));
        set("--cx", `${(lerp(-50, -44, m) + o * 30 - drift * 3).toFixed(2)}deg`);
        set("--cy", `${(lerp(-8, -10, m) + o * 8 + drift * 9).toFixed(2)}deg`);
                set("--lid", `${lerp(-90, 14, o).toFixed(2)}deg`);
        set("--power", out(seg(p, ...POWER)).toFixed(3));
        set("--copy", inOut(seg(p, ...COPY)).toFixed(4));
        set("--follow", (1 - inOut(seg(p, ...FOLLOW))).toFixed(4));
        set("--eco", end.toFixed(4));
        set("--glow", p.toFixed(4));
        copy.forEach((c) => (c.style.visibility = p > COPY[1] + 0.01 ? "hidden" : ""));

        // Screens: each owns an equal slice; its own --sp runs 0 → 1 over
        // the first 85% of the slice, then holds while the next fades in.
        let active = -1;
        screens.forEach((s, i) => {
          const a = SCREENS[0] + i * span;
          const b = a + span;
          const fadeIn = i === 0 ? 1 : seg(p, a - FADE, a);
          const fadeOut = i === n - 1 ? 1 : 1 - seg(p, b - FADE, b);
          const vis = Math.min(fadeIn, fadeOut) * (p >= a - FADE ? 1 : 0);
          const sp = seg(p, a, a + span * 0.85);
          s.style.opacity = vis.toFixed(3);
          s.style.setProperty("--sp", sp.toFixed(4));
          counts[i].forEach((el) => {
            const k = out(clamp((sp - Number(el.dataset.t || 0)) * 2.5));
            el.textContent = Math.round(Number(el.dataset.count) * k).toLocaleString("en-US");
          });
          if (p >= a - FADE / 2) active = i;
          if (captions[i]) captions[i].style.opacity = (vis * seg(p, SCREENS[0] - 0.02, SCREENS[0] + 0.02)).toFixed(3);
        });
        segs.forEach((g, i) => {
          const a = SCREENS[0] + i * span;
          g.style.setProperty("--k", seg(p, a, a + span).toFixed(4));
        });
        root.dataset.screen = String(active);
      };

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "+=450%",
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => {
          W = window.innerWidth;
          H = window.innerHeight;
          render(self.progress);
        },
      });
      render(st.progress);

      // Exit snap: once only ~30% of the hero is left on screen, glide on to
      // the next section instead of making the user scroll through the
      // transition band. Scrolling back up a little returns to the hero's end.
      const section = root.closest("section")!;
      const next = section.parentElement?.querySelector<HTMLElement>("section#awards");
      const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72;
      let snapping = false;
      // Only snap user scrolling headed somewhere inside the band between the
      // two stops; anchor-link jumps (tagged `jump`) and fast flings pass through.
      const snapTo = (y: number) => {
        const lenis = getLenis();
        if (!lenis || snapping || lenis.userData?.jump) return;
        const from = lenis.animatedScroll;
        const lo = Math.min(from, y) - 2;
        const hi = Math.max(from, y) + 2;
        if (lenis.targetScroll < lo || lenis.targetScroll > hi) return;
        snapping = true;
        lenis.scrollTo(y, { duration: 1.2, lock: true, onComplete: () => (snapping = false) });
      };
      const snaps = next
        ? [
            ScrollTrigger.create({
              trigger: section,
              start: "bottom 30%",
              onEnter: () => snapTo(next.getBoundingClientRect().top + window.scrollY - navH()),
            }),
            ScrollTrigger.create({
              trigger: next,
              start: "top 30%",
              onLeaveBack: () => snapTo(section.getBoundingClientRect().bottom + window.scrollY - window.innerHeight),
            }),
          ]
        : [];

      return () => {
        st.kill();
        snaps.forEach((s) => s.kill());
        SEQ_VARS.forEach((v) => root.style.removeProperty(v));
        delete root.dataset.screen;
        [...screens, ...captions, ...segs, ...copy].forEach((el) => el.removeAttribute("style"));
        counts.flat().forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("en-US")));
      };
    });

    // Cursor follow: the laptop leans a few degrees toward the pointer and
    // settles back when it leaves the window. Mouse/trackpad only. In the
    // pinned sequence it only applies to the opening view (see --follow).
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const toX = gsap.quickTo(root, "--tx", { duration: 1.1, ease: "power3.out" });
      const toY = gsap.quickTo(root, "--ty", { duration: 1.1, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        toX(-ny * TILT);
        toY(nx * TILT);
      };
      const onLeave = () => {
        toX(0);
        toY(0);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        root.style.removeProperty("--tx");
        root.style.removeProperty("--ty");
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="hero-frame">
      {children}
    </div>
  );
}
