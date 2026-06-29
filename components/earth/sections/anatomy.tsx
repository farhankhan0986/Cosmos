"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EarthSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";
import { Reveal } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Crust",
    meta: "5–70 km thick",
    blurb:
      "The thin, brittle outer shell - continents and ocean floor - where every known living thing exists.",
  },
  {
    id: "02",
    name: "Mantle",
    meta: "~2,900 km thick",
    blurb:
      "A vast layer of hot, slowly flowing rock. Its churning convection drives the drifting tectonic plates above.",
  },
  {
    id: "03",
    name: "Outer Core",
    meta: "Liquid iron & nickel",
    blurb:
      "An ocean of molten metal in constant motion. Its swirling currents generate Earth's protective magnetic field.",
  },
  {
    id: "04",
    name: "Inner Core",
    meta: "~5,400 °C, solid iron",
    blurb:
      "A solid iron sphere roughly the size of the Moon - nearly as hot as the surface of the Sun, yet crushed solid by pressure.",
  },
];

function EarthCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Atmospheric halo */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-sky) 22%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Crust - the cool surface shell */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-ocean) 85%, white 10%) 0%, var(--color-ocean) 45%, var(--color-ocean-deep) 100%)",
          boxShadow:
            "inset 0 0 40px 6px rgba(0,0,0,0.45), 0 0 50px 4px color-mix(in oklab, var(--color-sky) 18%, transparent)",
        }}
      />

      {/* Mantle - hot rock */}
      <div
        aria-hidden="true"
        className="absolute inset-[4%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 34%, color-mix(in oklab, var(--color-land-arid) 70%, #2a1505) 0%, #3a1c08 55%, #25130a 100%)",
        }}
      />

      {/* Outer core - molten metal, slowly convecting */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[40%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-ember) 80%, transparent) 0deg, var(--color-gold-soft) 90deg, color-mix(in oklab, var(--color-ember) 90%, transparent) 200deg, var(--color-gold) 300deg, color-mix(in oklab, var(--color-ember) 80%, transparent) 360deg)",
          boxShadow:
            "0 0 30px 6px color-mix(in oklab, var(--color-ember) 45%, transparent)",
        }}
      />

      {/* Inner core - a white-hot solid sphere */}
      <div
        aria-hidden="true"
        className="absolute inset-[62%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, #fff6e0 0%, var(--color-gold-soft) 55%, var(--color-ember) 100%)",
          boxShadow:
            "0 0 26px 8px color-mix(in oklab, var(--color-gold-soft) 70%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of Earth" - a CSS cross-section of the four nested shells paired with
 * a legend describing each from the surface down. Mirrors the black hole's
 * AnatomySection.
 */
export function EarthLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of Earth"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <EarthSectionHeading
          index="03"
          eyebrow="Inside the Planet"
          title="Four shells, from cool crust to molten heart."
          intro="Beneath the thin sliver of rock we live on lies a layered engine of
            stone and metal - each shell hotter and denser than the last, and the
            deepest of them keeps us alive."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <EarthCrossSection />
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
                <span className="font-mono text-sm text-sky/70">{layer.id}</span>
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
