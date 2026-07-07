"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { NeptuneSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

const PAIRS: { myth: string; reality: string }[] = [
  {
    myth: "Neptune is a giant ball of ice.",
    reality:
      "Not really. Most of Neptune is a thick, super-hot liquid squeezed under huge pressure — not solid ice like you'd find on Earth.",
  },
  {
    myth: "Neptune is calm because it's so far from the Sun.",
    reality:
      "The opposite is true. Neptune has the fastest winds and some of the wildest weather of any planet we've found.",
  },
  {
    myth: "Neptune is the coldest planet.",
    reality:
      "Uranus is actually a little colder on average, even though it sits closer to the Sun than Neptune does.",
  },
  {
    myth: "No one studies Neptune anymore since Voyager 2 left.",
    reality:
      "Voyager 2 is still the only spacecraft to fly past Neptune, but scientists keep watching it with powerful telescopes, and new missions to visit it have been proposed.",
  },
];

/**
 * "Common myths" — pairs each popular misconception with what's actually true,
 * in plain language. Mirrors the other planet MythsSections.
 */
export function NeptuneMythsSection() {
  return (
    <section
      id="myths"
      aria-label="Common myths about Neptune"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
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

              <div className="flex items-center gap-2.5 text-neptune-bright">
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
