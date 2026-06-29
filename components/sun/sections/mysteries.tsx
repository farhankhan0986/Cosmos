"use client";

import { motion } from "framer-motion";
import { SunSectionHeading, SunSectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const QUESTIONS = [
  "How do solar flares ripple out and affect Earth?",
  "Why is the corona hotter than the surface below it?",
  "How exactly does nuclear fusion power a star?",
  "Could we ever harness fusion the way the Sun does?",
  "What becomes of the Solar System once the Sun dies?",
];

/**
 * "Fascinating questions" - the closing chapter. The biggest open questions
 * about our star, then a quote that sits with the wonder. Mirrors the black
 * hole / Earth MysteriesSection.
 */
export function SunMysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Fascinating questions about the Sun"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <SunSectionGlow color="var(--color-solar-deep)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <SunSectionHeading
          index="08"
          eyebrow="Open Questions"
          title="What we still don't understand about our star."
          intro="We have watched it for millennia and flown probes through its
            atmosphere, yet the Sun keeps some of physics' hardest questions
            burning:"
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
              <span className="font-mono text-xs text-solar/60">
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
            &ldquo;The Sun is the heartbeat of our Solar System - every sunrise a
            reminder that we orbit a star capable of sustaining life across
            millions of kilometers.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            On our nearest star
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            One ordinary star among hundreds of billions - and yet the single
            reason there is anyone here to look up and wonder at the rest.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
