"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SunSectionHeading } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Core",
    meta: "≈15 million °C",
    blurb:
      "The furnace at the center, where nuclear fusion forges helium from hydrogen and creates every watt of the Sun's energy.",
  },
  {
    id: "02",
    name: "Radiative Zone",
    meta: "~100,000 yr crossing",
    blurb:
      "Energy creeps outward through plasma so dense that a single photon can take tens of thousands of years just to cross it.",
  },
  {
    id: "03",
    name: "Convective Zone",
    meta: "Boiling plasma",
    blurb:
      "Hot plasma rises and cooler plasma sinks in towering convection currents - the churning that shapes the surface above.",
  },
  {
    id: "04",
    name: "Photosphere",
    meta: "≈5,500 °C",
    blurb:
      "The visible 'surface' of the Sun - the glowing layer of light we actually see from Earth.",
  },
  {
    id: "05",
    name: "Chromosphere",
    meta: "Heat rises again",
    blurb:
      "A thin layer just above the surface, glimpsed as a reddish fringe during a total solar eclipse.",
  },
  {
    id: "06",
    name: "Corona",
    meta: "> 1,000,000 °C",
    blurb:
      "The Sun's vast outer atmosphere, streaming millions of kilometers into space - and, strangely, far hotter than the surface below it.",
  },
];

function SunCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Corona - vast pulsing halo */}
      <div
        aria-hidden="true"
        className="absolute inset-[-14%] rounded-full blur-2xl animate-[sun-pulse_7s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-corona) 55%, transparent) 0%, color-mix(in oklab, var(--color-solar) 22%, transparent) 45%, transparent 70%)",
        }}
      />

      {/* Photosphere - the bright body, with a thin chromosphere rim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 40% 38%, #fff3cf 0%, var(--color-solar) 50%, var(--color-solar-deep) 100%)",
          boxShadow:
            "0 0 50px 6px color-mix(in oklab, var(--color-solar) 40%, transparent), inset 0 0 0 2px color-mix(in oklab, var(--color-plasma) 50%, transparent)",
        }}
      />

      {/* Convective zone - slowly churning currents */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[15%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-solar) 85%, transparent) 0deg, var(--color-corona) 70deg, color-mix(in oklab, var(--color-plasma) 80%, transparent) 170deg, var(--color-solar) 260deg, color-mix(in oklab, var(--color-corona) 80%, transparent) 360deg)",
        }}
      />

      {/* Radiative zone - denser, brighter */}
      <div
        aria-hidden="true"
        className="absolute inset-[40%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 44% 40%, #fff1c0 0%, var(--color-corona) 55%, color-mix(in oklab, var(--color-solar) 80%, transparent) 100%)",
        }}
      />

      {/* Core - a white-hot heart */}
      <div
        aria-hidden="true"
        className="absolute inset-[62%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, #ffffff 0%, #fff3cf 55%, var(--color-solar) 100%)",
          boxShadow:
            "0 0 30px 8px color-mix(in oklab, #fff3cf 80%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of the Sun" - a CSS cross-section of the six shells paired with a
 * legend describing each from the core out. Mirrors the black hole / Earth
 * anatomy sections.
 */
export function SunLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of the Sun"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <SunSectionHeading
          index="03"
          eyebrow="Inside the Sun"
          title="Six layers, from fusion core to flaming crown."
          intro="The Sun is built in shells - a fusion furnace at the heart, wrapped
            in zones that carry its energy outward across a hundred thousand
            years, up to an atmosphere hotter than the surface it surrounds."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SunCrossSection />
          </Reveal>

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col"
          >
            {LAYERS.map((layer) => (
              <motion.li
                key={layer.id}
                variants={staggerItem}
                className="group flex gap-5 border-t border-white/[0.07] py-5 first:border-t-0"
              >
                <span className="font-mono text-sm text-solar/70">{layer.id}</span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-display text-lg font-medium tracking-tight text-mist">
                      {layer.name}
                    </h3>
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-mist-faint">
                      {layer.meta}
                    </span>
                  </div>
                  <p className="mt-1.5 text-pretty text-sm leading-relaxed text-mist-dim">
                    {layer.blurb}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
