"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EarthSectionHeading, EarthSectionGlow } from "./section-heading";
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
    value: "4.54",
    unit: "billion yrs",
    label: "Age of the Earth",
    note: "Our planet formed shortly after the birth of the Solar System, from a disk of dust and rock circling the young Sun.",
    featured: true,
  },
  {
    value: "71",
    unit: "%",
    label: "Surface covered by water",
    note: "The Blue Planet is mostly ocean - yet under 3% of that water is fresh.",
  },
  {
    value: "12,742",
    unit: "km",
    label: "Diameter",
    note: "The distance straight through Earth, from one side to the other.",
  },
  {
    value: "78 / 21",
    unit: "% N / O₂",
    label: "Atmosphere",
    note: "Mostly nitrogen and oxygen; less than 1% argon, CO₂ and trace gases.",
  },
  {
    value: "15",
    unit: "°C",
    label: "Average surface temp",
    note: "Warm enough to keep liquid water stable across much of the planet.",
  },
  {
    value: "1",
    label: "Natural satellite",
    note: "The Moon - the steady companion that stabilizes our tilt and tides.",
  },
];

/**
 * "Incredible numbers" - a hairline grid of headline statistics, with Earth's
 * age as the featured cell. Mirrors the black hole's NumbersSection.
 */
export function EarthNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Earth by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <EarthSectionGlow color="var(--color-aurora)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <EarthSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="Our home, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)] text-sky"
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
