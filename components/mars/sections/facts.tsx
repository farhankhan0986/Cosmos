"use client";

import {
  type LucideIcon,
  Droplets,
  Mountain,
  Layers,
  Snowflake,
  Wind,
  Sunset,
  Rocket,
} from "lucide-react";
import { MarsSectionHeading, MarsSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Fact = {
  id: string;
  tag: string;
  title: string;
  body: string;
  icon: LucideIcon;
};

const FACTS: Fact[] = [
  {
    id: "01",
    tag: "Hydrology",
    title: "Mars Was Once Wet",
    body: "Billions of years ago, Mars had flowing rivers, deep lakes, and perhaps a vast northern ocean. Today, dried river valleys and mineral deposits reveal that liquid water once carved its landscape — and many scientists believe it may have been capable of supporting simple microbial life.",
    icon: Droplets,
  },
  {
    id: "02",
    tag: "Volcanism",
    title: "Home to the Tallest Volcano",
    body: "Olympus Mons is the largest volcano in the Solar System, standing 22 km (13.6 miles) tall — nearly three times the height of Mount Everest — and stretching about 600 km across. If placed on Earth, it would cover an entire country.",
    icon: Mountain,
  },
  {
    id: "03",
    tag: "Geology",
    title: "The Largest Canyon System",
    body: "Valles Marineris is one of the largest canyon systems ever discovered: 4,000 km long, up to 200 km wide, and 7 km deep. It is nearly ten times longer than the Grand Canyon and would stretch nearly across the entire United States.",
    icon: Layers,
  },
  {
    id: "04",
    tag: "Cryosphere",
    title: "Water Still Exists — As Ice",
    body: "Although liquid water is rare on the surface today, Mars contains enormous amounts of frozen water locked in polar ice caps and buried beneath the soil. Scientists continue searching for evidence of underground liquid water reservoirs.",
    icon: Snowflake,
  },
  {
    id: "05",
    tag: "Meteorology",
    title: "Giant Planet-Wide Dust Storms",
    body: "Mars experiences some of the largest dust storms in the Solar System. Some grow so massive they engulf the entire planet for weeks or even months. Despite their immense size, the thin Martian atmosphere means the winds carry far less force than a hurricane on Earth.",
    icon: Wind,
  },
  {
    id: "06",
    tag: "Atmosphere",
    title: "Sunsets Appear Blue",
    body: "Unlike Earth's warm orange-red sunsets, sunsets on Mars appear a ghostly blue. Fine iron-rich dust in the thin atmosphere scatters sunlight differently, creating a hauntingly beautiful blue glow around the setting Sun.",
    icon: Sunset,
  },
  {
    id: "07",
    tag: "Exploration",
    title: "No Human Has Ever Been There",
    body: "Dozens of robotic missions have explored Mars — orbiters, landers, and rovers — but no human has ever set foot on its surface. NASA, ESA, and private companies like SpaceX are actively working toward crewed missions that could make humanity a multi-planet species.",
    icon: Rocket,
  },
];

/**
 * "Mind-blowing facts" — editorial list of seven Mars revelations. Each fact
 * is a full-width row with a ghost numeral, icon, and explanation. Mirrors
 * EarthFactsSection, retinted to the Mars rust palette.
 */
export function MarsFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about Mars"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <MarsSectionGlow color="var(--color-mars-bright)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <MarsSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="A familiar world full of extraordinary surprises."
          intro="We have been watching Mars for centuries and sending robots for decades — yet it never stops surprising us. Seven reasons why:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span
                      className="font-display text-6xl font-extralight leading-none transition-colors duration-500 sm:text-7xl"
                      style={{
                        color: "rgba(255,255,255,0.07)",
                      }}
                    >
                      {fact.id}
                    </span>
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 transition-colors duration-500 group-hover:border-[var(--color-mars-bright)]/40"
                      style={{ color: "color-mix(in oklab, var(--color-mars-bright) 80%, transparent)" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="md:col-span-8">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.32em] text-mist-faint">
                      {fact.tag}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-light tracking-tight text-mist sm:text-3xl">
                      {fact.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-pretty text-[1.02rem] leading-relaxed text-mist-dim">
                      {fact.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
