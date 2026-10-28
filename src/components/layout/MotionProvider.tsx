"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";

/**
 * Site-wide motion: Lenis smooth scrolling (skipped for reduced motion) and
 * batched `[data-reveal]` entrances. Re-scans on route change.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Continuous lerp smoothing (not a fixed-duration glide per wheel tick),
    // so successive ticks blend into one motion; slightly damped wheel
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchor links go through Lenis so the easing stays consistent.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href^='#'], a[href^='/#']") as HTMLAnchorElement | null;
      if (!a || e.metaKey || e.ctrlKey) return;
      const hash = a.getAttribute("href")!.replace(/^\//, "");
      if (a.getAttribute("href")!.startsWith("/#") && window.location.pathname !== "/") return;
      const target = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
      if (!target) return;
      e.preventDefault();
      // Tagged so scroll snaps along the way (e.g. the hero exit) stand aside.
      lenis.scrollTo(target, { offset: -80, userData: { jump: true } });
      history.pushState(null, "", hash);
      // Move focus for keyboard and assistive-tech users.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.remove("motion-ok");
      return;
    }
    root.classList.add("reveal-ready");
    let ctx: gsap.Context | undefined;
    let raf = 0;
    // Wait until the page tree has hydrated (HydrationMark) before GSAP writes
    // inline styles; otherwise React reports a hydration mismatch.
    const start = () => {
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          ctx = gsap.context(() => {
            ScrollTrigger.batch("[data-reveal]", {
              start: "top 88%",
              once: true,
              onEnter: (els) =>
                gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, overwrite: true }),
            });
          });
          ScrollTrigger.refresh();
        });
      });
    };
    if ((window as unknown as { __pageHydrated?: boolean }).__pageHydrated) start();
    else window.addEventListener("page-hydrated", start, { once: true });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("page-hydrated", start);
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
