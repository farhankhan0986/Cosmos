"use client";

import { EarthSectionHeading, EarthSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "4.54 Bya",
    title: "Earth Forms",
    body: "Our planet coalesces from dust and rock orbiting the young Sun, growing molten-hot under relentless bombardment.",
  },
  {
    year: "4.4 Bya",
    title: "The First Oceans",
    body: "As the surface cools, water vapor condenses and the earliest oceans begin to gather - the cradle for everything to come.",
  },
  {
    year: "3.7 Bya",
    title: "Life Appears",
    body: "The earliest convincing evidence of life shows up in the rock record: simple, single-celled organisms in the young seas.",
  },
  {
    year: "2.4 Bya",
    title: "The Great Oxygenation",
    body: "Photosynthesizing microbes flood the air with oxygen, transforming the atmosphere and remaking the planet's chemistry.",
  },
  {
    year: "541 Mya",
    title: "The Cambrian Explosion",
    body: "In a geological blink, complex life diversifies into a riot of body plans - the ancestors of nearly every animal alive today.",
  },
  {
    year: "66 Mya",
    title: "The Dinosaurs Fall",
    body: "A massive asteroid impact triggers a mass extinction, clearing the stage and opening the way for mammals to rise.",
  },
  {
    year: "300 Kya",
    title: "Humans Emerge",
    body: "Modern humans, Homo sapiens, appear in Africa - the first creatures to one day look back at the planet from outside it.",
  },
  {
    year: "1969",
    title: "We Leave Home",
    body: "Humans walk on the Moon for the first time and turn the cameras around, giving us our first true portrait of Earth from space.",
  },
];

/**
 * A vertical timeline of Earth's story, from a ball of molten rock to the first
 * footprints on the Moon, threaded by a glowing sky-blue line. Mirrors the
 * black hole's TimelineSection.
 */
export function EarthTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Earth through time"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <EarthSectionGlow color="var(--color-sky)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <EarthSectionHeading
          index="06"
          eyebrow="Earth Through Time"
          title="Four and a half billion years, in eight beats."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-sky"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-sky) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-sky/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-sky/90">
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
