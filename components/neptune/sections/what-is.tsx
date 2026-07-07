"use client";

import { NeptuneSectionHeading, NeptuneSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is Neptune?" — the calm landing after the hero. A lead statement, two
 * plain-English paragraphs, and a callout that lands just how far away it is.
 */
export function WhatIsNeptuneSection() {
  return (
    <section
      id="explore"
      aria-label="What is Neptune"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <NeptuneSectionGlow color="var(--color-neptune)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <NeptuneSectionHeading
          index="01"
          eyebrow="The Premise"
          title="The last big planet before the dark."
          intro="Neptune is the eighth and farthest planet from the Sun. It's called
            an 'ice giant' — a huge ball made mostly of gas and icy material, with
            no solid ground anywhere on it."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Its deep blue colour comes from a gas called methane in its air.
              Methane soaks up red light and lets blue light bounce back out —
              though scientists think something else in the atmosphere might be
              adding to that rich blue too, and they&apos;re still not sure what it is.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              You would expect a planet this far from the Sun&apos;s warmth to be
              quiet and still. It isn&apos;t. Neptune has the strongest winds ever
              measured on any planet, and giant storms that can appear and fade
              away over the years.
            </p>
          </Reveal>
        </div>

        {/* Callout — the fact that lands just how far out it really is. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-neptune-bright/70 via-neptune-bright/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-neptune-bright/80">
              A matter of distance
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Neptune sits about 4.5 billion kilometres from the Sun — so far
              that sunlight takes over 4 hours just to reach it. From up there,
              our Sun would look like little more than a very bright star.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              It marks the edge of the eight major planets, right before the
              vast, empty dark beyond.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
