"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS planet used as the default centerpiece of the Earth hero and as the
 * graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Like its black-hole sibling it is stylized rather than
 * physically exact:
 *
 *   atmospheric halo → rotating ocean+continents → drifting cloud deck →
 *   day/night terminator → spherical limb-darkening → glowing Rayleigh rim.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one planet-width (-50%) wraps seamlessly. The globe is lit
 * from the upper-left to match the cool wash used across the rest of the scene.
 */

/** Stylized landmasses: layered green/arid blobs floating over the ocean. */
const CONTINENTS = [
  // Africa / Europe-ish mass, left third
  "radial-gradient(ellipse 10% 20% at 16% 42%, color-mix(in oklab, var(--color-land) 95%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 7% 12% at 21% 24%, color-mix(in oklab, var(--color-land) 80%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 5% 9% at 13% 60%, color-mix(in oklab, var(--color-land-arid) 85%, transparent) 0%, transparent 60%)",
  // Asia sprawl, center
  "radial-gradient(ellipse 14% 16% at 40% 30%, color-mix(in oklab, var(--color-land) 88%, transparent) 0%, transparent 64%)",
  "radial-gradient(ellipse 6% 8% at 47% 46%, color-mix(in oklab, var(--color-land-arid) 70%, transparent) 0%, transparent 60%)",
  // Australia, lower center
  "radial-gradient(ellipse 6% 8% at 52% 70%, color-mix(in oklab, var(--color-land-arid) 88%, transparent) 0%, transparent 60%)",
  // Americas, right third
  "radial-gradient(ellipse 6% 22% at 74% 44%, color-mix(in oklab, var(--color-land) 90%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 8% 12% at 80% 26%, color-mix(in oklab, var(--color-land) 82%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 5% 12% at 70% 70%, color-mix(in oklab, var(--color-land) 78%, transparent) 0%, transparent 62%)",
].join(", ");

const OCEAN =
  "radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--color-ocean) 92%, white 8%) 0%, var(--color-ocean) 40%, var(--color-ocean-deep) 100%)";

/** Soft, broken cloud bands  white blobs that drift over the surface. */
const CLOUDS = [
  "radial-gradient(ellipse 12% 7% at 22% 30%, rgba(255,255,255,0.9) 0%, transparent 60%)",
  "radial-gradient(ellipse 16% 6% at 38% 52%, rgba(255,255,255,0.7) 0%, transparent 62%)",
  "radial-gradient(ellipse 10% 8% at 58% 34%, rgba(255,255,255,0.8) 0%, transparent 60%)",
  "radial-gradient(ellipse 14% 5% at 72% 64%, rgba(255,255,255,0.65) 0%, transparent 62%)",
  "radial-gradient(ellipse 9% 7% at 86% 44%, rgba(255,255,255,0.75) 0%, transparent 60%)",
  "radial-gradient(ellipse 11% 6% at 10% 70%, rgba(255,255,255,0.6) 0%, transparent 62%)",
].join(", ");

export function ProceduralEarth({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_14s_ease-in-out_infinite]"
        style={{ width: "clamp(280px, 64vmin, 760px)" }}
      >
        {/* Atmospheric halo  Rayleigh glow bleeding off the limb */}
        <div
          className="absolute inset-[-7%] rounded-full opacity-80 blur-[60px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-sky) 55%, transparent) 0%, color-mix(in oklab, var(--color-aurora) 22%, transparent) 42%, transparent 72%)",
          }}
        />

        {/* Planet body  everything past the limb is clipped to the disc */}
        <div className="absolute inset-0 overflow-hidden rounded-full">
          {/* Rotating ocean + continents (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[earth-spin_80s_linear_infinite]">
            <div
              className="h-full w-1/2"
              style={{ backgroundImage: `${CONTINENTS}, ${OCEAN}` }}
            />
            <div
              className="h-full w-1/2"
              style={{ backgroundImage: `${CONTINENTS}, ${OCEAN}` }}
            />
          </div>

          {/* Cloud deck  drifts faster than the surface for parallax */}
          <div className="absolute inset-0 flex w-[200%] animate-[earth-spin_55s_linear_infinite] opacity-60 mix-blend-screen blur-[1px]">
            <div className="h-full w-1/2" style={{ backgroundImage: CLOUDS }} />
            <div className="h-full w-1/2" style={{ backgroundImage: CLOUDS }} />
          </div>

          {/* Day/night terminator  night side falls into the lower-right */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, transparent 0%, transparent 44%, rgba(2,6,16,0.5) 68%, rgba(1,3,10,0.94) 100%)",
            }}
          />

          {/* Spherical shading  limb darkening + a cool fill toward the light */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow:
                "inset -26px -30px 70px 6px rgba(0,0,0,0.7), inset 18px 20px 60px -12px color-mix(in oklab, var(--color-sky) 32%, transparent)",
            }}
          />
        </div>

        {/* Atmospheric rim  thin bright band hugging the whole limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 70%, color-mix(in oklab, var(--color-sky) 75%, transparent) 84%, transparent 93%)",
          }}
        />

        {/* Lit crescent  warm sunlight catching the upper-left edge */}
        <div
          className="absolute inset-0 rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 62% 62% at 30% 26%, color-mix(in oklab, var(--color-sun) 45%, transparent) 0%, transparent 46%)",
          }}
        />
      </div>
    </div>
  );
}
