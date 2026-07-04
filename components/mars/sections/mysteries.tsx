"use client";

import { motion } from "framer-motion";
import { MarsSectionHeading, MarsSectionGlow } from "./section-heading";
import { Reveal, staggerContainer, staggerItem } from "@/components/sections/reveal";

const QUESTIONS = [
  "Did life ever exist on Mars?",
  "Could humans build permanent cities there?",
  "Can Mars be terraformed in the future?",
  "Why did Mars lose its thick atmosphere?",
  "Could underground water still support life today?",
];

/**
 * "Fascinating questions" — the closing chapter of the Mars page. The biggest
 * open questions about the Red Planet, followed by two famous quotes that sit
 * with the wonder rather than resolving it. Mirrors EarthMysteriesSection.
 */
export function MarsMysteriesSection() {
  return (
    <section
      id="about"
      aria-label="Fascinating questions about Mars"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-40"
    >
      <MarsSectionGlow color="var(--color-mars)" at="50% 100%" />

      <div className="relative mx-auto max-w-3xl">
        <MarsSectionHeading
          index="08"
          eyebrow="Open Questions"
          title="The things we still don't know about the Red Planet."
          intro="We have mapped Mars from orbit, driven rovers across its plains, and drilled
            into its rocks — yet the biggest questions remain wide open:"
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
              <span
                className="font-mono text-xs"
                style={{ color: "color-mix(in oklab, var(--color-mars-bright) 60%, transparent)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-xl font-light tracking-tight text-mist/85 transition-colors duration-300 group-hover:text-mist sm:text-2xl">
                {q}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Closing quotes */}
        <Reveal delay={0.05} className="mt-20 text-center">
          <blockquote className="mx-auto max-w-2xl text-balance font-display text-2xl font-light leading-snug text-mist sm:text-3xl">
            &ldquo;Mars is there, waiting to be reached.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            — Buzz Aldrin
          </figcaption>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 text-center">
          <blockquote className="mx-auto max-w-2xl text-balance font-display text-xl font-light leading-snug text-mist/70 sm:text-2xl">
            &ldquo;The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.&rdquo;
          </blockquote>
          <figcaption className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist-dim">
            — Konstantin Tsiolkovsky
          </figcaption>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 text-center">
          <p className="text-pretty text-sm leading-relaxed text-mist-faint">
            Of all the worlds in our Solar System, Mars is the only one within reach
            of human boots in our lifetime. Whatever we find there — ancient life,
            water, or simply breathtaking desolation — it will change everything
            we believe about our place in the cosmos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
