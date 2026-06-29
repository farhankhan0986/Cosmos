"use client";

import { motion } from "framer-motion";
import { SectionHeading, SectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "./reveal";

const QUESTIONS = [
  "What truly exists at the singularity?",
  "Can information ever escape a black hole?",
  "Do wormholes occur naturally?",
  "Could black holes link distant parts of the universe?",
  "How do quantum mechanics and gravity reconcile inside one?",
];

/**
 * "Open questions"  the closing chapter. The biggest unanswered problems,
 * then a quote that sits with the mystery rather than resolving it.
 */
export function MysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Open questions"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <SectionGlow color="var(--color-cosmic)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          index="09"
          eyebrow="Open Questions"
          title="The mysteries we still can’t explain."
          intro="Decades of work have only sharpened the questions. Some of the
            deepest are still completely open:"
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
              <span className="font-mono text-xs text-gold/60">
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
            “Black holes are the most perfect macroscopic objects there are in the
            universe.”
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            Subrahmanyan Chandrasekhar
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            Black holes remain one of the greatest mysteries in modern science 
            still quietly rewriting everything we think we know about the universe.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
