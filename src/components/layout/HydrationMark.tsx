"use client";

import { useEffect } from "react";

/**
 * Rendered last inside a page. Its effect runs once the page's own tree has
 * hydrated, so global DOM animation (MotionProvider) can safely begin.
 */
export function HydrationMark() {
  useEffect(() => {
    (window as unknown as { __pageHydrated?: boolean }).__pageHydrated = true;
    window.dispatchEvent(new Event("page-hydrated"));
    return () => {
      (window as unknown as { __pageHydrated?: boolean }).__pageHydrated = false;
    };
  }, []);
  return null;
}
