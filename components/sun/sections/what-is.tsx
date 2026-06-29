"use client";

import { SunSectionHeading, SunSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is the Sun?" - the calm landing after the hero. A lead statement, a
 * short two-paragraph explanation, and a callout that lands its sheer scale.
 */
export function WhatIsSunSection() {
  return (
    <section
      id="explore"
      aria-label="What is the Sun"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <SunSectionGlow color="var(--color-solar)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <SunSectionHeading
          index="01"
          eyebrow="The Premise"
          title="A yellow dwarf star at the center of everything."
          intro="The Sun formed about 4.6 billion years ago from a giant cloud of gas
            and dust. Today its immense gravity holds all eight planets, countless
            moons, asteroids, and comets in orbit around it."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Although it looks calm and constant from Earth, the Sun is an
              enormous sphere of superheated plasma with no solid surface -
              churning, flaring, and releasing energy into space every second of
              every day.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              And it is the engine of life. Every ray of sunlight, every ocean
              current, every harvest and every breath you take traces back to the
              fusion burning quietly at its core, 150 million kilometers away.
            </p>
          </Reveal>
        </div>

        {/* Callout - the fact that reframes the whole Solar System. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-solar/70 via-solar/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-solar/80">
              A matter of scale
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              The Sun holds 99.86% of all the mass in the Solar System. Every
              planet, moon, asteroid and comet - everything else combined - is
              less than a rounding error.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              Without its gravity, the Solar System would simply drift apart.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
