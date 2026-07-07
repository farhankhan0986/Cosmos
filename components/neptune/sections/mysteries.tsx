"use client";

import { motion } from "framer-motion";
import { NeptuneSectionHeading, NeptuneSectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const QUESTIONS = [
  "Why are Neptune's winds the fastest we know of?",
  "What really gives Neptune its deep blue colour?",
  "Could a hidden ocean exist deep inside it?",
  "Why does Neptune's invisible force field tilt and wobble so strangely?",
  "Why does its biggest moon, Triton, circle backwards?",
];

/**
 * "Fascinating questions" — the closing chapter. The biggest open questions
 * about Neptune, then a quote that sits with the mystery. Mirrors the other
 * planet MysteriesSections.
 */
export function NeptuneMysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Fascinating questions about Neptune"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <NeptuneSectionGlow color="var(--color-neptune-deep)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <NeptuneSectionHeading
          index="08"
          eyebrow="Open Questions"
          title="What we still don't understand about the edge of our Solar System."
          intro="We've flown past Neptune only once, and we're still piecing
            together how it works. Some of the biggest questions are still wide
            open:"
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14"
        >
          {QUESTIONS.map((q, i) => (
            <motion.li
              key={q}
              variants={staggerItem}
              className="group flex items-baseline gap-5 border-t border-white/[0.08] py-6 last:border-b"
            >
              <span className="font-mono text-xs text-neptune-bright/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-xl font-light tracking-tight text-mist/85 transition-colors duration-300 group-hover:text-mist sm:text-2xl">
                {q}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Closing quote */}
        <Reveal delay={0.05} className="mt-20 text-center">
          <blockquote className="mx-auto max-w-2xl text-balance font-display text-2xl font-light leading-snug text-mist sm:text-3xl">
            &ldquo;Neptune reminds us that even at the edge of our Solar System,
            worlds remain full of motion, beauty, and mystery.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            On the last great planet
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            Past Neptune there is no more solid ground to speak of — only the
            long, quiet dark stretching out toward the stars.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
