"use client";

/**
 * The cinematic finishing layers for the Earth hero  the counterpart to the
 * black hole's {@link Atmosphere}. Same recipe, an Earthier palette:
 *
 *   volumetric light : a cool sky-blue wash from the upper-left (the sun side)
 *                       and a softer aurora-green bloom rising from below.
 *   vignette         : darkens the corners so the eye stays on the globe.
 *   grain            : the same faint animated film-grain that kills the flat
 *                       digital look.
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

export function EarthAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {/* Volumetric light  cool sky wash from the upper-left (the sun side) */}
      {/* <div
        className="absolute left-1/4 top-1/4 h-[120vh] w-[120vh] rounded-full opacity-25 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-sky) 55%, transparent) 0%, transparent 60%)",
        }}
      /> */}
      {/* Volumetric light  aurora-green bloom rising from below */}
      {/* <div
        className="absolute bottom-[28vh] left-1/2 h-[90vh] w-[90vh] -translate-x-1/2 rounded-full opacity-15 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-aurora) 40%, transparent) 0%, transparent 62%)",
        }}
      />  */}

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
