"use client";

import {
  type LucideIcon,
  Globe,
  Wind,
  Magnet,
  Moon,
  Mountain,
  Waves,
  Rocket,
} from "lucide-react";
import { EarthSectionHeading, EarthSectionGlow } from "./section-heading";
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
    tag: "Geodesy",
    title: "Earth Isn't Perfectly Round",
    body: "Because it spins, Earth bulges at the equator and flattens at the poles - a shape scientists call an oblate spheroid. The equator sits about 43 km (27 miles) farther from the center than the poles do.",
    icon: Globe,
  },
  {
    id: "02",
    tag: "Atmosphere",
    title: "A Thin Shield Keeps Us Alive",
    body: "Earth's atmosphere is far more than air. It filters harmful radiation, burns up most incoming meteoroids, and traps just enough heat to keep the planet warm. Without it, Earth would be as lifeless as the Moon.",
    icon: Wind,
  },
  {
    id: "03",
    tag: "Geomagnetism",
    title: "An Invisible Magnetic Shield",
    body: "Deep inside, an ocean of molten iron churns constantly, generating a magnetic field that wraps the whole planet. It deflects the solar wind that would otherwise strip our atmosphere away, atom by atom.",
    icon: Magnet,
  },
  {
    id: "04",
    tag: "Celestial Mechanics",
    title: "The Moon Slows Us Down",
    body: "Earth once spun far faster - a day lasted only about 22 hours hundreds of millions of years ago. The Moon's gravity gradually brakes our rotation, and steadies our axial tilt, keeping the climate stable.",
    icon: Moon,
  },
  {
    id: "05",
    tag: "Geology",
    title: "The Surface Is Still Alive",
    body: "Earth's crust is broken into tectonic plates that drift a few centimeters a year - about as fast as your fingernails grow. Their slow collisions raise mountains, open oceans, and shake the ground. The Himalayas still rise every year.",
    icon: Mountain,
  },
  {
    id: "06",
    tag: "Biosphere",
    title: "Most of Your Oxygen Comes from the Sea",
    body: "Forests get the credit, but roughly half the oxygen you breathe is made by phytoplankton - microscopic drifting organisms in the oceans. Every other breath is a gift from the water.",
    icon: Waves,
  },
  {
    id: "07",
    tag: "Motion",
    title: "You're Moving Faster Than You Think",
    body: "It feels perfectly still, yet Earth spins at ~1,670 km/h at the equator, orbits the Sun at ~107,000 km/h, and races around the Milky Way at roughly 828,000 km/h - all at once.",
    icon: Rocket,
  },
];

/**
 * "Mind-blowing facts" - an editorial list. Each fact is a full-width row with
 * an oversized ghost numeral, an icon, and a short explanation. Mirrors the
 * black hole's FactsSection, retinted to the Earth palette.
 */
export function EarthFactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-blowing facts about Earth"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <EarthSectionGlow color="var(--color-aurora)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <EarthSectionHeading
          index="02"
          eyebrow="Mind-Blowing Facts"
          title="A familiar world, full of strangeness."
          intro="We live on its surface and rarely look twice - yet Earth keeps a
            long list of quietly astonishing secrets. Seven of the best:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-sky/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-sky/80 transition-colors duration-500 group-hover:border-sky/40">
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
