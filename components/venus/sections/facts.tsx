"use client";

import {
  type LucideIcon,
  Flame,
  CloudFog,
  RotateCcw,
  Hourglass,
  Gauge,
  Mountain,
  Droplet,
} from "lucide-react";
import { VenusSectionHeading, VenusSectionGlow } from "./section-heading";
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
    tag: "Heat",
    title: "The Hottest Planet, Not the Closest",
    body: "Mercury sits closer to the Sun, but Venus is hotter. Its thick blanket of gas traps heat so well that the surface reaches about 465°C — hot enough to melt lead.",
    icon: Flame,
  },
  {
    id: "02",
    tag: "Sky",
    title: "Clouds Made of Acid",
    body: "The clouds covering Venus are made mostly of sulfuric acid. They reflect so much sunlight that Venus is the brightest planet we see from Earth, though the acid burns away long before it reaches the ground.",
    icon: CloudFog,
  },
  {
    id: "03",
    tag: "Spin",
    title: "It Spins the Wrong Way",
    body: "Almost every planet spins the same way, but Venus spins backwards. If you stood on its surface, you would see the Sun rise in the west and set in the east.",
    icon: RotateCcw,
  },
  {
    id: "04",
    tag: "Time",
    title: "A Day Longer Than a Year",
    body: "Venus turns so slowly that one full spin takes 243 Earth days — longer than the 225 days it takes to circle the Sun. Its day is longer than its year.",
    icon: Hourglass,
  },
  {
    id: "05",
    tag: "Pressure",
    title: "Crushing Weight in the Air",
    body: "The air pressure on Venus is about 92 times stronger than on Earth. Standing there would feel like being almost 900 metres underwater. No spacecraft has ever lasted more than a few hours on the surface.",
    icon: Gauge,
  },
  {
    id: "06",
    tag: "Volcanoes",
    title: "Thousands of Volcanoes",
    body: "Venus has more volcanoes than any other planet we know of. Some scientists think a few of them might still be erupting today.",
    icon: Mountain,
  },
  {
    id: "07",
    tag: "Past",
    title: "It May Have Once Had Oceans",
    body: "Billions of years ago, Venus might have had liquid water and a climate a bit like Earth's. As heat built up and stayed trapped in its air, the water disappeared and it turned into the scorching world we see now.",
    icon: Droplet,
  },
];

/**
 * "Mind-blowing facts" — an editorial list in plain, simple language. Each
 * fact is a full-width row with an oversized ghost numeral, an icon, and a
 * short explanation. Mirrors the other planet FactsSections.
 */
export function VenusFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about Venus"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <VenusSectionGlow color="var(--color-venus-toxic)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <VenusSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="A beautiful sky hiding a brutal world."
          intro="Venus looks calm and golden from far away. Up close, it's one of
            the strangest and harshest planets we know. Seven things that make
            it so different:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-venus-bright/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-venus-bright/80 transition-colors duration-500 group-hover:border-venus-bright/40">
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
