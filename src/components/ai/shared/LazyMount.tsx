"use client";

import { useInView } from "./useInView";

/**
 * Mounts heavy client-only children once the placeholder is within
 * `rootMargin` of the viewport. The placeholder reserves `minHeight` so the
 * layout does not shift when the island arrives.
 */
export function LazyMount({
  children,
  minHeight,
  rootMargin = "600px",
  fallback,
  className = "",
}: {
  children: React.ReactNode;
  minHeight: number | string;
  rootMargin?: string;
  fallback?: React.ReactNode;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin, once: true });
  return (
    <div ref={ref} className={className} style={{ minHeight }}>
      {inView ? children : fallback}
    </div>
  );
}
