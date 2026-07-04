"use client";

import { MarsSectionHeading, MarsSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "1965",
    title: "Mariner 4",
    body: "The first spacecraft to successfully fly past Mars, sending back the first close-up images of another planet — a cratered, alien world very different from what astronomers had imagined.",
  },
  {
    year: "1976",
    title: "Viking 1 Lands",
    body: "The first successful soft landing on Mars. Viking 1 operated for over six years, transmitting thousands of images and conducting the first experiments searching for signs of microbial life.",
  },
  {
    year: "1997",
    title: "Mars Pathfinder & Sojourner",
    body: "The first Mars rover, Sojourner, rolled across the Martian surface — proving that mobile robotic exploration was possible and transforming how we study planetary surfaces.",
  },
  {
    year: "2004",
    title: "Spirit & Opportunity",
    body: "Twin rovers landed on opposite sides of Mars. Opportunity would go on to operate for nearly 15 years, travelling over 45 km and finding definitive evidence that Mars once had liquid water.",
  },
  {
    year: "2012",
    title: "Curiosity Rover",
    body: "NASA's car-sized rover landed in Gale Crater to investigate whether Mars once supported conditions suitable for life — confirming that ancient Mars had freshwater lakes that could have harboured microbes.",
  },
  {
    year: "2021",
    title: "Perseverance & Ingenuity",
    body: "Perseverance began searching for signs of ancient microbial life and collecting rock samples for eventual return to Earth. Ingenuity became the first aircraft to achieve powered flight on another planet.",
  },
  {
    year: "Present",
    title: "The Next Frontier",
    body: "Multiple orbiters and rovers continue exploring Mars while NASA, ESA, and SpaceX develop the technology and plans for the first crewed missions to the surface — perhaps within this decade.",
  },
];

/**
 * A vertical timeline of Mars exploration, from the first flyby to today's
 * rovers and tomorrow's human missions. Mirrors EarthTimelineSection,
 * threaded with a rust-orange glowing line.
 */
export function MarsTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Timeline of Mars exploration"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <MarsSectionGlow color="var(--color-mars-bright)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <MarsSectionHeading
          index="06"
          eyebrow="Mars Through Time"
          title="Six decades of exploration, in seven beats."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full"
                  style={{
                    background: "var(--color-mars-bright)",
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-mars-bright) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span
                    className="w-px flex-1"
                    style={{
                      background:
                        "linear-gradient(to bottom, color-mix(in oklab, var(--color-mars-bright) 40%, transparent), rgba(255,255,255,0.05))",
                    }}
                  />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p
                  className="font-mono text-sm tracking-[0.2em]"
                  style={{ color: "color-mix(in oklab, var(--color-mars-bright) 90%, transparent)" }}
                >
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
