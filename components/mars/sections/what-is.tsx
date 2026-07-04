"use client";

import { MarsSectionHeading, MarsSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is Mars?" — the calm landing after the hero. A lead statement,
 * two explanatory paragraphs, and a callout that reframes just how
 * alien yet familiar the Red Planet is.
 */
export function WhatIsMarsSection() {
  return (
    <section
      id="explore"
      aria-label="What is Mars"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <MarsSectionGlow color="var(--color-mars)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <MarsSectionHeading
          index="01"
          eyebrow="The Premise"
          title="The fourth planet from the Sun — and our greatest frontier."
          intro="Mars is the second smallest planet in our Solar System, known for its iconic rust-red surface. Cold, dusty, and geologically ancient, it is also the most Earth-like world we have ever found."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Its rusty colour comes from iron oxide — rust — blanketing its surface.
              Beneath that familiar redness lie towering volcanoes, a canyon system
              that would stretch across an entire continent, and polar ice caps that
              grow and shrink with the seasons.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Although Mars is now cold and dry, scientists believe it once had
              rivers, lakes, and possibly even a vast northern ocean. That ancient
              water makes it one of the best places in the Solar System to search
              for signs of past — or even present — microbial life.
            </p>
          </Reveal>
        </div>

        {/* Callout */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-[var(--color-mars-bright)]/70 via-[var(--color-mars-bright)]/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em]"
               style={{ color: "color-mix(in oklab, var(--color-mars-bright) 80%, transparent)" }}>
              A matter of scale
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Mars is the only known planet inhabited entirely by robots — dozens of
              spacecraft have mapped its surface, sampled its soil, and listened to
              its winds, yet no human foot has ever touched its ground.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              That will change within our lifetimes.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
