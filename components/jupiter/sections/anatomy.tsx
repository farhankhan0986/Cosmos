"use client";

import { motion, useReducedMotion } from "framer-motion";
import { JupiterSectionHeading } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Atmosphere",
    meta: "Hydrogen & helium gas",
    blurb:
      "Mostly hydrogen and helium, with colourful clouds made of ammonia and other chemicals. These clouds create Jupiter's famous stripes and giant storms.",
  },
  {
    id: "02",
    name: "Liquid Metal Layer",
    meta: "Squeezed hydrogen",
    blurb:
      "Deeper inside, the pressure is so strong that hydrogen gas gets squeezed into a strange liquid that acts like metal and carries electricity. This layer is what creates Jupiter's powerful magnetic field.",
  },
  {
    id: "03",
    name: "Core",
    meta: "Still a mystery",
    blurb:
      "Scientists think Jupiter has a dense core made of heavier material at its centre, but they're still not fully sure what it looks like.",
  },
];

function JupiterCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Outer haze */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-jupiter) 22%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Atmosphere — cream and tan outer shell */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-jupiter-bright) 90%, white 8%) 0%, var(--color-jupiter) 45%, var(--color-jupiter-deep) 100%)",
          boxShadow:
            "inset 0 0 40px 6px rgba(0,0,0,0.5), 0 0 50px 4px color-mix(in oklab, var(--color-jupiter) 20%, transparent)",
        }}
      />

      {/* Liquid metal layer — deep, dense, slightly metallic sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-[16%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 34%, color-mix(in oklab, var(--color-jupiter-band) 70%, #2a1608) 0%, #3a2210 55%, #1c0f05 100%)",
        }}
      />

      {/* Slowly swirling metallic hydrogen, carrying the magnetic field */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[38%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 34, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-jupiter-bright) 60%, transparent) 0deg, color-mix(in oklab, var(--color-jupiter-red) 55%, transparent) 90deg, color-mix(in oklab, var(--color-jupiter) 75%, transparent) 200deg, color-mix(in oklab, var(--color-jupiter-bright) 55%, transparent) 300deg, color-mix(in oklab, var(--color-jupiter-bright) 60%, transparent) 360deg)",
          boxShadow:
            "0 0 28px 5px color-mix(in oklab, var(--color-jupiter) 40%, transparent)",
        }}
      />

      {/* Core — small, dense, and still mysterious */}
      <div
        aria-hidden="true"
        className="absolute inset-[64%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, #fff3d6 0%, var(--color-jupiter-bright) 55%, var(--color-jupiter-deep) 100%)",
          boxShadow:
            "0 0 24px 7px color-mix(in oklab, var(--color-jupiter-bright) 60%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of Jupiter" — a CSS cross-section of the three shells (atmosphere,
 * liquid metal layer, core) paired with a legend describing each, in plain
 * language. Mirrors the other planet anatomy sections.
 */
export function JupiterLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of Jupiter"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <JupiterSectionHeading
          index="03"
          eyebrow="Inside the Planet"
          title="Three layers, from swirling clouds to a hidden core."
          intro="Jupiter has no solid ground to stand on. It's built from layers of
            gas and strange, heavy liquid that get denser the deeper you go,
            wrapped around a core we still don't fully understand."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <JupiterCrossSection />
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
                <span className="font-mono text-sm text-jupiter-bright/70">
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
