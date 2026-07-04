"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { MarsSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Mars is red everywhere.",
    reality:
      "Mars has many colours — brown, gold, black, white, and even a stunning blue glow during sunset. The 'red planet' label captures only a part of its palette.",
  },
  {
    myth: "Humans could breathe on Mars.",
    reality:
      "Mars's atmosphere is about 95% carbon dioxide and far too thin to support human life. At the surface, pressure is less than 1% of Earth's — equivalent to being at 35 km altitude on Earth. A spacesuit is non-negotiable.",
  },
  {
    myth: "Mars is warm like Earth.",
    reality:
      "Average temperatures hover around −63°C, and polar regions can plunge to −125°C. Even on a warm summer day near the equator, temperatures barely reach 20°C, then plummet well below freezing after sunset.",
  },
  {
    myth: "There is no water on Mars.",
    reality:
      "Mars contains large amounts of water ice at its polar caps and under the soil. Scientists have found evidence of salty liquid water possibly persisting underground today, and ancient river valleys prove liquid water once flowed freely.",
  },
];

/**
 * "Myths vs Reality" — four common misconceptions about Mars, each paired
 * with the scientific truth. Mirrors EarthMythsSection, coloured with the
 * Mars rust-orange accent instead of sky-blue.
 */
export function MarsMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about Mars"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <MarsSectionHeading
          index="07"
          eyebrow="Myths vs Reality"
          title="A few things everyone gets wrong about Mars."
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

              <div
                className="flex items-center gap-2.5"
                style={{ color: "var(--color-mars-bright)" }}
              >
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
