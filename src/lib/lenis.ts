import type Lenis from "lenis";

// The page's Lenis instance (created by MotionProvider), for components that
// need programmatic smooth scrolling. Null with reduced motion.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;
