"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { staggerContainer, staggerItem } from "./reveal";

type Famous = {
  name: string;
  imgURL:string;
  role: string;
  hue: string;
  stats: { k: string; v: string }[];
  blurb: string;
};

const FAMOUS: Famous[] = [
  {
    name: "M87*",
    imgURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6v860kKXqsWpoeTgiIDmj0hktVS8K7IXsVbGrP32txA&s=10",
    role: "First ever photographed · 2019",
    hue: "var(--color-ember)",
    stats: [
      { k: "Distance", v: "55M ly" },
      { k: "Mass", v: "6.5B ☉" },
    ],
    blurb:
      "The Event Horizon Telescope’s historic portrait. The glowing ring is superheated gas; the dark centre is the hole’s shadow.",
  },
  {
    name: "Sagittarius A*",
    imgURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEA4tlIZ26d0ZXRstHtMD_M-mqiyIjIz1tZ3FgtvI60g&s=10",
    role: "Our galaxy’s core · imaged 2022",
    hue: "var(--color-gold)",
    stats: [
      { k: "Distance", v: "26,000 ly" },
      { k: "Mass", v: "4.3M ☉" },
    ],
    blurb:
      "The supermassive giant at the heart of the Milky Way  and the second black hole ever directly imaged.",
  },
  {
    name: "TON 618",
    imgURL:"https://www.nasa.gov/wp-content/uploads/2023/05/eso2208-eht-mwh-1.jpg",
    role: "Ultramassive quasar",
    hue: "var(--color-violet)",
    stats: [
      { k: "Mass", v: "≈66B ☉" },
      { k: "Horizon", v: "> Solar System" },
    ],
    blurb:
      "One of the most massive black holes ever measured. A single object heavier than entire dwarf galaxies.",
  },
];

function Portrait({ hue, imgURL, name }: { hue: string; imgURL: string; name: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[5/4] w-full overflow-hidden"
    >
      {/* Actual photograph */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgURL}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Dark vignette so text below reads cleanly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,3,8,0.15) 0%, rgba(3,3,8,0.55) 100%)",
        }}
      />

      {/* Glowing accretion ring overlay */}
      {/* <div
        className="absolute left-1/2 top-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          border: `1.5px solid color-mix(in oklab, ${hue} 75%, transparent)`,
          boxShadow: `0 0 40px 6px color-mix(in oklab, ${hue} 40%, transparent), inset 0 0 18px 2px color-mix(in oklab, ${hue} 30%, transparent)`,
        }}
      /> */}

      {/* Brighter underside bloom */}
      <div
        className="absolute left-1/2 top-[62%] h-12 w-[44%] -translate-x-1/2 rounded-full blur-lg"
        style={{
          background: `radial-gradient(closest-side, color-mix(in oklab, ${hue} 50%, transparent), transparent)`,
        }}
      />
    </div>
  );
}

/**
 * "Famous black holes"  a gallery of the objects that made the headlines,
 * each rendered as a stylised CSS portrait (no photographs required).
 */
export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-label="Famous black holes"
      className="relative overflow-hidden border-y border-white/[0.05] bg-abyss px-6 py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Famous Black Holes"
          title="The ones we’ve actually seen."
          intro="For most of history black holes were pure theory. In the last few years
            we finally photographed them  and met the giants next door."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {FAMOUS.map((obj) => (
            <motion.li
              key={obj.name}
              variants={staggerItem}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.01] transition-colors duration-500 hover:border-white/[0.18]"
            >
              <Portrait hue={obj.hue} imgURL={obj.imgURL} name={obj.name} />

              <div className="p-6">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-gold/75">
                  {obj.role}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-mist">
                  {obj.name}
                </h3>

                <dl className="mt-4 flex gap-6 border-y border-white/[0.07] py-3">
                  {obj.stats.map((s) => (
                    <div key={s.k}>
                      <dt className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-mist-faint">
                        {s.k}
                      </dt>
                      <dd className="mt-1 text-sm text-mist">{s.v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-pretty text-sm leading-relaxed text-mist-dim">
                  {obj.blurb}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
