"use client";

import { motion } from "framer-motion";
import { JupiterSectionHeading, JupiterSectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const QUESTIONS = [
  "Does Jupiter really have a solid core?",
  "Could there be life hiding in the ocean under Europa's ice?",
  "Why has the Great Red Spot lasted for so long?",
  "What is really happening inside that strange liquid metal layer?",
  "What other secrets are hidden under Jupiter's clouds?",
];

/**
 * "Fascinating questions" — the closing chapter. The biggest open questions
 * about Jupiter, then a quote that sits with the mystery. Mirrors the other
 * planet MysteriesSections.
 */
export function JupiterMysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Fascinating questions about Jupiter"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <JupiterSectionGlow color="var(--color-jupiter-deep)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <JupiterSectionHeading
          index="08"
          eyebrow="Open Questions"
          title="What we still don't understand about the giant planet."
          intro="We've orbited Jupiter, flown past its moons, and studied it for
            over 400 years — yet some of the biggest questions are still wide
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
              <span className="font-mono text-xs text-jupiter-bright/60">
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
            &ldquo;Jupiter is more than a planet — it&apos;s a giant world that helped
            shape the whole story of our Solar System.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            On the king of the planets
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            Jupiter has been quietly watching over the Solar System for
            billions of years — pulling in danger, guarding its neighbours,
            and hiding mysteries we&apos;ve barely begun to understand.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
