"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MarsSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem, Reveal } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Crust",
    meta: "Rocky outer layer",
    blurb:
      "A rocky outer shell rich in iron oxide, giving Mars its distinctive red appearance. The crust is thicker on the southern highlands than the northern lowlands.",
  },
  {
    id: "02",
    name: "Mantle",
    meta: "Solid silicate rock",
    blurb:
      "A thick layer of solid rock that was once much more geologically active, driving the volcanic eruptions that built Olympus Mons and Tharsis Bulge billions of years ago.",
  },
  {
    id: "03",
    name: "Core",
    meta: "Iron, sulfur & lighter elements",
    blurb:
      "Scientists believe Mars has a liquid outer core of iron and sulfur, and possibly a solid inner core. Unlike Earth, it no longer generates a strong global magnetic field — which is why the solar wind stripped away most of its ancient atmosphere.",
  },
];

function MarsCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Dust haze atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-mars) 20%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Crust — rust-red outer shell */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-mars-bright) 85%, white 10%) 0%, var(--color-mars) 45%, var(--color-mars-deep) 100%)",
          boxShadow:
            "inset 0 0 40px 6px rgba(0,0,0,0.5), 0 0 50px 4px color-mix(in oklab, var(--color-mars) 18%, transparent)",
        }}
      />

      {/* Mantle — dark silicate rock */}
      <div
        aria-hidden="true"
        className="absolute inset-[5%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 34%, color-mix(in oklab, var(--color-mars-shadow) 70%, #1a0800) 0%, #2a0d05 55%, #1a0800 100%)",
        }}
      />

      {/* Liquid outer core — slowly swirling iron-sulfur */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[38%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-mars-bright) 70%, transparent) 0deg, color-mix(in oklab, var(--color-mars-dust) 80%, transparent) 90deg, color-mix(in oklab, var(--color-mars) 85%, transparent) 200deg, color-mix(in oklab, var(--color-mars-bright) 60%, transparent) 300deg, color-mix(in oklab, var(--color-mars-bright) 70%, transparent) 360deg)",
          boxShadow:
            "0 0 28px 5px color-mix(in oklab, var(--color-mars) 40%, transparent)",
        }}
      />

      {/* Inner core — denser, slightly brighter centre */}
      <div
        aria-hidden="true"
        className="absolute inset-[60%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, color-mix(in oklab, var(--color-mars-dust) 90%, white) 0%, var(--color-mars) 55%, var(--color-mars-deep) 100%)",
          boxShadow:
            "0 0 22px 6px color-mix(in oklab, var(--color-mars-dust) 60%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of Mars" — a CSS cross-section of the three nested shells (crust,
 * mantle, core) paired with a legend describing each from the surface down.
 * Mirrors EarthLayersSection, rendered in the Mars rust palette.
 */
export function MarsLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of Mars"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <MarsSectionHeading
          index="03"
          eyebrow="Inside the Planet"
          title="Three shells, from rust crust to molten core."
          intro="Beneath Mars's orange skin lies a layered interior that scientists have
            only begun to unravel — including a core that once powered a global
            magnetic field and made the planet habitable."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <MarsCrossSection />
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
                <span
                  className="font-mono text-sm"
                  style={{ color: "color-mix(in oklab, var(--color-mars-bright) 70%, transparent)" }}
                >
                  {layer.id}
                </span>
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
