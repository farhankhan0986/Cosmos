"use client";

import { EarthSectionHeading, EarthSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is Earth?" - the calm landing after the hero. A lead statement, a short
 * two-paragraph explanation, and a callout reframing how rare our world is.
 */
export function WhatIsEarthSection() {
  return (
    <section
      id="explore"
      aria-label="What is Earth"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <EarthSectionGlow color="var(--color-sky)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <EarthSectionHeading
          index="01"
          eyebrow="The Premise"
          title="The third planet from the Sun - and the only one alive."
          intro="Earth is the fifth largest world in our Solar System and the only one we know of with liquid water on its surface, a breathable atmosphere, and the conditions for life to take hold."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              For more than 4.5 billion years, Earth has shaped continents,
              oceans, weather, and every living creature ever discovered. It is a
              restless, self-renewing machine - its surface forever rebuilt by
              fire below and water above.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              And it is deeply connected to the cosmos. Nearly every atom in your
              body was forged inside ancient stars, billions of years before
              Earth itself was born - making us, quite literally, the universe
              becoming aware of itself.
            </p>
          </Reveal>
        </div>

        {/* Callout - the single most humbling fact about our world. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-sky/70 via-sky/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-sky/80">
              A matter of perspective
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Despite oceans covering most of its face, Earth is astonishingly
              dry - all of its water amounts to just a fraction of a percent of
              the planet&apos;s mass, a thin film of blue on a ball of rock and
              iron.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              Everything that has ever lived has depended on that thin film.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
