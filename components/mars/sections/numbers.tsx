"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MarsSectionHeading, MarsSectionGlow } from "./section-heading";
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
    label: "Age of Mars",
    note: "Mars formed around the same time as the rest of the Solar System, from the same disk of gas and dust that birthed the Sun and Earth.",
    featured: true,
  },
  {
    value: "228M",
    unit: "km",
    label: "Distance from the Sun",
    note: "About 1.5 times farther from the Sun than Earth — enough to make it significantly colder.",
  },
  {
    value: "−63",
    unit: "°C",
    label: "Average temperature",
    note: "Cold enough for water to freeze almost instantly. Temperatures can swing from −125°C at the poles to 20°C near the equator.",
  },
  {
    value: "24h 37m",
    label: "Length of a Martian day",
    note: "A Martian day, called a sol, is only slightly longer than an Earth day — one of many ways Mars feels almost familiar.",
  },
  {
    value: "687",
    unit: "Earth days",
    label: "Length of a Martian year",
    note: "Mars takes nearly twice as long as Earth to complete one orbit around the Sun.",
  },
  {
    value: "2",
    label: "Natural satellites",
    note: "Phobos and Deimos — small, potato-shaped moons believed to be captured asteroids. Phobos is slowly spiralling inward.",
  },
];

/**
 * "Incredible numbers" — a hairline grid of Mars statistics, with its age as
 * the featured cell. Mirrors EarthNumbersSection, retinted to the Mars palette.
 */
export function MarsNumbersSection() {
  return (
    <section
      id="numbers"
      aria-label="Mars by the numbers"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <MarsSectionGlow color="var(--color-mars-bright)" at="20% 90%" />

      <div className="relative mx-auto max-w-6xl">
        <MarsSectionHeading
          index="04"
          eyebrow="By the Numbers"
          title="The Red Planet, measured."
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
                        ? "text-[clamp(3.5rem,9vw,6rem)]"
                        : "text-[clamp(2.4rem,5vw,3.4rem)]",
                    )}
                    style={stat.featured ? { color: "var(--color-mars-bright)" } : undefined}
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
