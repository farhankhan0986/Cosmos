"use client";

import {
  type LucideIcon,
  Wind,
  Gem,
  Calculator,
  Clock,
  Hourglass,
  CloudLightning,
  Disc,
} from "lucide-react";
import { NeptuneSectionHeading, NeptuneSectionGlow } from "./section-heading";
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
    tag: "Weather",
    title: "The Windiest Place We Know",
    body: "Neptune has the strongest winds ever measured on any planet — storms can blow faster than 2,100 km/h (1,300 mph), which is faster than the speed of sound. No other planet even comes close.",
    icon: Wind,
  },
  {
    id: "02",
    tag: "Deep Inside",
    title: "It Might Rain Diamonds",
    body: "Deep inside Neptune, the pressure is so huge it can squeeze carbon into solid chunks. Scientists think these chunks act like diamonds, slowly falling through the planet's hot, thick insides.",
    icon: Gem,
  },
  {
    id: "03",
    tag: "Discovery",
    title: "Found With Maths, Not a Telescope",
    body: "Neptune is the only planet we found by working it out on paper first. Scientists noticed the nearby planet Uranus wasn't moving quite right, did the maths, and pointed a telescope exactly where Neptune turned out to be.",
    icon: Calculator,
  },
  {
    id: "04",
    tag: "Spin",
    title: "A Day Shorter Than You'd Guess",
    body: "Neptune is huge, but it spins fast. One full day — one spin all the way around — takes just about 16 hours, which is shorter than a day on Earth.",
    icon: Clock,
  },
  {
    id: "05",
    tag: "Orbit",
    title: "One Year Takes 165 of Ours",
    body: "Neptune is so far from the Sun that going around it just once takes 165 Earth years. Since it was discovered in 1846, it has only completed one full trip.",
    icon: Hourglass,
  },
  {
    id: "06",
    tag: "Storms",
    title: "A Giant Dark Storm",
    body: "Neptune sometimes grows huge storms, like the Great Dark Spot first seen in 1989. Unlike similar storms on other planets, Neptune's storms come and go over time instead of sticking around for good.",
    icon: CloudLightning,
  },
  {
    id: "07",
    tag: "Rings",
    title: "Neptune Has Rings Too",
    body: "Five faint rings made of dust and ice circle Neptune. They're much darker and harder to see than Saturn's famous rings, which is why we didn't know about them for so long.",
    icon: Disc,
  },
];

/**
 * "Mind-blowing facts" — an editorial list in plain, simple language. Each
 * fact is a full-width row with an oversized ghost numeral, an icon, and a
 * short explanation. Mirrors the other planet FactsSections.
 */
export function NeptuneFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about Neptune"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <NeptuneSectionGlow color="var(--color-neptune-bright)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="A cold, quiet-looking world full of surprises."
          intro="Neptune looks calm from far away, but up close it's one of the
            wildest planets we know. Seven things that make it so strange:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-neptune-bright/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-neptune-bright/80 transition-colors duration-500 group-hover:border-neptune-bright/40">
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
