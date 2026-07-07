"use client";

import { JupiterSectionHeading, JupiterSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is Jupiter?" — the calm landing after the hero. A lead statement, two
 * plain-English paragraphs, and a callout about its huge family of moons.
 */
export function WhatIsJupiterSection() {
  return (
    <section
      id="explore"
      aria-label="What is Jupiter"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <JupiterSectionGlow color="var(--color-jupiter)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <JupiterSectionHeading
          index="01"
          eyebrow="The Premise"
          title="The biggest planet — and the guardian of our neighbourhood."
          intro="Jupiter is the fifth planet from the Sun and by far the largest one
            we have. It's a 'gas giant' — a huge ball made mostly of hydrogen and
            helium, the same stuff our Sun is made of, with no solid ground
            anywhere on it."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Jupiter is so big that every other planet in our Solar System
              could fit inside it, with room to spare. Its clouds are painted
              in bands of orange, white, and brown, stirred up by winds and
              storms that never really stop.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Its huge gravity also helps keep our neighbourhood safe. Jupiter
              often pulls in or flings away comets and asteroids that might
              otherwise come our way — acting like a giant shield for the
              inner planets, including Earth.
            </p>
          </Reveal>
        </div>

        {/* Callout — the sheer size of Jupiter's moon family. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-jupiter-bright/70 via-jupiter-bright/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-jupiter-bright/80">
              A matter of scale
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Jupiter has 95 known moons and counting — more than any other
              planet. Its four biggest, Io, Europa, Ganymede, and Callisto, are
              each their own strange little world, first spotted by Galileo
              more than 400 years ago.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              Some of them may even hide oceans of water beneath their icy
              shells.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
