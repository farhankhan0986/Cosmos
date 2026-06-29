"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "./reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Black holes suck everything in.",
    reality:
      "Their gravity behaves like any object of the same mass. You’re only trapped if you get extremely close.",
  },
  {
    myth: "They’re giant cosmic vacuum cleaners.",
    reality:
      "They don’t reach out and pull in distant objects. Orbit from a safe distance and nothing happens.",
  },
  {
    myth: "Scientists know exactly what’s inside.",
    reality:
      "We don’t. The singularity remains one of the deepest unsolved problems in all of physics.",
  },
  {
    myth: "Anything nearby is instantly destroyed.",
    reality:
      "Many stars safely circle supermassive black holes for millions of years without harm.",
  },
];

/**
 * "Myths vs reality"  pairs the popular misconception with what the physics
 * actually says, in a two-column card grid.
 */
export function MythsSection() {
  return (
    <section
      id="myths"
      aria-label="Myths versus reality"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          eyebrow="Myths vs Reality"
          title="Most of what you’ve heard is wrong."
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

              <div className="flex items-center gap-2.5 text-gold">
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
