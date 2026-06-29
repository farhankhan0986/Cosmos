"use client";

import { type LucideIcon, Ruler, Hourglass, Radiation, Orbit } from "lucide-react";
import { SectionHeading, SectionGlow } from "./section-heading";
import { Reveal } from "./reveal";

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
    tag: "Tidal Forces",
    title: "Spaghettification",
    body: "If you fell into a small black hole, gravity would pull much harder on your feet than on your head. This would stretch your body into a long, thin shape. Scientists call this process spaghettification.",
    icon: Ruler,
  },
  {
    id: "02",
    tag: "Relativity",
    title: "Time Slows Down",
    body: "Gravity near a black hole is so strong that time passes more slowly. A few hours near the event horizon could be years or even centuries for someone far away.",
    icon: Hourglass,
  },
  {
    id: "03",
    tag: "Quantum Physics",
    title: "Black Holes Can Evaporate",
    body: "Black holes don't last forever. Stephen Hawking discovered that they slowly lose energy through Hawking radiation. Over an incredibly long time, they can eventually disappear.",
    icon: Radiation,
  },
  {
    id: "04",
    tag: "Rotation",
    title: "They Twist Space and Time",
    body: "Many black holes spin at incredible speeds. As they rotate, they drag the fabric of space and time around them, creating powerful jets of energy that can stretch across entire galaxies.",
    icon: Orbit,
  },
];

/**
 * "Mind-bending physics"  an editorial list. Each fact is a full-width row
 * with an oversized ghost numeral, an icon, and a short explanation.
 */
export function FactsSection() {
  return (
    <section
      id="physics"
      aria-label="Mind-bending physics"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SectionGlow color="var(--color-violet)" at="80% 10%" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Mind-Bending Physics"
          title="Where intuition stops working."
          intro="Get close enough to a black hole and the everyday rules of space and
            time quietly break down. Four of the strangest consequences:"
        />

        <div className="mt-14">
          {FACTS.map((fact, i) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.id} delay={i * 0.04}>
                <article className="group grid grid-cols-1 gap-6 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-10">
                  <div className="flex items-center gap-5 md:col-span-4 md:items-start">
                    <span className="font-display text-6xl font-extralight leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-gold/25 sm:text-7xl">
                      {fact.id}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-gold/80 transition-colors duration-500 group-hover:border-gold/40">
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
