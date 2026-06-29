"use client";

import { SunSectionHeading, SunSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "4.6 Bya",
    title: "A Star Ignites",
    body: "A collapsing cloud of gas and dust contracts until its core grows hot and dense enough to spark nuclear fusion - and the Sun begins to shine.",
  },
  {
    year: "4.5 Bya",
    title: "The Planets Form",
    body: "From the leftover disk of gas and dust circling the young Sun, the eight planets - including Earth - coalesce and settle into orbit.",
  },
  {
    year: "Today",
    title: "Main Sequence",
    body: "The Sun sits in the long, stable middle of its life, steadily fusing hydrogen into helium - roughly halfway through its hydrogen fuel.",
  },
  {
    year: "+5 Byr",
    title: "The Red Giant",
    body: "Its core hydrogen spent, the Sun swells into a red giant, likely engulfing Mercury and Venus. Earth's surface becomes utterly uninhabitable.",
  },
  {
    year: "+7 Byr",
    title: "A Planetary Nebula",
    body: "The dying Sun gently sheds its outer layers into space, lighting them up as a vast, glowing shell - a planetary nebula.",
  },
  {
    year: "Final",
    title: "The White Dwarf",
    body: "All that remains is the exposed core: a dense, Earth-sized white dwarf, quietly cooling and fading over billions of years.",
  },
];

/**
 * A vertical timeline of the Sun's life - from ignition to its final embers as a
 * white dwarf - threaded by a glowing solar line. Mirrors the black hole /
 * Earth TimelineSection.
 */
export function SunTimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="The Sun through time"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SunSectionGlow color="var(--color-solar)" at="50% 0%" />

      <div className="relative mx-auto max-w-3xl">
        <SunSectionHeading
          index="06"
          eyebrow="The Sun Through Time"
          title="A ten-billion-year life, in six beats."
        />

        <ol className="mt-16">
          {MILESTONES.map((m, i) => (
            <li key={m.title} className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-9">
              {/* Thread + node */}
              <div className="flex flex-col items-center">
                <span
                  className="z-10 mt-1.5 h-3 w-3 rounded-full bg-solar"
                  style={{
                    boxShadow:
                      "0 0 12px 2px color-mix(in oklab, var(--color-solar) 70%, transparent)",
                  }}
                />
                {i < MILESTONES.length - 1 && (
                  <span className="w-px flex-1 bg-gradient-to-b from-solar/40 via-white/10 to-white/5" />
                )}
              </div>

              {/* Entry */}
              <Reveal delay={i * 0.04} className="pb-12">
                <p className="font-mono text-sm tracking-[0.2em] text-solar/90">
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
