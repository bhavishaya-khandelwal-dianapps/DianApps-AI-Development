"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is near the viewport. `once` keeps it true after
 * the first hit (for lazy mounting); otherwise it follows visibility (for
 * pausing animation loops off-screen).
 */
export function useInView<T extends Element>({ rootMargin = "0px", once = false } = {}) {
  const ref = useRef<T>(null);
  // Browsers without IntersectionObserver are treated as always in view
  const [inView, setInView] = useState(() => typeof window !== "undefined" && typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, once]);

  return [ref, inView] as const;
}
