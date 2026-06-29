"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SunSectionHeading, SunSectionGlow } from "./section-heading";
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
    value: "4.6",
    unit: "billion yrs",
    label: "Age of the Sun",
    note: "The Sun formed shortly after the birth of the Solar System - and is roughly halfway through its life as a stable yellow dwarf.",
    featured: true,
  },
  {
    value: "149.6",
    unit: "million km",
    label: "Distance from Earth",
    note: "Exactly one Astronomical Unit (AU) - the yardstick of the Solar System.",
  },
  {
    value: "≈15M",
    unit: "°C",
    label: "Core temperature",
    note: "Hot and dense enough for nuclear fusion to run continuously.",
  },
  {
    value: "≈5,500",
    unit: "°C",
    label: "Surface temperature",
    note: "The visible photosphere is far cooler than the core within.",
  },
  {
    value: "1.39M",
    unit: "km",
    label: "Diameter",
    note: "About 109 Earths lined up side by side.",
  },
  {
    value: "333,000",
    unit: "× Earth",
    label: "Mass",
    note: "1.989 × 10³⁰ kg - roughly 333,000 times the mass of our planet.",
  },
];

/**
 * "Incredible numbers" - a hairline grid of headline statistics, with the Sun's
 * age as the featured cell. Mirrors the black hole / Earth NumbersSection.
 */
export function SunNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="The Sun by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SunSectionGlow color="var(--color-plasma)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <SunSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="Our star, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-solar"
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
