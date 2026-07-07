import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { NeptuneHero } from "@/components/neptune/neptune-hero";
import { WhatIsNeptuneSection } from "@/components/neptune/sections/what-is";
import { NeptuneFactsSection } from "@/components/neptune/sections/facts";
import { NeptuneLayersSection } from "@/components/neptune/sections/anatomy";
import { NeptuneNumbersSection } from "@/components/neptune/sections/numbers";
import { NeptuneRecordsSection } from "@/components/neptune/sections/records";
import { NeptuneTimelineSection } from "@/components/neptune/sections/timeline";
import { NeptuneMythsSection } from "@/components/neptune/sections/myths";
import { NeptuneMysteriesSection } from "@/components/neptune/sections/mysteries";

export const metadata: Metadata = {
  title: "Neptune - The Farthest World, The Fiercest Winds",
  description:
    "A deep-blue ice giant nearly 30 times farther from the Sun than Earth, swept by the fastest winds in the Solar System. An immersive journey to the edge of the planets.",
  openGraph: {
    title: "Neptune - The Farthest World, The Fiercest Winds",
    description:
      "Where a single year lasts 165 of ours, and the winds blow faster than anywhere else in the Solar System.",
    type: "website",
  },
};

export default function NeptunePage() {
  return (
    <>
      <Navbar />
      <main>
        <NeptuneHero />
        <WhatIsNeptuneSection />
        <NeptuneFactsSection />
        <NeptuneLayersSection />
        <NeptuneNumbersSection />
        <NeptuneRecordsSection />
        <NeptuneTimelineSection />
        <NeptuneMythsSection />
        <NeptuneMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
