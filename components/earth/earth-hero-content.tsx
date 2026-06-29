"use client";

import { motion, type Variants } from "framer-motion";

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

const HEADLINE = ["The Only World", "That Breathes."];

export function EarthHeroContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative z-20 flex flex-col items-center px-6 text-center"
    >
      {/* Soft scrim  guarantees contrast over the globe without a visible box */}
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
          className="inline-block h-1.5 w-1.5 rounded-full bg-sky"
          style={{
            boxShadow:
              "0 0 10px 2px color-mix(in oklab, var(--color-sky) 60%, transparent)",
          }}
        />
        Sol III &nbsp;·&nbsp; The Living Planet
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
        Earth is the only planet known to support life. For over 4.5 billion
        years it has shaped continents, oceans, weather, and every living
        creature ever discovered - a fragile blue marble adrift in the dark.
      </motion.p>
    </motion.div>
  );
}
