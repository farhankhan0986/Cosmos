"use client";

import { NeptuneSectionHeading, NeptuneSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "1612",
    title: "Galileo Spots It, But Miscounts It",
    body: "Galileo Galilei recorded Neptune in his notes while looking at Jupiter — but he thought it was just a distant star, not a planet.",
  },
  {
    year: "1846",
    title: "Found With Maths, Not a Telescope",
    body: "Astronomers noticed the planet Uranus wasn't moving quite right. They worked out on paper where an unseen planet must be pulling on it — then pointed a telescope there and found Neptune, almost exactly where the maths said it would be.",
  },
  {
    year: "1989",
    title: "Voyager 2 Says Hello",
    body: "NASA's Voyager 2 became the first — and so far only — spacecraft to fly past Neptune. It sent back the first close-up pictures, showing the Great Dark Spot, faint rings, and the icy moon Triton.",
  },
  {
    year: "2011",
    title: "One Full Trip Around the Sun",
    body: "165 years after it was discovered, Neptune finally completed its very first full orbit of the Sun since we found it.",
  },
  {
    year: "Present",
    title: "New Eyes on Neptune",
    body: "No spacecraft has visited since Voyager 2, but powerful telescopes like the James Webb Space Telescope keep watching Neptune from afar, and new missions to visit it have been proposed.",
  },
];

/**
 * A vertical timeline of Neptune's discovery and exploration, threaded by a
 * glowing icy-blue line. Mirrors the other planet TimelineSections.
 */
export function NeptuneTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Neptune through time"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <NeptuneSectionGlow color="var(--color-neptune-bright)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <NeptuneSectionHeading
          index="06"
          eyebrow="Neptune Through Time"
          title="From a mistaken star to a mapped world."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-neptune-bright"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-neptune-bright) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-neptune-bright/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-neptune-bright/90">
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
