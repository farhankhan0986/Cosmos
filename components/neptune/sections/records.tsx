"use client";

import { motion } from "framer-motion";
import { type LucideIcon, Wind, Compass, Snowflake, Moon } from "lucide-react";
import { NeptuneSectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "@/components/sections/reveal";

type Record = {
  name: string;
  holder: string;
  value: string;
  unit: string;
  blurb: string;
  hue: string;
  icon: LucideIcon;
};

const RECORDS: Record[] = [
  {
    name: "Fastest Winds",
    holder: "Anywhere We Know",
    value: "2,100+",
    unit: "km/h",
    blurb:
      "Storms on Neptune blow faster than sound. No other planet we've studied comes close.",
    hue: "var(--color-neptune-bright)",
    icon: Wind,
  },
  {
    name: "Farthest Major Planet",
    holder: "Neptune",
    value: "8th",
    unit: "from the Sun",
    blurb:
      "Neptune sits at the outer edge of the eight planets, right before the dark and empty space beyond.",
    hue: "var(--color-neptune)",
    icon: Compass,
  },
  {
    name: "One of the Coldest Worlds",
    holder: "Neptune",
    value: "−214",
    unit: "°C",
    blurb:
      "Far from the Sun's warmth, Neptune stays locked in a deep, lasting freeze.",
    hue: "var(--color-neptune-ice)",
    icon: Snowflake,
  },
  {
    name: "Biggest Moon",
    holder: "Triton",
    value: "1",
    unit: "of a kind",
    blurb:
      "Triton is one of the coldest places ever found, and it even shoots icy geysers out into space.",
    hue: "var(--color-neptune-storm)",
    icon: Moon,
  },
];

/**
 * "Record holders" — Neptune's extremes as a card grid, each with a coloured
 * icon panel, a headline figure, and a short note in plain language. Mirrors
 * the other planet RecordsSections.
 */
export function NeptuneRecordsSection() {
  return (
    <section
      id="gallery"
      aria-label="Neptune's record holders"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full opacity-10 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, var(--color-neptune-bright) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
          index="05"
          eyebrow="Record Holders"
          title="Extremes at the edge of the map."
          intro="Farthest, coldest, windiest — by several measures, Neptune holds
            records no other planet can match."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {RECORDS.map((rec) => {
            const Icon = rec.icon;
            return (
              <motion.li
                key={rec.name}
                variants={staggerItem}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-all duration-500 hover:border-white/20 hover:shadow-[0_0_40px_-8px_rgba(255,255,255,0.08)]"
              >
                {/* Icon panel */}
                <div className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(160deg, color-mix(in oklab, ${rec.hue} 30%, transparent) 0%, rgba(3,3,8,0.35) 55%, rgba(3,3,8,0.85) 100%)`,
                    }}
                  />
                  <Icon
                    className="relative h-12 w-12 transition-transform duration-500 group-hover:scale-110"
                    strokeWidth={1.25}
                    style={{ color: `color-mix(in oklab, ${rec.hue} 85%, white)` }}
                  />
                  <span className="absolute left-4 top-4 font-mono text-[0.55rem] uppercase tracking-widest text-mist-dim">
                    {rec.name}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-light tracking-tight text-mist">
                      {rec.value}
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mist-dim">
                      {rec.unit}
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-mist">
                    {rec.holder}
                  </h3>
                  <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-mist-dim">
                    {rec.blurb}
                  </p>
                </div>

                {/* Bottom accent line on hover */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{
                    background: `linear-gradient(90deg, ${rec.hue}, transparent)`,
                  }}
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
