"use client";

import { SectionHeading, SectionGlow } from "./section-heading";
import { Reveal } from "./reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "1915",
    title: "Einstein Changes Gravity",
    body: "Albert Einstein introduced the Theory of General Relativity, showing that gravity bends space and time. This idea laid the foundation for our understanding of black holes.",
  },
  {
    year: "1916",
    title: "The First Black Hole Theory",
    body: "Karl Schwarzschild found the first mathematical solution to Einstein's equations, predicting the existence of what we now call a black hole.",
  },
  {
    year: "1974",
    title: "Hawking Radiation",
    body: "Stephen Hawking discovered that black holes slowly lose energy by emitting tiny particles. This means black holes are not completely black and can eventually disappear.",
  },
  {
    year: "2015",
    title: "Gravitational Waves Detected",
    body: "Scientists at LIGO detected ripples in space and time caused by two black holes colliding, confirming one of Einstein's greatest predictions.",
  },
  {
    year: "2019",
    title: "The First Black Hole Image",
    body: "The Event Horizon Telescope captured the first-ever image of a black hole, M87*, located about 55 million light-years from Earth.",
  },
  {
    year: "2022",
    title: "The Black Hole in Our Galaxy",
    body: "The Event Horizon Telescope revealed the first image of Sagittarius A*, the supermassive black hole at the center of the Milky Way.",
  },
];

/**
 * A vertical timeline of the milestones that took black holes from a line of
 * mathematics to a photograph, threaded by a glowing gold line.
 */
export function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="A century of discovery"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SectionGlow color="var(--color-space-blue)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          index="07"
          eyebrow="A Century of Discovery"
          title="From equation to photograph."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-gold"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-gold) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-gold/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-gold/90">
                  {m.year}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-mist">
                  {m.title}
                </h3>
                <p className="mt-2 text-pretty text-[0.97rem] leading-relaxed text-mist-dim">
                  {m.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
