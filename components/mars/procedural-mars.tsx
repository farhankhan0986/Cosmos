"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS Mars used as the default centerpiece of the Mars hero and as the
 * graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Stylised rather than physically exact:
 *
 *   pulsing dust haze → outer rust glow → rotating terrain (craters + canyon) →
 *   polar ice cap overlays → limb darkening → dusty atmosphere rim.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one diameter (-50%) wraps seamlessly.
 */

/** The rusty body: bright ochre core cooling to deep burnt crimson at the limb. */
const SURFACE =
  "radial-gradient(circle at 40% 36%, #e8793a 0%, var(--color-mars) 45%, var(--color-mars-deep) 100%)";

/** Terrain features: craters, Valles Marineris canyon shadow, highland patches. */
const TERRAIN = [
  // Highland ochre patches
  "radial-gradient(ellipse 14% 8% at 18% 38%, color-mix(in oklab, var(--color-mars-dust) 70%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 10% 10% at 30% 60%, color-mix(in oklab, var(--color-mars-dust) 60%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 12% 7% at 54% 44%, color-mix(in oklab, var(--color-mars-dust) 55%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 9% 9% at 70% 30%, color-mix(in oklab, var(--color-mars-bright) 50%, transparent) 0%, transparent 56%)",
  "radial-gradient(ellipse 11% 6% at 82% 56%, color-mix(in oklab, var(--color-mars-dust) 60%, transparent) 0%, transparent 58%)",
  // Valles Marineris — a long diagonal shadow stripe
  "linear-gradient(105deg, transparent 30%, color-mix(in oklab, var(--color-mars-shadow) 60%, transparent) 44%, color-mix(in oklab, var(--color-mars-shadow) 55%, transparent) 52%, transparent 62%)",
  // Impact craters — dark-edged circles
  "radial-gradient(ellipse 5% 5% at 24% 50%, color-mix(in oklab, var(--color-mars-shadow) 80%, transparent) 0%, transparent 55%)",
  "radial-gradient(ellipse 4% 4% at 62% 28%, color-mix(in oklab, var(--color-mars-shadow) 75%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 6% 4% at 76% 66%, color-mix(in oklab, var(--color-mars-shadow) 70%, transparent) 0%, transparent 54%)",
  "radial-gradient(ellipse 3% 3% at 45% 72%, color-mix(in oklab, var(--color-mars-shadow) 65%, transparent) 0%, transparent 56%)",
  // Olympus Mons bright summit (huge shield volcano)
  "radial-gradient(ellipse 7% 5% at 88% 36%, color-mix(in oklab, var(--color-mars-bright) 65%, transparent) 0%, transparent 58%)",
].join(", ");

export function ProceduralMars({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_14s_ease-in-out_infinite]"
        style={{ width: "clamp(260px, 60vmin, 700px)" }}
      >
        {/* Outer dust haze — wide, diffuse, pulsing rust atmosphere */}
        <div
          className="absolute inset-[-40%] rounded-full opacity-60 blur-[90px] animate-[mars-dust_9s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-mars) 60%, transparent) 0%, color-mix(in oklab, var(--color-mars-deep) 28%, transparent) 42%, transparent 70%)",
          }}
        />

        {/* Mid atmosphere ring — tighter dust haze */}
        <div
          className="absolute inset-[-14%] rounded-full opacity-70 blur-[36px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-mars-dust) 55%, transparent) 0%, color-mix(in oklab, var(--color-mars) 25%, transparent) 52%, transparent 70%)",
          }}
        />

        {/* Globe body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ backgroundImage: SURFACE }}
        >
          {/* Rotating terrain strip (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[mars-spin_80s_linear_infinite] opacity-70 mix-blend-overlay">
            <div className="h-full w-1/2" style={{ backgroundImage: TERRAIN }} />
            <div className="h-full w-1/2" style={{ backgroundImage: TERRAIN }} />
          </div>

          {/* North polar ice cap — bright white oval near the top */}
          <div
            className="absolute left-1/2 top-[4%] h-[18%] w-[30%] -translate-x-1/2 rounded-[50%] opacity-80 blur-[4px] mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse, color-mix(in oklab, var(--color-mars-ice) 90%, transparent) 0%, color-mix(in oklab, var(--color-mars-ice) 40%, transparent) 55%, transparent 80%)",
            }}
          />

          {/* South polar ice cap — smaller, partially visible at the bottom */}
          <div
            className="absolute bottom-[2%] left-1/2 h-[12%] w-[22%] -translate-x-1/2 rounded-[50%] opacity-60 blur-[3px] mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse, color-mix(in oklab, var(--color-mars-ice) 85%, transparent) 0%, color-mix(in oklab, var(--color-mars-ice) 30%, transparent) 55%, transparent 80%)",
            }}
          />

          {/* Limb darkening — edges cool into deep shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, transparent 50%, color-mix(in oklab, var(--color-mars-deep) 60%, transparent) 82%, color-mix(in oklab, var(--color-mars-shadow) 80%, transparent) 100%)",
            }}
          />

          {/* Specular highlight — dusty, diffuse — keeps sphere reading as 3-D */}
          <div
            className="absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse 48% 44% at 40% 36%, color-mix(in oklab, var(--color-mars-dust) 55%, transparent) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Faint dust-atmosphere rim hugging the limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 68%, color-mix(in oklab, var(--color-mars-dust) 70%, transparent) 82%, transparent 92%)",
          }}
        />
      </div>
    </div>
  );
}
