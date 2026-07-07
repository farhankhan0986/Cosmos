"use client";

import { JupiterSectionHeading, JupiterSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "1610",
    title: "Galileo Spots Four New Worlds",
    body: "Galileo Galilei discovered Jupiter's four biggest moons, proving that not everything in the sky circles the Earth — a huge moment for how we see the universe.",
  },
  {
    year: "1973",
    title: "Pioneer 10 Flies By",
    body: "The first spacecraft ever to fly past Jupiter, opening the door to closer study of the giant planet.",
  },
  {
    year: "1979",
    title: "Voyager 1 & 2",
    body: "Two spacecraft flew past Jupiter and sent back detailed pictures of its clouds, faint rings, and moons.",
  },
  {
    year: "1995",
    title: "The Galileo Mission",
    body: "A spacecraft went into orbit around Jupiter and studied it and its moons for almost eight years.",
  },
  {
    year: "2016",
    title: "Juno Arrives",
    body: "NASA's Juno spacecraft entered orbit around Jupiter and began uncovering new secrets about its weather, magnetic field, and hidden insides.",
  },
  {
    year: "Present",
    title: "Watching and Waiting",
    body: "Juno keeps exploring Jupiter, while new missions head out to check its icy moons for any signs of life.",
  },
];

/**
 * A vertical timeline of Jupiter's discovery and exploration, threaded by a
 * glowing warm-tan line. Mirrors the other planet TimelineSections.
 */
export function JupiterTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Jupiter through time"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <JupiterSectionGlow color="var(--color-jupiter-bright)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <JupiterSectionHeading
          index="06"
          eyebrow="Jupiter Through Time"
          title="From a telescope in 1610 to a spacecraft in orbit."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-jupiter-bright"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-jupiter-bright) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-jupiter-bright/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-jupiter-bright/90">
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
