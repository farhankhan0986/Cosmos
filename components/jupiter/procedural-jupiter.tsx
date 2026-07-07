"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS Jupiter used as the default centerpiece of the Jupiter hero and
 * as the graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Stylised rather than physically exact:
 *
 *   pulsing storm haze → outer tan glow → rotating cloud bands (with the
 *   Great Red Spot + a smaller pale storm) → limb darkening → warm rim.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one diameter (-50%) wraps seamlessly. Like Neptune,
 * there is no solid terrain here — just deep, banded gas in constant motion.
 */

/** The gas-giant body: pale cream core deepening to brown at the limb. */
const SURFACE =
  "radial-gradient(circle at 40% 36%, var(--color-jupiter-bright) 0%, var(--color-jupiter) 45%, var(--color-jupiter-deep) 100%)";

/** Alternating light/dark cloud bands, the Great Red Spot, and a pale storm. */
const BANDS = [
  // Alternating belts and zones running across the globe
  "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--color-jupiter-deep) 45%, transparent) 10%, transparent 18%)",
  "linear-gradient(180deg, transparent 24%, color-mix(in oklab, var(--color-jupiter-bright) 40%, transparent) 32%, transparent 40%)",
  "linear-gradient(180deg, transparent 46%, color-mix(in oklab, var(--color-jupiter-band) 50%, transparent) 54%, transparent 62%)",
  "linear-gradient(180deg, transparent 68%, color-mix(in oklab, var(--color-jupiter-deep) 40%, transparent) 76%, transparent 84%)",
  "linear-gradient(180deg, transparent 88%, color-mix(in oklab, var(--color-jupiter-bright) 35%, transparent) 96%, transparent 100%)",
  // The Great Red Spot — a large storm oval
  "radial-gradient(ellipse 17% 11% at 64% 58%, color-mix(in oklab, var(--color-jupiter-red) 92%, transparent) 0%, transparent 62%)",
  // A smaller pale storm elsewhere on the globe
  "radial-gradient(ellipse 7% 5% at 28% 34%, color-mix(in oklab, var(--color-jupiter-bright) 85%, white) 0%, transparent 60%)",
  // Wispy streaks of turbulence along the band edges
  "radial-gradient(ellipse 10% 2% at 40% 24%, color-mix(in oklab, var(--color-jupiter-deep) 55%, transparent) 0%, transparent 58%)",
  "radial-gradient(ellipse 12% 2% at 70% 70%, color-mix(in oklab, var(--color-jupiter-deep) 50%, transparent) 0%, transparent 58%)",
].join(", ");

export function ProceduralJupiter({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_14s_ease-in-out_infinite]"
        style={{ width: "clamp(300px, 68vmin, 820px)" }}
      >
        {/* Outer storm haze — wide, diffuse, pulsing warm atmosphere */}
        <div
          className="absolute inset-[-38%] rounded-full opacity-55 blur-[90px] animate-[jupiter-haze_8s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-jupiter) 55%, transparent) 0%, color-mix(in oklab, var(--color-jupiter-deep) 26%, transparent) 42%, transparent 70%)",
          }}
        />

        {/* Mid atmosphere ring — tighter warm haze */}
        <div
          className="absolute inset-[-13%] rounded-full opacity-65 blur-[34px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-jupiter-bright) 45%, transparent) 0%, color-mix(in oklab, var(--color-jupiter) 22%, transparent) 52%, transparent 70%)",
          }}
        />

        {/* Globe body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ backgroundImage: SURFACE }}
        >
          {/* Rotating cloud-band strip (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[jupiter-spin_50s_linear_infinite] opacity-80 mix-blend-overlay">
            <div className="h-full w-1/2" style={{ backgroundImage: BANDS }} />
            <div className="h-full w-1/2" style={{ backgroundImage: BANDS }} />
          </div>

          {/* Limb darkening — edges deepen into warm brown shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, transparent 50%, color-mix(in oklab, var(--color-jupiter-deep) 55%, transparent) 82%, color-mix(in oklab, #2a1608 78%, transparent) 100%)",
            }}
          />

          {/* Specular highlight — keeps the sphere reading as 3-D */}
          <div
            className="absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse 48% 44% at 40% 36%, color-mix(in oklab, var(--color-jupiter-bright) 50%, transparent) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Faint warm atmosphere rim hugging the limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 68%, color-mix(in oklab, var(--color-jupiter-bright) 65%, transparent) 82%, transparent 92%)",
          }}
        />
      </div>
    </div>
  );
}
