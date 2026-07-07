"use client";

import { motion, useReducedMotion } from "framer-motion";
import { NeptuneSectionHeading } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Atmosphere",
    meta: "Cold blue gas",
    blurb:
      "A deep layer of hydrogen, helium, and methane gas. The methane soaks up red light and lets blue light bounce back out, which is why Neptune looks so blue.",
  },
  {
    id: "02",
    name: "Mantle",
    meta: "Hot, thick fluid",
    blurb:
      "Below the clouds is a thick, scorching-hot fluid made of water, ammonia, and methane, squeezed under enormous pressure. Scientists still call this the 'icy' layer, even though it's actually blazing hot.",
  },
  {
    id: "03",
    name: "Core",
    meta: "Around 5,000°C",
    blurb:
      "At the very centre sits a small, rocky core almost as hot as the surface of the Sun, buried under thousands of kilometres of dense fluid.",
  },
];

function NeptuneCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Outer haze */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-neptune) 22%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Atmosphere — bright azure outer shell */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-neptune-bright) 90%, white 8%) 0%, var(--color-neptune) 45%, var(--color-neptune-deep) 100%)",
          boxShadow:
            "inset 0 0 40px 6px rgba(0,0,0,0.5), 0 0 50px 4px color-mix(in oklab, var(--color-neptune) 20%, transparent)",
        }}
      />

      {/* Mantle — thick, hot, deep-indigo fluid with a warm undertone */}
      <div
        aria-hidden="true"
        className="absolute inset-[16%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 34%, color-mix(in oklab, var(--color-neptune-storm) 70%, #2a0d3a) 0%, #14093a 55%, #0a041f 100%)",
        }}
      />

      {/* Slowly swirling deep fluid */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[38%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-neptune-bright) 55%, transparent) 0deg, color-mix(in oklab, #ff9d4d 60%, transparent) 90deg, color-mix(in oklab, var(--color-neptune) 70%, transparent) 200deg, color-mix(in oklab, var(--color-neptune-bright) 50%, transparent) 300deg, color-mix(in oklab, var(--color-neptune-bright) 55%, transparent) 360deg)",
          boxShadow:
            "0 0 28px 5px color-mix(in oklab, var(--color-neptune) 40%, transparent)",
        }}
      />

      {/* Core — a small, fiery-hot centre in contrast to the cold blue outside */}
      <div
        aria-hidden="true"
        className="absolute inset-[64%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, #fff3d6 0%, #ffae5c 55%, #b9451b 100%)",
          boxShadow: "0 0 24px 7px color-mix(in oklab, #ffae5c 65%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of Neptune" — a CSS cross-section of the three shells (atmosphere,
 * mantle, core) paired with a legend describing each, in plain language.
 * Mirrors the other planet anatomy sections.
 */
export function NeptuneLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of Neptune"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
          index="03"
          eyebrow="Inside the Planet"
          title="Three layers, from icy sky to fiery heart."
          intro="Neptune has no solid ground to stand on. It's built from layers of
            gas and thick fluid that get hotter and denser the deeper you go,
            ending in a small, scorching-hot centre."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <NeptuneCrossSection />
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
                <span className="font-mono text-sm text-neptune-bright/70">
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
