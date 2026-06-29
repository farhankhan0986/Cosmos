"use client";

/**
 * The cinematic finishing layers that sit *above* the scene but below the UI:
 *
 *   volumetric light : two enormous, near-invisible radial washes (cool blue +
 *                       warm gold) that give the void some directional depth.
 *   vignette         : darkens the corners so the eye stays centered.
 *   grain            : a faint, animated film-grain overlay that kills the
 *                       "flat digital" look and reads as analog/celluloid.
 *
 * Everything here is purely decorative and ignores pointer + screen readers.
 */

// Tiny inline fractal-noise SVG, used as a tileable grain texture.
const GRAIN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
       <filter id='n'>
         <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
         <feColorMatrix type='saturate' values='0'/>
       </filter>
       <rect width='100%' height='100%' filter='url(#n)'/>
     </svg>`,
  );

export function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {/* Volumetric light  cool wash from upper-left */}
      <div
        className="absolute left-1/4 top-1/3 h-[120vh] w-[120vh] rounded-full opacity-20 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-space-blue) 55%, transparent) 0%, transparent 60%)",
        }}
      />
      {/* Volumetric light  warm wash bleeding up from the singularity */}
      <div
        className="absolute bottom-[30vh] left-1/2 h-[90vh] w-[90vh] -translate-x-1/2 rounded-full opacity-15 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-ember) 35%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* Film grain */}
      <div
        className="absolute inset-[-50%] animate-grain opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: `url("${GRAIN}")`,
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
}
