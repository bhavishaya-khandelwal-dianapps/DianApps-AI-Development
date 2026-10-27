"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  /** "load" plays immediately (above the fold); "view" plays when scrolled into view. */
  play?: "load" | "view";
  delay?: number;
};

/**
 * Words resolve from blurred to sharp, one after another. The full text is
 * server-rendered, so it stays crawlable and readable without JS.
 */
export function BlurWords({ text, as = "span", id, className, play = "view", delay = 0 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) return;
    const words = el.querySelectorAll("[data-bw]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, filter: "blur(14px)", y: "0.22em" },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 1.2,
          stagger: 0.075,
          ease: "expo.out",
          delay,
          scrollTrigger: play === "view" ? { trigger: el, start: "top 85%", once: true } : undefined,
          clearProps: "filter",
        },
      );
    }, el);
    return () => ctx.revert();
  }, [play, delay]);

  const parts = text.split(" ");
  const Tag = as;
  return (
    <Tag ref={ref} id={id} className={className}>
      {parts.map((w, i) => (
        <span key={i}>
          <span data-bw className="inline-block">
            {w}
          </span>
          {i < parts.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
