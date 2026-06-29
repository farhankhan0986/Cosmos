"use client";

import {
  type LucideIcon,
  Scale,
  Flame,
  Maximize,
  Zap,
  Waves,
  Hourglass,
  Sparkles,
} from "lucide-react";
import { SunSectionHeading, SunSectionGlow } from "./section-heading";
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
    tag: "Mass",
    title: "The Sun Contains Almost Everything",
    body: "The Sun holds 99.86% of all the mass in the Solar System. Every planet, moon, asteroid, and comet makes up less than 0.14% - and without the Sun's gravity, all of it would simply drift apart.",
    icon: Scale,
  },
  {
    id: "02",
    tag: "Fusion",
    title: "It's Constantly Exploding",
    body: "Every second, the Sun fuses about 600 million tonnes of hydrogen into helium, releasing enough energy to power the entire Solar System. The light on your face today left the Sun more than 8 minutes ago.",
    icon: Flame,
  },
  {
    id: "03",
    tag: "Scale",
    title: "It's Bigger Than You Imagine",
    body: "More than 1.3 million Earths could fit inside the Sun, and its diameter is about 109 times wider. If the Sun were the size of a front door, Earth would be about the size of a coin.",
    icon: Maximize,
  },
  {
    id: "04",
    tag: "Space Weather",
    title: "Its Storms Reach Earth",
    body: "The Sun hurls out solar flares and coronal mass ejections - vast bursts of energy and plasma. They paint the auroras, but can also disrupt satellites, GPS, radio, and power grids across the planet.",
    icon: Zap,
  },
  {
    id: "05",
    tag: "Structure",
    title: "The Surface Isn't Solid",
    body: "The Sun has no solid surface. What we see is the photosphere - a glowing layer of plasma at about 5,500°C, beneath which enormous currents of hot gas endlessly rise and fall.",
    icon: Waves,
  },
  {
    id: "06",
    tag: "Light",
    title: "Light Takes an Age to Escape",
    body: "Sunlight crosses to Earth in 8 minutes 20 seconds - but the energy itself, born in the core, can take tens to hundreds of thousands of years to bounce its way out through the dense interior first.",
    icon: Hourglass,
  },
  {
    id: "07",
    tag: "Perspective",
    title: "The Sun Is Only One Star",
    body: "The Milky Way holds an estimated 100–400 billion stars, and the observable universe perhaps hundreds of billions of galaxies. Our life-giving Sun is just one ordinary star among an unimaginable number.",
    icon: Sparkles,
  },
];

/**
 * "Mind-blowing facts" - an editorial list. Each fact is a full-width row with
 * an oversized ghost numeral, an icon, and a short explanation. Mirrors the
 * black hole / Earth FactsSection, in the solar palette.
 */
export function SunFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about the Sun"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SunSectionGlow color="var(--color-plasma)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <SunSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="Power and scale beyond intuition."
          intro="It rises every morning without fail - yet the everyday Sun runs on
            numbers the human mind can barely hold. Seven of the most staggering:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-solar/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-solar/80 transition-colors duration-500 group-hover:border-solar/40">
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
