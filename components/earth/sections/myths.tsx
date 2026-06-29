"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { EarthSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Earth is the center of the universe.",
    reality:
      "Earth is one of billions of planets in the Milky Way - itself one of hundreds of billions of galaxies. We orbit an ordinary star in a quiet suburb of the cosmos.",
  },
  {
    myth: "The Great Wall of China is visible from space.",
    reality:
      "It generally isn't visible to the naked eye from low Earth orbit. It's long, but far too narrow to pick out without aid.",
  },
  {
    myth: "Space begins just above the clouds.",
    reality:
      "The widely accepted boundary - the Kármán line - sits about 100 km up, far above where clouds and weather end.",
  },
  {
    myth: "Seasons happen because Earth gets closer to the Sun.",
    reality:
      "Seasons come from Earth's 23.5° axial tilt, not its distance. In fact, Earth is nearest the Sun during the northern winter.",
  },
];

/**
 * "Common myths" - pairs each popular misconception with what's actually true,
 * in a two-column card grid. Mirrors the black hole's MythsSection.
 */
export function EarthMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about Earth"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <EarthSectionHeading
          index="07"
          eyebrow="Myths vs Reality"
          title="A few things everyone gets wrong."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2"
        >
          {PAIRS.map((p) => (
            <motion.li
              key={p.myth}
              variants={staggerItem}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.015] p-7"
            >
              <div className="flex items-center gap-2.5 text-mist-faint">
                <X className="h-4 w-4" strokeWidth={2} />
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em]">
                  Myth
                </span>
              </div>
              <p className="mt-2 text-pretty text-base font-light italic text-mist/55">
                {p.myth}
              </p>

              <div className="my-5 h-px bg-white/[0.07]" />

              <div className="flex items-center gap-2.5 text-sky">
                <Check className="h-4 w-4" strokeWidth={2} />
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em]">
                  Reality
                </span>
              </div>
              <p className="mt-2 text-pretty text-[0.97rem] leading-relaxed text-mist/85">
                {p.reality}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
