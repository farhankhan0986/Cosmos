"use client";

import { VenusSectionHeading, VenusSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "1962",
    title: "Mariner 2",
    body: "NASA's Mariner 2 became the first spacecraft to successfully fly past another planet, showing just how blisteringly hot Venus really is.",
  },
  {
    year: "1970",
    title: "Venera 7",
    body: "The Soviet Union's Venera 7 became the first spacecraft to land on another planet and send data back from the surface.",
  },
  {
    year: "1989",
    title: "The Magellan Mission",
    body: "NASA's Magellan spacecraft used radar to map almost all of Venus's surface, uncovering volcanoes, mountains, and huge fields of hardened lava.",
  },
  {
    year: "Present",
    title: "Watching From Above",
    body: "Scientists keep studying Venus's clouds and surface from orbit and from Earth, still hunting for signs of active volcanoes.",
  },
  {
    year: "Coming Soon",
    title: "New Missions on the Way",
    body: "NASA's DAVINCI and VERITAS, along with Europe's EnVision, are being built to find out how Venus and Earth started out so similar and ended up so different.",
  },
];

/**
 * A vertical timeline of Venus's exploration, threaded by a glowing golden
 * line. Mirrors the other planet TimelineSections.
 */
export function VenusTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Venus through time"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <VenusSectionGlow color="var(--color-venus-bright)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <VenusSectionHeading
          index="06"
          eyebrow="Venus Through Time"
          title="From a bright dot in the sky to a mapped world."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-venus-bright"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-venus-bright) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-venus-bright/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-venus-bright/90">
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
