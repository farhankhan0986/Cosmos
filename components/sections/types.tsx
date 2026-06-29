"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "./reveal";

type Kind = {
  name: string;
  mass: string;
  blurb: string;
  /** 1–4 relative scale for the visual bar */
  scale: number;
  hypothetical?: boolean;
  hue: string;
  imgURL: string;
  badge?: string;
};

const KINDS: Kind[] = [
  {
    name: "Primordial",
    mass: "Hypothetical",
    blurb:
      "May have formed in the first instants after the Big Bang. None confirmed - and a leading candidate for dark matter.",
    scale: 1,
    hypothetical: true,
    hue: "var(--color-violet)",
    imgURL:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHHhmUWqSz1iM3y2VlaO7lorIcQycK0XZP0_J64uoNJLn38fgkZjkv8Fo&s=10",
    badge: "Theoretical",
  },
  {
    name: "Stellar-Mass",
    mass: "5 – 100 Suns",
    blurb:
      "Left behind when a massive star explodes as a supernova. Thousands drift unseen through our galaxy alone.",
    scale: 2,
    hue: "var(--color-gold)",
    imgURL:
      "https://physicsworld.com/wp-content/uploads/2019/11/Stellar-black-hole.jpg",
  },
  {
    name: "Intermediate",
    mass: "100 – 100,000 Suns",
    blurb:
      "The rarest and least understood class. Convincing evidence has only emerged in the last decade, bridging two extremes.",
    scale: 3,
    hue: "var(--color-ember)",
    imgURL:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpbvK5jiu2rGxuaNvYXMiQE9nEwlXItUqxImYxMCTNeg&s=10",
 
  },
  {
    name: "Supermassive",
    mass: "Millions – Billions",
    blurb:
      "Anchors the centre of nearly every large galaxy - including our own Milky Way's Sagittarius A*, first imaged in 2022.",
    scale: 4,
    hue: "var(--color-space-blue)",
    imgURL:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
  },
];

const BAR_COLORS = [
  "bg-violet-400/70",
  "bg-amber-400/70",
  "bg-orange-400/70",
  "bg-blue-400/70",
];

/**
 * The four classes of black hole - each card shows a real astronomical image,
 * a per-type colour accent, a glowing ring watermark sized to scale, and a
 * relative-scale bar so the size difference is immediately legible.
 */
export function TypesSection() {
  return (
    <section
      id="types"
      aria-label="Types of black holes"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      {/* Subtle radial background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full opacity-10 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="A Question of Scale"
          title="From a speck to a galaxy's anchor."
          intro="Black holes span an astonishing range of mass - the heaviest outweigh the lightest by a factor of billions."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {KINDS.map((kind, i) => (
            <motion.li
              key={kind.name}
              variants={staggerItem}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-all duration-500 hover:border-white/20 hover:shadow-[0_0_40px_-8px_rgba(255,255,255,0.08)]"
            >
              {/* ── Image panel ──────────────────────────────────────────── */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={kind.imgURL}
                  alt={kind.name}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    kind.hypothetical ? "opacity-60 grayscale" : ""
                  }`}
                />

                {/* Colour-coded gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(
                      160deg,
                      color-mix(in oklab, ${kind.hue} 20%, transparent) 0%,
                      rgba(3,3,8,0.25) 50%,
                      rgba(3,3,8,0.80) 100%
                    )`,
                  }}
                />

                {/* Glowing ring watermark - grows with scale */}
                {/* <div
                  aria-hidden="true"
                  className="absolute right-4 top-4 rounded-full transition-transform duration-500 group-hover:scale-110"
                  style={{
                    width: 32 + kind.scale * 10,
                    height: 32 + kind.scale * 10,
                    border: `1.5px solid color-mix(in oklab, ${kind.hue} 80%, transparent)`,
                    boxShadow: `0 0 16px 3px color-mix(in oklab, ${kind.hue} 45%, transparent)`,
                    opacity: kind.hypothetical ? 0.45 : 0.85,
                  }}
                /> */}

                {/* Badge */}
                {kind.badge && (
                  <span
                    className="absolute left-4 top-4 rounded-full px-2.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-widest"
                    style={{
                      background: `color-mix(in oklab, ${kind.hue} 20%, rgba(0,0,0,0.65))`,
                      border: `1px solid color-mix(in oklab, ${kind.hue} 50%, transparent)`,
                      color: `color-mix(in oklab, ${kind.hue} 90%, white)`,
                    }}
                  >
                    {kind.badge}
                  </span>
                )}
              </div>

              {/* ── Card body ────────────────────────────────────────────── */}
              <div className="flex flex-1 flex-col p-6">
                {/* Mass label */}
                <p
                  className="font-mono text-[0.6rem] uppercase tracking-[0.32em]"
                  style={{
                    color: `color-mix(in oklab, ${kind.hue} 80%, white)`,
                  }}
                >
                  {kind.mass}
                </p>

                {/* Name */}
                <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-mist">
                  {kind.name}
                </h3>

                {/* Description */}
                <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-mist-dim">
                  {kind.blurb}
                </p>

                {/* Relative scale bar */}
                <div className="mt-5 space-y-1.5">
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.25em] text-mist-faint">
                    Relative scale
                  </p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((seg) => (
                      <div
                        key={seg}
                        className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                          seg <= kind.scale ? BAR_COLORS[i] : "bg-white/[0.06]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom accent line on hover */}
              <div
                className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                style={{
                  background: `linear-gradient(90deg, ${kind.hue}, transparent)`,
                }}
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
