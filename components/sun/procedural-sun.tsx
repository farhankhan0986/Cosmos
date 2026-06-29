"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS star used as the default centerpiece of the Sun hero and as the
 * graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Like its black-hole and Earth siblings it is stylized
 * rather than physically exact:
 *
 *   pulsing corona → mid-glow → rotating photosphere (granulation + sunspots)
 *   → limb darkening → a hot central highlight.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one diameter (-50%) wraps seamlessly. Unlike Earth there
 * is no day/night terminator - a star lights itself.
 */

/** The luminous body: bright core fading to a hot orange edge. */
const PHOTOSPHERE =
  "radial-gradient(circle at 42% 38%, #fff3cf 0%, var(--color-solar) 44%, var(--color-solar-deep) 100%)";

/** Granulation cells + a few dark sunspots, scrolled across the surface. */
const GRANULES = [
  "radial-gradient(ellipse 9% 9% at 20% 32%, color-mix(in oklab, #fff6d8 90%, transparent) 0%, transparent 55%)",
  "radial-gradient(ellipse 7% 7% at 33% 58%, color-mix(in oklab, var(--color-corona) 85%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 11% 8% at 46% 28%, color-mix(in oklab, #fff0c4 80%, transparent) 0%, transparent 56%)",
  "radial-gradient(ellipse 6% 6% at 58% 50%, color-mix(in oklab, var(--color-corona) 80%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 8% 8% at 72% 36%, color-mix(in oklab, #fff6d8 78%, transparent) 0%, transparent 56%)",
  "radial-gradient(ellipse 7% 7% at 84% 60%, color-mix(in oklab, var(--color-corona) 75%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 10% 7% at 12% 68%, color-mix(in oklab, #fff0c4 72%, transparent) 0%, transparent 56%)",
  // sunspots  cooler, darker pools
  "radial-gradient(ellipse 5% 5% at 38% 42%, color-mix(in oklab, var(--color-solar-deep) 80%, #3a1200) 0%, transparent 60%)",
  "radial-gradient(ellipse 4% 4% at 64% 64%, color-mix(in oklab, var(--color-solar-deep) 85%, #3a1200) 0%, transparent 62%)",
].join(", ");

export function ProceduralSun({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_12s_ease-in-out_infinite]"
        style={{ width: "clamp(280px, 62vmin, 720px)" }}
      >
        {/* Outer corona  vast, soft, pulsing halo of plasma */}
        <div
          className="absolute inset-[-36%] rounded-full opacity-70 blur-[80px] animate-[sun-pulse_7s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-solar) 70%, transparent) 0%, color-mix(in oklab, var(--color-plasma) 30%, transparent) 38%, transparent 70%)",
          }}
        />

        {/* Mid corona  tighter, brighter ring of light */}
        <div
          className="absolute inset-[-12%] rounded-full opacity-80 blur-[40px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-corona) 75%, transparent) 0%, color-mix(in oklab, var(--color-solar) 35%, transparent) 50%, transparent 72%)",
          }}
        />

        {/* Photosphere body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ backgroundImage: PHOTOSPHERE }}
        >
          {/* Rotating granulation (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[earth-spin_60s_linear_infinite] opacity-60 mix-blend-overlay">
            <div className="h-full w-1/2" style={{ backgroundImage: GRANULES }} />
            <div className="h-full w-1/2" style={{ backgroundImage: GRANULES }} />
          </div>

          {/* Limb darkening  edges cool to a deep, reddish rim */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, transparent 52%, color-mix(in oklab, var(--color-solar-deep) 55%, transparent) 86%, color-mix(in oklab, #3a1200 70%, transparent) 100%)",
            }}
          />

          {/* Hot central highlight  keeps the sphere reading as a sphere */}
          <div
            className="absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse 50% 50% at 42% 38%, #fff7e2 0%, transparent 42%)",
            }}
          />
        </div>

        {/* Faint inner rim glow hugging the limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 72%, color-mix(in oklab, var(--color-corona) 80%, transparent) 85%, transparent 94%)",
          }}
        />
      </div>
    </div>
  );
}
