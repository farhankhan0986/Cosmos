"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS gravitational object used as the default centerpiece and as the
 * graceful fallback whenever a real looping video is not present in
 * `public/videos/`. It is intentionally stylized rather than physically exact:
 *
 *   outer glow → tilted rotating accretion disk → event horizon → photon ring
 *   → lensed top arc.
 *
 * The black disc (front, upright) occludes the centre of the tilted disk,
 * leaving the hot top + bottom arcs peeking out  the unmistakable silhouette.
 */
export function ProceduralBlackHole({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[eh-breathe_9s_ease-in-out_infinite]"
        style={{ width: "clamp(300px, 72vmin, 880px)" }}
      >
        {/* Outer atmospheric glow */}
        <div
          className="absolute inset-[14%] rounded-full opacity-70 blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-gold) 20%, transparent) 0%, color-mix(in oklab, var(--color-space-blue) 26%, transparent) 38%, transparent 70%)",
          }}
        />

        {/* Accretion disk  tilted plane, swirling conic gradient masked to a ring */}
        <div
          className="absolute inset-0 grid place-items-center"
          style={{ perspective: "1100px" }}
        >
          <div
            className="relative h-full w-full"
            style={{ transform: "rotateX(75deg)", transformStyle: "preserve-3d" }}
          >
            {/* hot swirling matter */}
            <div
              className="absolute inset-0 rounded-full animate-[eh-spin_26s_linear_infinite] blur-[2px]"
              style={{
                background:
                  "conic-gradient(from 30deg, transparent 0deg, color-mix(in oklab, var(--color-gold) 70%, transparent) 36deg, var(--color-mist) 64deg, color-mix(in oklab, var(--color-ember) 80%, transparent) 104deg, transparent 168deg, color-mix(in oklab, var(--color-gold) 50%, transparent) 286deg, var(--color-mist) 320deg, transparent 360deg)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 33%, #000 41%, #000 86%, transparent 97%)",
                maskImage:
                  "radial-gradient(circle, transparent 33%, #000 41%, #000 86%, transparent 97%)",
              }}
            />
            {/* slower counter-rotating dust for depth */}
            <div
              className="absolute inset-0 rounded-full animate-[eh-spin-rev_44s_linear_infinite] opacity-60 blur-[6px]"
              style={{
                background:
                  "conic-gradient(from 200deg, transparent 0deg, color-mix(in oklab, var(--color-ember) 45%, transparent) 80deg, transparent 200deg, color-mix(in oklab, var(--color-gold) 35%, transparent) 320deg, transparent 360deg)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 36%, #000 46%, #000 90%, transparent 99%)",
                maskImage:
                  "radial-gradient(circle, transparent 36%, #000 46%, #000 90%, transparent 99%)",
              }}
            />
          </div>
        </div>

        {/* Event horizon  pure-black sphere with a faint cool rim */}
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="relative aspect-square w-[40%] rounded-full bg-black"
            style={{
              boxShadow:
                "inset 0 0 40px 4px rgba(0,0,0,0.9), 0 0 0 1px color-mix(in oklab, var(--color-space-blue) 50%, transparent)",
            }}
          >
            {/* photon ring hugging the horizon */}
            <div
              className="absolute inset-[3%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, transparent 64%, color-mix(in oklab, var(--color-gold-soft) 90%, transparent) 70%, var(--color-mist) 73%, transparent 80%)",
                filter: "blur(0.5px)",
              }}
            />
          </div>
        </div>

        {/* Lensed light bent over the top of the horizon */}
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="aspect-square w-[46%] rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(ellipse 70% 52% at 50% 18%, var(--color-mist) 0%, color-mix(in oklab, var(--color-gold-soft) 85%, transparent) 22%, transparent 46%)",
              filter: "blur(3px)",
            }}
          />
        </div>

        {/* Doppler asymmetry  one side of the disk runs brighter/cooler */}
        <div
          className="absolute inset-0 rounded-full mix-blend-screen"
          style={{
            background:
              "linear-gradient(105deg, color-mix(in oklab, var(--color-space-blue) 22%, transparent) 0%, transparent 38%, transparent 64%, color-mix(in oklab, var(--color-gold) 10%, transparent) 100%)",
          }}
        />
      </div>
    </div>
  );
}
