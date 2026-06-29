"use client";

import { SectionHeading } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "./reveal";
import { motion, useReducedMotion } from "framer-motion";

const LAYERS = [
  {
    id: "04",
    name: "Accretion Disk",
    blurb:
      "Superheated gas spiralling inward, dragged to millions of degrees. It can outshine an entire galaxy.",
  },
  {
    id: "03",
    name: "Photon Sphere",
    blurb:
      "The radius where gravity bends light into orbit. It makes the shadow look larger than the hole itself.",
  },
  {
    id: "02",
    name: "Event Horizon",
    blurb:
      "The point of no return. Cross it and no signal, no spacecraft, not even light can ever come back.",
  },
  {
    id: "01",
    name: "Singularity",
    blurb:
      "The core, where density races toward infinity and our current laws of physics stop giving answers.",
  },
];

function AnatomyDiagram() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Soft outer glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-gold) 22%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Accretion disk  a slowly rotating ring of hot gas */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 36, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, var(--color-ember) 60deg, var(--color-gold-soft) 110deg, transparent 200deg, var(--color-gold) 300deg, transparent 360deg)",
          WebkitMask:
            "radial-gradient(circle, transparent 49%, #000 52%, #000 80%, transparent 84%)",
          mask: "radial-gradient(circle, transparent 49%, #000 52%, #000 80%, transparent 84%)",
        }}
      />

      {/* Photon sphere  a thin bright ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[27%] rounded-full"
        style={{
          border: "1px solid color-mix(in oklab, var(--color-gold-soft) 55%, transparent)",
          boxShadow:
            "0 0 24px 1px color-mix(in oklab, var(--color-gold) 45%, transparent)",
        }}
      />

      {/* Event horizon  the pure-black shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-[31%] rounded-full bg-black"
        style={{
          boxShadow:
            "inset 0 0 30px 6px #000, 0 0 50px 8px color-mix(in oklab, #000 90%, transparent)",
        }}
      />

      {/* Singularity  a single glowing point */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-soft"
        style={{
          boxShadow:
            "0 0 14px 4px color-mix(in oklab, var(--color-gold) 80%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * Anatomy of a black hole  a CSS diagram of the four nested regions, paired
 * with a legend describing each from the outside in.
 */
export function AnatomySection() {
  return (
    <section
      id="anatomy"
      aria-label="Anatomy of a black hole"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Anatomy"
          title="Four regions, one point of no return."
          intro="From the glowing disk you can photograph to the singularity no
            instrument can reach  a black hole is a set of nested boundaries, each
            stranger than the last."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <AnatomyDiagram />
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
                <span className="font-mono text-sm text-gold/70">{layer.id}</span>
                <div>
                  <h3 className="font-display text-lg font-medium tracking-tight text-mist">
                    {layer.name}
                  </h3>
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
