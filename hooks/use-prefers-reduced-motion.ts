"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// Default to the calm, motion-free variant during SSR / first paint.
function getServerSnapshot() {
  return true;
}

/**
 * Tracks the user's reduced-motion preference.
 *
 * Framer Motion ships its own `useReducedMotion`, but the canvas starfield, the
 * GSAP parallax and the video stage live partly outside React's render cycle,
 * so they need a plain boolean. `useSyncExternalStore` keeps this tear-free and
 * hydration-safe without calling setState inside an effect.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
