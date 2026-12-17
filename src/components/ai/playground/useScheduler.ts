"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Timeline helper for simulations. All timeouts live in a ref and are cleared
 * on reset and unmount. With reduced motion every step runs immediately (in
 * order), so the demo jumps straight to its end state.
 */
export function useScheduler() {
  const reduced = useReducedMotion();
  const timers = useRef<number[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clear, [clear]);

  /** Schedule callbacks at absolute offsets (ms) from now. */
  const run = useCallback(
    (steps: { at: number; fn: () => void }[]) => {
      clear();
      for (const s of steps) {
        timers.current.push(window.setTimeout(s.fn, reduced ? 0 : s.at));
      }
    },
    [clear, reduced],
  );

  return { run, clear, reduced };
}

/** Simulated clock label, e.g. 1240 → "00:01.240". */
export function clock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}.${String(ms % 1000).padStart(3, "0")}`;
}
