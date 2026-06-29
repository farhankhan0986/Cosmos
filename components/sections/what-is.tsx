"use client";

import { SectionHeading, SectionGlow } from "./section-heading";
import { Reveal } from "./reveal";

/**
 * "What Is a Black Hole?"  the calm landing after the hero. A lead statement,
 * a short two-paragraph explanation, and a myth-busting callout that reframes
 * the popular "cosmic vacuum cleaner" idea.
 */
export function WhatIsSection() {
  return (
    <section
      id="explore"
      aria-label="What is a black hole"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SectionGlow color="var(--color-space-blue)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="The Premise"
          title="A black hole is not a hole in space."
          intro="A black hole forms when a huge amount of matter is squeezed into an incredibly small space. Its gravity becomes so strong that it bends space and time, pulling everything inward."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
             Every black hole begins with the death of a massive star. Over billions of years, it grows larger by consuming nearby gas, stars, and even other black holes, eventually becoming the invisible giant at the center of a galaxy.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
           Black holes are among the most mysterious objects in the universe. Their immense gravity bends space, slows time, and challenges everything we know about physics.
            </p>
          </Reveal>
        </div>

        {/* Myth-busting callout  the single most common misconception. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-gold/70 via-gold/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-gold/80">
              Common belief, corrected
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Black holes do not “suck” the universe in. If the Sun were swapped for
              a black hole of the same mass, Earth would keep orbiting almost exactly
              as it does today.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              Only what ventures extremely close  past the point of no return  is
              ever trapped.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
