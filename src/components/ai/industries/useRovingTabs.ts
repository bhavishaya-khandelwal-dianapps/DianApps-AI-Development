"use client";

import { useCallback, useRef, useState } from "react";

/**
 * WAI-ARIA tabs with automatic activation: arrow keys (both axes), Home and
 * End move focus and selection. The active tab is the only one in tab order.
 */
export function useRovingTabs(count: number) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback((i: number, focus = false) => {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const keys: Record<string, (i: number) => number> = {
        ArrowRight: (i) => (i + 1) % count,
        ArrowDown: (i) => (i + 1) % count,
        ArrowLeft: (i) => (i - 1 + count) % count,
        ArrowUp: (i) => (i - 1 + count) % count,
        Home: () => 0,
        End: () => count - 1,
      };
      const next = keys[e.key];
      if (!next) return;
      e.preventDefault();
      select(next(active), true);
    },
    [active, count, select],
  );

  const tabRef = (i: number) => (el: HTMLButtonElement | null) => {
    tabs.current[i] = el;
  };

  return { active, select, onKeyDown, tabRef };
}
