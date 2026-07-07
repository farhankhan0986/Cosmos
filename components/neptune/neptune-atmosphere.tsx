"use client";

/**
 * The cinematic finishing layers for the Neptune hero — the counterpart to
 * {@link MarsAtmosphere} and {@link SunAtmosphere}:
 *
 *   azure glow  : a cold, low-key blue bloom rising from the bottom half of
 *                 the frame — reads as the planet's icy horizon.
 *   vignette    : darkens the corners so the eye stays on the planet.
 *   grain       : the same faint animated film-grain that kills the flat
 *                 digital look and reads as analog/celluloid.
 *
 * Purely decorative; ignores pointer + screen readers.
 */

// Tiny inline fractal-noise SVG, used as a tileable grain texture.
const GRAIN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
       <filter id='n'>
         <feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/>
         <feColorMatrix type='saturate' values='0'/>
       </filter>
       <rect width='100%' height='100%' filter='url(#n)'/>
     </svg>`,
  );

export function NeptuneAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {/* Azure horizon glow — cold blue light rising from the lower half */}
      <div
        className="absolute bottom-0 left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full opacity-20 blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse, color-mix(in oklab, var(--color-neptune) 55%, transparent) 0%, color-mix(in oklab, var(--color-neptune-deep) 25%, transparent) 55%, transparent 80%)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, rgba(0,0,0,0.45) 100%)",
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
