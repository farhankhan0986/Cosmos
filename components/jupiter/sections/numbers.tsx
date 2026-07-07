"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { JupiterSectionHeading, JupiterSectionGlow } from "./section-heading";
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
    value: "318",
    unit: "× Earth's mass",
    label: "Mass",
    note: "The heaviest planet in the Solar System — more than twice as heavy as all the other planets put together.",
    featured: true,
  },
  {
    value: "139,820",
    unit: "km",
    label: "How wide it is",
    note: "About 11 Earths could fit side by side across Jupiter.",
  },
  {
    value: "9h 56m",
    label: "Length of a day",
    note: "Jupiter spins faster than any other planet in the Solar System.",
  },
  {
    value: "11.86",
    unit: "Earth years",
    label: "Length of a year",
    note: "It takes almost 12 Earth years for Jupiter to go around the Sun once.",
  },
  {
    value: "−145",
    unit: "°C",
    label: "Cloud-top temperature",
    note: "Cold at the top of its clouds, but it gets far hotter the deeper you go.",
  },
  {
    value: "95",
    label: "Moons found so far",
    note: "The biggest family of moons of any planet in the Solar System.",
  },
];

/**
 * "Incredible numbers" — a hairline grid of headline statistics, with
 * Jupiter's mass as the featured cell. Mirrors the other planet
 * NumbersSections.
 */
export function JupiterNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Jupiter by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <JupiterSectionGlow color="var(--color-jupiter-bright)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <JupiterSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="The king of the planets, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-jupiter-bright"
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
