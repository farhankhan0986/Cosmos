"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { NeptuneSectionHeading, NeptuneSectionGlow } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

type Stat = {
  value: string;
  unit?: string;
  label: string;
  note: string;
  featured?: boolean;
};

const STATS: Stat[] = [
  {
    value: "4.5",
    unit: "billion km",
    label: "Distance from the Sun",
    note: "Neptune sits out at the edge of our Solar System — about 30 times farther from the Sun than Earth is.",
    featured: true,
  },
  {
    value: "−214",
    unit: "°C",
    label: "Average temperature",
    note: "One of the coldest worlds we know of.",
  },
  {
    value: "16",
    unit: "hours",
    label: "Length of a day",
    note: "A surprisingly short spin for such a big planet.",
  },
  {
    value: "165",
    unit: "Earth years",
    label: "Length of a year",
    note: "Since Neptune was discovered in 1846, it has only gone around the Sun once.",
  },
  {
    value: "49,244",
    unit: "km",
    label: "How wide it is",
    note: "Almost four times wider than Earth.",
  },
  {
    value: "16",
    label: "Moons found so far",
    note: "Its biggest moon, Triton, circles Neptune backwards — a clue it didn't start out there.",
  },
];

/**
 * "Incredible numbers" — a hairline grid of headline statistics, with
 * Neptune's distance from the Sun as the featured cell. Mirrors the other
 * planet NumbersSections.
 */
export function NeptuneNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Neptune by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <NeptuneSectionGlow color="var(--color-neptune-bright)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="The edge of our Solar System, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-neptune-bright"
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
