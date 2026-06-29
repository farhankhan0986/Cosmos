"use client";

/**
 * EarthGlitch
 * -----------
 * A purely decorative, periodic "signal corruption" splash that fires on the
 * Earth hero section every 6-12 seconds.  Each burst lasts ~650ms and is
 * composed of three cheap CSS-animation layers:
 *
 *   1. Horizontal scan-line tear bands  (translateX slices)
 *   2. RGB chromatic-aberration split  (red/cyan channel offset)
 *   3. White-noise static flash  (opacity pulse)
 *
 * Everything is driven by a single active boolean toggled by a JS timer so
 * the browser paints nothing between bursts.  Respects prefers-reduced-motion.
 */

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

// How long one glitch burst lasts (ms).
const BURST_MS = 650;

// Random idle gap between bursts: [MIN, MAX] ms.
const GAP_MIN = 6_000;
const GAP_MAX = 14_000;

function randGap() {
  return GAP_MIN + Math.random() * (GAP_MAX - GAP_MIN);
}

export function EarthGlitch() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduced) return;

    function schedule() {
      timerRef.current = setTimeout(() => {
        // Fire the burst.
        setActive(true);
        // Turn it off after BURST_MS, then schedule the next one.
        timerRef.current = setTimeout(() => {
          setActive(false);
          schedule();
        }, BURST_MS);
      }, randGap());
    }

    schedule();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reduced]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      {/* 1. RGB channel split (red layer) */}
      <div
        className="absolute inset-0 animate-glitch-rgb-r mix-blend-screen"
        style={{
          background:
            "linear-gradient(transparent 15%, rgba(255,30,60,0.09) 48%, rgba(255,30,60,0.05) 52%, transparent 85%)",
        }}
      />

      {/* 2. RGB channel split (cyan layer) */}
      <div
        className="absolute inset-0 animate-glitch-rgb-c mix-blend-screen"
        style={{
          background:
            "linear-gradient(transparent 15%, rgba(0,220,255,0.08) 48%, rgba(0,220,255,0.04) 52%, transparent 85%)",
        }}
      />

      {/* 3. Static flash overlay */}
      <div
        className="absolute inset-0 animate-glitch-flash"
        style={{ background: "rgba(255,255,255,0.03)" }}
      />

      {/* 4. Horizontal tear bands */}
      <GlitchBands />
    </div>
  );
}

/** Randomly-positioned horizontal tear bands. Re-randomised every burst. */
function GlitchBands() {
  const bands = useRef(makeBands()).current;

  return (
    <>
      {bands.map((b, i) => (
        <div
          key={i}
          className="absolute left-0 right-0"
          style={{
            top: `${b.top}%`,
            height: `${b.h}px`,
            transform: `translateX(${b.tx}px)`,
            background: b.white
              ? `rgba(255,255,255,${b.op})`
              : `rgba(0,200,255,${b.op * 0.6})`,
            mixBlendMode: "screen",
          }}
        />
      ))}
    </>
  );
}

function makeBands() {
  const count = 4 + Math.floor(Math.random() * 5);
  return Array.from({ length: count }, () => ({
    top: Math.random() * 96,
    h: 1 + Math.random() * 3,
    tx: (Math.random() - 0.5) * 28,
    op: 0.3 + Math.random() * 0.6,
    white: Math.random() > 0.35,
  }));
}
