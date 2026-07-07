"use client";

import { motion } from "framer-motion";
import { VenusSectionHeading, VenusSectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const QUESTIONS = [
  "Did Venus once have oceans like Earth?",
  "Why did Venus end up so much hotter than Earth?",
  "Are any of its volcanoes still erupting right now?",
  "Why does Venus spin backwards?",
  "Could tiny living things survive high up in its clouds?",
];

/**
 * "Fascinating questions" — the closing chapter. The biggest open questions
 * about Venus, then a quote that sits with the mystery. Mirrors the other
 * planet MysteriesSections.
 */
export function VenusMysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Fascinating questions about Venus"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <VenusSectionGlow color="var(--color-venus-deep)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <VenusSectionHeading
          index="08"
          eyebrow="Open Questions"
          title="What we still don't understand about Earth's twin."
          intro="We've mapped its surface with radar and studied its clouds for
            decades, yet some of the biggest questions about Venus are still
            wide open:"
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
              <span className="font-mono text-xs text-venus-bright/60">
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
            &ldquo;Venus is a reminder that two planets can start out with
            almost the same ingredients and end up as completely different
            worlds.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            On Earth&apos;s twin
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            Venus looks like Earth&apos;s twin from far away, but up close
            it&apos;s a warning of what a planet can become when heat has
            nowhere left to escape.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
