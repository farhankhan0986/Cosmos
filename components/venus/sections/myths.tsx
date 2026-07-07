"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { VenusSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Mercury is the hottest planet.",
    reality:
      "Venus is actually hotter, because its thick air traps in heat far more efficiently than Mercury's bare, exposed surface.",
  },
  {
    myth: "Venus is basically just like Earth.",
    reality:
      "It's close in size, but the air, heat, pressure, and weather are nothing alike — Venus is a completely different, far harsher world.",
  },
  {
    myth: "It's always raining acid on Venus.",
    reality:
      "Sulfuric acid does form in the clouds, but it burns away long before it ever reaches the ground.",
  },
  {
    myth: "People could walk around on Venus, if careful enough.",
    reality:
      "The extreme heat and crushing pressure would destroy a person — or almost any machine — within minutes.",
  },
];

/**
 * "Common myths" — pairs each popular misconception with what's actually true,
 * in plain language. Mirrors the other planet MythsSections.
 */
export function VenusMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about Venus"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <VenusSectionHeading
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

              <div className="flex items-center gap-2.5 text-venus-bright">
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
