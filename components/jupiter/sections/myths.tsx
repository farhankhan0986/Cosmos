"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { JupiterSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Jupiter is made of nothing but gas.",
    reality:
      "The outer layers are gas, but deeper down it turns into a strange, heavy liquid, and Jupiter may even have a solid core hidden at its centre.",
  },
  {
    myth: "You could fly a spaceship right through Jupiter.",
    reality:
      "There's no solid ground, but the pressure and heat build up so fast as you go deeper that nothing could survive very far in.",
  },
  {
    myth: "The Great Red Spot will always be there.",
    reality:
      "The storm has lasted for centuries, but it has been slowly shrinking, and it might disappear one day.",
  },
  {
    myth: "Jupiter blocks every asteroid heading for Earth.",
    reality:
      "Jupiter's gravity often pulls dangerous objects away, but sometimes it can also send them flying toward us instead.",
  },
];

/**
 * "Common myths" — pairs each popular misconception with what's actually true,
 * in plain language. Mirrors the other planet MythsSections.
 */
export function JupiterMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about Jupiter"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <JupiterSectionHeading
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

              <div className="flex items-center gap-2.5 text-jupiter-bright">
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
