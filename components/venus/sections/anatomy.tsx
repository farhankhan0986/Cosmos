"use client";

import { motion, useReducedMotion } from "framer-motion";
import { VenusSectionHeading } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const LAYERS = [
  {
    id: "01",
    name: "Atmosphere",
    meta: "Thick and toxic",
    blurb:
      "A thick blanket of a heavy gas called carbon dioxide, topped with clouds of sulfuric acid. This blanket traps in heat and makes Venus so scorching hot.",
  },
  {
    id: "02",
    name: "Crust",
    meta: "Rocky outer shell",
    blurb:
      "A rocky outer shell covered in volcanoes, flat lava plains, and craters left behind by old impacts.",
  },
  {
    id: "03",
    name: "Mantle",
    meta: "Hot, moving rock",
    blurb:
      "A hot layer of slowly moving rock beneath the crust. It's likely what powers Venus's many volcanoes.",
  },
  {
    id: "04",
    name: "Core",
    meta: "Iron, probably",
    blurb:
      "Scientists think Venus has an iron core about the same size as Earth's, though it somehow doesn't make a strong magnetic field the way Earth's does.",
  },
];

function VenusCrossSection() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Outer haze */}
      <div
        aria-hidden="true"
        className="absolute inset-[-8%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-venus) 22%, transparent) 0%, transparent 62%)",
        }}
      />

      {/* Atmosphere — thick golden haze */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-venus-bright) 90%, white 8%) 0%, var(--color-venus) 45%, var(--color-venus-deep) 100%)",
          boxShadow:
            "inset 0 0 40px 6px rgba(0,0,0,0.5), 0 0 50px 4px color-mix(in oklab, var(--color-venus) 20%, transparent)",
        }}
      />

      {/* Crust — rocky, sun-baked shell */}
      <div
        aria-hidden="true"
        className="absolute inset-[16%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 34%, color-mix(in oklab, var(--color-venus-surface) 65%, #3a1508) 0%, #4a2010 55%, #2a1208 100%)",
        }}
      />

      {/* Mantle — slowly churning hot rock */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[38%] rounded-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 36, ease: "linear", repeat: Infinity }}
        style={{
          background:
            "conic-gradient(from 0deg, color-mix(in oklab, var(--color-venus-surface) 70%, transparent) 0deg, color-mix(in oklab, var(--color-venus-toxic) 60%, transparent) 90deg, color-mix(in oklab, var(--color-venus-deep) 75%, transparent) 200deg, color-mix(in oklab, var(--color-venus-surface) 55%, transparent) 300deg, color-mix(in oklab, var(--color-venus-surface) 70%, transparent) 360deg)",
          boxShadow:
            "0 0 28px 5px color-mix(in oklab, var(--color-venus-surface) 40%, transparent)",
        }}
      />

      {/* Core — a dense iron centre */}
      <div
        aria-hidden="true"
        className="absolute inset-[64%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, #fff0d6 0%, var(--color-venus-bright) 55%, var(--color-venus-deep) 100%)",
          boxShadow:
            "0 0 24px 7px color-mix(in oklab, var(--color-venus-bright) 60%, transparent)",
        }}
      />
    </div>
  );
}

/**
 * "Layers of Venus" — a CSS cross-section of the four shells (atmosphere,
 * crust, mantle, core) paired with a legend describing each, in plain
 * language. Mirrors the other planet anatomy sections.
 */
export function VenusLayersSection() {
  return (
    <section
      id="anatomy"
      aria-label="The layers of Venus"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <VenusSectionHeading
          index="03"
          eyebrow="Inside the Planet"
          title="Four layers, from choking clouds to a hidden core."
          intro="Beneath Venus's golden haze lies a rocky world not so different
            from Earth's — until you remember what's pressing down on it from
            above."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <VenusCrossSection />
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
                <span className="font-mono text-sm text-venus-bright/70">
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
