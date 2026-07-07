import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { VenusHero } from "@/components/venus/venus-hero";
import { WhatIsVenusSection } from "@/components/venus/sections/what-is";
import { VenusFactsSection } from "@/components/venus/sections/facts";
import { VenusLayersSection } from "@/components/venus/sections/anatomy";
import { VenusNumbersSection } from "@/components/venus/sections/numbers";
import { VenusRecordsSection } from "@/components/venus/sections/records";
import { VenusTimelineSection } from "@/components/venus/sections/timeline";
import { VenusMythsSection } from "@/components/venus/sections/myths";
import { VenusMysteriesSection } from "@/components/venus/sections/mysteries";

export const metadata: Metadata = {
  title: "Venus - Earth's Twin, Wrapped in Hell",
  description:
    "Nearly the same size as Earth, Venus is buried under thick, toxic clouds and crushed by an atmosphere 90 times heavier than ours. An immersive journey to the hottest planet.",
  openGraph: {
    title: "Venus - Earth's Twin, Wrapped in Hell",
    description:
      "Hot enough to melt lead, day or night — and choked by clouds of sulfuric acid.",
    type: "website",
  },
};

export default function VenusPage() {
  return (
    <>
      <Navbar />
      <main>
        <VenusHero />
        <WhatIsVenusSection />
        <VenusFactsSection />
        <VenusLayersSection />
        <VenusNumbersSection />
        <VenusRecordsSection />
        <VenusTimelineSection />
        <VenusMythsSection />
        <VenusMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
