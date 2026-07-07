"use client";

import {
  type LucideIcon,
  Scale,
  Tornado,
  Zap,
  Magnet,
  Moon,
  Layers,
  Shield,
} from "lucide-react";
import { JupiterSectionHeading, JupiterSectionGlow } from "./section-heading";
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
    tag: "Size",
    title: "Bigger Than Every Other Planet Put Together",
    body: "Jupiter is so big that every other planet in the Solar System could fit inside it. It weighs more than two and a half times as much as all the other planets combined.",
    icon: Scale,
  },
  {
    id: "02",
    tag: "Storms",
    title: "A Storm That Never Stops",
    body: "Jupiter's Great Red Spot is the biggest storm we've ever seen on any planet. It has been spinning for at least 190 years, maybe much longer. Earth could fit inside it, even though it has slowly been shrinking.",
    icon: Tornado,
  },
  {
    id: "03",
    tag: "Weather",
    title: "Lightning Far Stronger Than Earth's",
    body: "Deep inside Jupiter's thick clouds, huge lightning bolts flash — some up to three times stronger than the lightning we see here on Earth.",
    icon: Zap,
  },
  {
    id: "04",
    tag: "Magnetism",
    title: "The Strongest Force Field Around",
    body: "Jupiter has the strongest magnetic field of any planet. It's about 20,000 times stronger than Earth's, and stretches millions of kilometres out into space.",
    icon: Magnet,
  },
  {
    id: "05",
    tag: "Moons",
    title: "A Mini Solar System of Its Own",
    body: "Jupiter has 95 moons that we know of. Its four biggest — Io, Europa, Ganymede, and Callisto — were spotted by Galileo back in 1610, and each one is its own strange, fascinating world.",
    icon: Moon,
  },
  {
    id: "06",
    tag: "No Ground to Stand On",
    title: "There's No Surface to Land On",
    body: "Jupiter isn't rocky like Earth. The deeper you go into its clouds, the thicker and hotter the gas gets, until it turns into a strange, heavy liquid. Scientists think there might be a solid core buried deep at the centre.",
    icon: Layers,
  },
  {
    id: "07",
    tag: "Protector",
    title: "Earth's Cosmic Shield",
    body: "Jupiter's huge gravity pulls in or flings away many comets and asteroids before they can reach the inner planets. That's why some people call it the Solar System's shield — though it doesn't stop every single one.",
    icon: Shield,
  },
];

/**
 * "Mind-blowing facts" — an editorial list in plain, simple language. Each
 * fact is a full-width row with an oversized ghost numeral, an icon, and a
 * short explanation. Mirrors the other planet FactsSections.
 */
export function JupiterFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about Jupiter"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <JupiterSectionGlow color="var(--color-jupiter-bright)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <JupiterSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="A giant world full of extremes."
          intro="Jupiter doesn't do anything small. Seven things that make it the
            most dramatic planet in our Solar System:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-jupiter-bright/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-jupiter-bright/80 transition-colors duration-500 group-hover:border-jupiter-bright/40">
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
