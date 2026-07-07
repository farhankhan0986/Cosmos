"use client";

import { VenusSectionHeading, VenusSectionGlow } from "./section-heading";
import { Reveal } from "@/components/sections/reveal";

/**
 * "What is Venus?" — the calm landing after the hero. A lead statement, two
 * plain-English paragraphs, and a callout about Venus's lost oceans.
 */
export function WhatIsVenusSection() {
  return (
    <section
      id="explore"
      aria-label="What is Venus"
      className="relative overflow-hidden bg-void px-6 py-28 sm:py-36"
    >
      <VenusSectionGlow color="var(--color-venus)" at="50% -10%" />

      <div className="relative mx-auto max-w-6xl">
        <VenusSectionHeading
          index="01"
          eyebrow="The Premise"
          title="Almost Earth's twin — until you get close."
          intro="Venus is the second planet from the Sun and the sixth largest
            planet in the Solar System. People often call it Earth's twin
            because it's almost the same size and made of similar rock. But
            that's where the similarities end."
        />

        <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          <Reveal>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Venus is wrapped in a thick blanket of gas that traps heat like a
              greenhouse turned up far too high. That&apos;s why it&apos;s the hottest
              planet in the Solar System — even hotter than Mercury, which
              sits closer to the Sun.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-pretty text-[1.05rem] leading-relaxed text-mist/80">
              Long ago, Venus might have looked a lot like Earth, maybe even
              with oceans of its own. But over billions of years, the trapped
              heat kept building up until the water disappeared for good,
              leaving behind the scorched, toxic world we see today.
            </p>
          </Reveal>
        </div>

        {/* Callout — the fate that split Venus from Earth. */}
        <Reveal delay={0.05} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-venus-bright/70 via-venus-bright/20 to-transparent"
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-venus-bright/80">
              A matter of fate
            </p>
            <blockquote className="mt-4 max-w-3xl text-balance font-display text-xl font-light leading-snug text-mist sm:text-2xl">
              Billions of years ago, Venus may have had liquid water and a
              climate a bit like Earth&apos;s. As the heat trapped in its
              atmosphere kept rising, the oceans boiled away for good.
            </blockquote>
            <figcaption className="mt-4 text-sm text-mist-dim">
              Venus shows what can happen when a planet&apos;s heat has nowhere
              left to go.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
