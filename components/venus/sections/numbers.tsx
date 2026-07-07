"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { VenusSectionHeading, VenusSectionGlow } from "./section-heading";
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
    value: "465",
    unit: "°C",
    label: "Average temperature",
    note: "Hot enough to melt lead, and hotter than Mercury, even though Mercury sits closer to the Sun.",
    featured: true,
  },
  {
    value: "12,104",
    unit: "km",
    label: "How wide it is",
    note: "About 95% the size of Earth, close enough to be called our twin.",
  },
  {
    value: "108",
    unit: "million km",
    label: "Distance from the Sun",
    note: "The second planet out from the Sun.",
  },
  {
    value: "243",
    unit: "Earth days",
    label: "Length of a day",
    note: "Venus spins so slowly that its day is longer than its year.",
  },
  {
    value: "225",
    unit: "Earth days",
    label: "Length of a year",
    note: "Venus finishes a full trip around the Sun before it finishes spinning once.",
  },
  {
    value: "0",
    label: "Moons",
    note: "Venus and Mercury are the only two planets with no moons at all.",
  },
];

/**
 * "Incredible numbers" — a hairline grid of headline statistics, with
 * Venus's temperature as the featured cell. Mirrors the other planet
 * NumbersSections.
 */
export function VenusNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Venus by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <VenusSectionGlow color="var(--color-venus-toxic)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <VenusSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="Earth's twin, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-venus-bright"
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
