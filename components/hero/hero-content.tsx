"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.35 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Each headline line rides up from behind a clipping mask.
const lineMask: Variants = {
  hidden: { y: "118%" },
  show: { y: 0, transition: { duration: 1.15, ease: EASE } },
};

const HEADLINE = ["Beyond Light.", "Beyond Time."];

export function HeroContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative z-20 flex flex-col items-center px-6 text-center"
    >
      {/* Soft scrim  guarantees contrast over the horizon without a visible box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[140%] w-[150%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse 50% 42% at 50% 50%, rgba(0,0,0,0.55) 0%, transparent 70%)",
        }}
      />

      {/* Eyebrow  a quiet scientific tag */}
      <motion.p
        variants={fadeUp}
        className="mb-8 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.34em] text-mist-dim"
      >
        <span
          className="inline-block h-1.5 w-1.5 rounded-full bg-gold"
          style={{
            boxShadow:
              "0 0 10px 2px color-mix(in oklab, var(--color-gold) 60%, transparent)",
          }}
        />
        Sagittarius A&#42; &nbsp;·&nbsp; Galactic Core
      </motion.p>

      {/* Headline */}
      <h1 className="font-display text-[clamp(2.9rem,9vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.02em] text-balance text-mist">
        {HEADLINE.map((line) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={lineMask} className="block">
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      {/* Subtitle */}
      <motion.p
        variants={fadeUp}
        className="mt-8 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-mist-dim sm:text-lg"
      >
        Where gravity collapses light, matter, and time into a single,
        infinitely dense point. Cross the event horizon  and there is no path
        back.
      </motion.p>

      {/* Actions */}
      <motion.div
        variants={fadeUp}
        className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
      >
        {/* <MagneticButton
          href="#explore"
          variant="primary"
          icon={
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          }
        >
          Explore the Singularity
        </MagneticButton> */}

        {/* <MagneticButton
          href="#journey"
          variant="secondary"
          icon={
            <Play
              className="h-3.5 w-3.5 fill-current"
              strokeWidth={0}
            />
          }
        >
          Watch Journey
        </MagneticButton> */}
      </motion.div>
    </motion.div>
  );
}
