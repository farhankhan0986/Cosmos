"use client";

/**
 * The cinematic finishing layers for the Sun hero  the counterpart to the
 * black hole's {@link Atmosphere} and Earth's {@link EarthAtmosphere}:
 *
 *   vignette : darkens the corners so the eye stays on the star.
 *   grain    : the same faint animated film-grain that kills the flat digital
 *              look and reads as analog/celluloid.
 *
 * The star's own corona supplies all the warm volumetric light, so no extra
 * colour washes are needed here. Purely decorative; ignores pointer + readers.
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

export function SunAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, rgba(0,0,0,0.4) 100%)",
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
