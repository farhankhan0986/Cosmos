"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS Neptune used as the default centerpiece of the Neptune hero and
 * as the graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Stylised rather than physically exact:
 *
 *   pulsing wind haze → outer azure glow → rotating cloud bands (with the
 *   Great Dark Spot + bright methane cirrus) → limb darkening → icy rim.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one diameter (-50%) wraps seamlessly. Unlike Mars there
 * is no solid terrain — just deep, banded atmosphere in constant motion.
 */

/** The ice-giant body: bright azure core deepening to indigo at the limb. */
const SURFACE =
  "radial-gradient(circle at 40% 36%, var(--color-neptune-bright) 0%, var(--color-neptune) 45%, var(--color-neptune-deep) 100%)";

/** Latitudinal cloud bands, the Great Dark Spot, and bright methane cirrus. */
const BANDS = [
  // Broad darker belts
  "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--color-neptune-deep) 32%, transparent) 28%, transparent 38%)",
  "linear-gradient(180deg, transparent 54%, color-mix(in oklab, var(--color-neptune-deep) 28%, transparent) 62%, transparent 72%)",
  // The Great Dark Spot — a large storm oval
  "radial-gradient(ellipse 16% 10% at 62% 46%, color-mix(in oklab, var(--color-neptune-storm) 90%, transparent) 0%, transparent 62%)",
  // The bright companion cloud that races alongside it ("Scooter")
  "radial-gradient(ellipse 6% 4% at 75% 40%, color-mix(in oklab, var(--color-neptune-ice) 90%, transparent) 0%, transparent 58%)",
  // Scattered bright methane cirrus streaks
  "radial-gradient(ellipse 10% 3% at 25% 26%, color-mix(in oklab, var(--color-neptune-ice) 70%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 8% 3% at 40% 62%, color-mix(in oklab, var(--color-neptune-ice) 58%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 12% 3% at 14% 70%, color-mix(in oklab, var(--color-neptune-bright) 55%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 9% 3% at 86% 62%, color-mix(in oklab, var(--color-neptune-bright) 50%, transparent) 0%, transparent 58%)",
].join(", ");

export function ProceduralNeptune({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_14s_ease-in-out_infinite]"
        style={{ width: "clamp(260px, 60vmin, 700px)" }}
      >
        {/* Outer wind haze — wide, diffuse, pulsing azure atmosphere */}
        <div
          className="absolute inset-[-40%] rounded-full opacity-60 blur-[90px] animate-[neptune-haze_8s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-neptune) 60%, transparent) 0%, color-mix(in oklab, var(--color-neptune-deep) 30%, transparent) 42%, transparent 70%)",
          }}
        />

        {/* Mid atmosphere ring — tighter azure haze */}
        <div
          className="absolute inset-[-14%] rounded-full opacity-70 blur-[36px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-neptune-bright) 50%, transparent) 0%, color-mix(in oklab, var(--color-neptune) 25%, transparent) 52%, transparent 70%)",
          }}
        />

        {/* Globe body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ backgroundImage: SURFACE }}
        >
          {/* Rotating cloud-band strip (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[neptune-spin_70s_linear_infinite] opacity-75 mix-blend-overlay">
            <div className="h-full w-1/2" style={{ backgroundImage: BANDS }} />
            <div className="h-full w-1/2" style={{ backgroundImage: BANDS }} />
          </div>

          {/* Limb darkening — edges deepen into indigo shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, transparent 50%, color-mix(in oklab, var(--color-neptune-deep) 60%, transparent) 82%, color-mix(in oklab, #05091f 80%, transparent) 100%)",
            }}
          />

          {/* Specular highlight — keeps the sphere reading as 3-D */}
          <div
            className="absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse 48% 44% at 40% 36%, color-mix(in oklab, var(--color-neptune-ice) 45%, transparent) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Faint icy atmosphere rim hugging the limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 68%, color-mix(in oklab, var(--color-neptune-bright) 70%, transparent) 82%, transparent 92%)",
          }}
        />
      </div>
    </div>
  );
}
