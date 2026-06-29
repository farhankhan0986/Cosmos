"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SunSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "The Sun is made of fire.",
    reality:
      "Nothing is burning like wood or gas. The Sun shines by nuclear fusion - hydrogen nuclei fusing into helium, releasing energy in the process.",
  },
  {
    myth: "The Sun is yellow.",
    reality:
      "From space the Sun is essentially white. Our atmosphere scatters its blue light, which is what tints it yellow-orange when seen from the ground.",
  },
  {
    myth: "The Sun never changes.",
    reality:
      "It's restless. Sunspots, flares, and magnetic storms come and go on an ~11-year cycle, and its output varies constantly.",
  },
  {
    myth: "The Sun will burn forever.",
    reality:
      "In about 5 billion years it will exhaust its hydrogen, swell into a red giant, shed its outer layers, and end as a slowly cooling white dwarf.",
  },
];

/**
 * "Common myths" - pairs each popular misconception with what's actually true,
 * in a two-column card grid. Mirrors the black hole / Earth MythsSection.
 */
export function SunMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about the Sun"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <SunSectionHeading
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

              <div className="flex items-center gap-2.5 text-solar">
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
