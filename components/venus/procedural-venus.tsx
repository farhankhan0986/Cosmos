"use client";

import { cn } from "@/lib/utils";

/**
 * A pure-CSS Venus used as the default centerpiece of the Venus hero and as
 * the graceful fallback whenever a real looping video is not present in
 * `public/videos/`. Stylised rather than physically exact:
 *
 *   pulsing haze → outer golden glow → rotating cloud swirls (no bands, no
 *   surface — just an unbroken, marbled blanket of toxic haze) → limb
 *   darkening → a bright, sickly-gold rim.
 *
 * Rotation is faked by translating a strip that holds two identical texture
 * copies; sliding it one diameter (-50%) wraps seamlessly. Unlike Jupiter or
 * Neptune, Venus shows no true bands — its clouds are wind-smeared into soft,
 * marbled swirls by the fastest winds relative to a planet's spin we know of.
 */

/** The cloud body: bright cream core deepening to amber-brown at the limb. */
const SURFACE =
  "radial-gradient(circle at 40% 36%, var(--color-venus-bright) 0%, var(--color-venus) 45%, var(--color-venus-deep) 100%)";

/** Soft, marbled cloud swirls — no hard bands, just wind-smeared haze. */
const SWIRLS = [
  "radial-gradient(ellipse 22% 8% at 30% 30%, color-mix(in oklab, var(--color-venus-bright) 65%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 18% 6% at 60% 22%, color-mix(in oklab, var(--color-venus-toxic) 55%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 26% 7% at 45% 48%, color-mix(in oklab, var(--color-venus-deep) 50%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 20% 6% at 20% 62%, color-mix(in oklab, var(--color-venus-bright) 55%, transparent) 0%, transparent 60%)",
  "radial-gradient(ellipse 24% 8% at 70% 66%, color-mix(in oklab, var(--color-venus-toxic) 50%, transparent) 0%, transparent 62%)",
  "radial-gradient(ellipse 16% 5% at 85% 40%, color-mix(in oklab, var(--color-venus-deep) 45%, transparent) 0%, transparent 58%)",
].join(", ");

export function ProceduralVenus({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 grid place-items-center", className)}
    >
      <div
        className="relative aspect-square animate-[earth-breathe_14s_ease-in-out_infinite]"
        style={{ width: "clamp(280px, 62vmin, 720px)" }}
      >
        {/* Outer choking haze — wide, diffuse, pulsing golden atmosphere */}
        <div
          className="absolute inset-[-36%] rounded-full opacity-60 blur-[90px] animate-[venus-haze_9s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-venus) 55%, transparent) 0%, color-mix(in oklab, var(--color-venus-toxic) 28%, transparent) 42%, transparent 70%)",
          }}
        />

        {/* Mid atmosphere ring — tighter golden haze */}
        <div
          className="absolute inset-[-12%] rounded-full opacity-70 blur-[36px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-venus-bright) 45%, transparent) 0%, color-mix(in oklab, var(--color-venus) 22%, transparent) 52%, transparent 70%)",
          }}
        />

        {/* Globe body */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ backgroundImage: SURFACE }}
        >
          {/* Rotating cloud swirl strip (two identical copies → seamless loop) */}
          <div className="absolute inset-0 flex w-[200%] animate-[venus-spin_38s_linear_infinite] opacity-70 mix-blend-overlay blur-[1px]">
            <div className="h-full w-1/2" style={{ backgroundImage: SWIRLS }} />
            <div className="h-full w-1/2" style={{ backgroundImage: SWIRLS }} />
          </div>

          {/* Limb darkening — edges cool into deep amber shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, transparent 50%, color-mix(in oklab, var(--color-venus-deep) 55%, transparent) 82%, color-mix(in oklab, #2a1a08 78%, transparent) 100%)",
            }}
          />

          {/* Specular highlight — keeps the sphere reading as 3-D */}
          <div
            className="absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse 48% 44% at 40% 36%, color-mix(in oklab, var(--color-venus-bright) 50%, transparent) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Faint sickly-gold atmosphere rim hugging the limb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 68%, color-mix(in oklab, var(--color-venus-toxic) 70%, transparent) 82%, transparent 92%)",
          }}
        />
      </div>
    </div>
  );
}
