"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionHeading, SectionGlow } from "./section-heading";
import { staggerContainer, staggerItem } from "./reveal";

type Stat = {
  value: string;
  unit?: string;
  label: string;
  note: string;
  featured?: boolean;
};

const STATS: Stat[] = [
  {
    value: "≈66",
    unit: "billion ☉",
    label: "TON 618  largest known",
    note: "One of the most massive black holes ever found. Its event horizon is wider than our entire Solar System.",
    featured: true,
  },
  {
    value: "299,792",
    unit: "km/s",
    label: "Speed of light",
    note: "Nothing travels faster  yet not even light can climb back out.",
  },
  {
    value: "~3.8",
    unit: "☉",
    label: "Smallest confirmed",
    note: "Just under four times the mass of our Sun.",
  },
  {
    value: "1,560",
    unit: "light-years",
    label: "Gaia BH1  closest known",
    note: "The nearest confirmed black hole to Earth.",
  },
  {
    value: "4.3",
    unit: "million ☉",
    label: "Sagittarius A*",
    note: "The supermassive black hole at the heart of our own galaxy.",
  },
  {
    value: "100M–1B",
    label: "Inside the Milky Way",
    note: "Estimated stellar-mass black holes hiding in our galaxy alone.",
  },
];

/**
 * "Cosmic numbers"  a hairline grid of headline statistics, with TON 618 as
 * the featured cell. ☉ is the astronomer's symbol for one solar mass.
 */
export function NumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Black holes by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SectionGlow color="var(--color-ember)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="By the Numbers"
          title="Quantities with no human analogue."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className={cn(
                "flex flex-col justify-between bg-void p-8 transition-colors duration-500 hover:bg-void-soft",
                stat.featured && "sm:col-span-2 lg:row-span-2",
              )}
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-mist-faint">
                {stat.label}
              </p>
              <div className={cn("mt-8", stat.featured && "sm:mt-16")}>
                <p className="flex items-baseline gap-2">
                  <span
                    className={cn(
                      "font-display font-light leading-none tracking-tight text-mist",
                      stat.featured
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-gold-soft"
                        : "text-[clamp(2.4rem,5vw,3.4rem)]",
                    )}
                  >
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-dim">
                      {stat.unit}
                    </span>
                  )}
                </p>
                <p
                  className={cn(
                    "mt-4 text-pretty leading-relaxed text-mist-dim",
                    stat.featured ? "max-w-md text-base" : "text-sm",
                  )}
                >
                  {stat.note}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
