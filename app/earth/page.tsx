import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { EarthHero } from "@/components/earth/earth-hero";
import { WhatIsEarthSection } from "@/components/earth/sections/what-is";
import { EarthFactsSection } from "@/components/earth/sections/facts";
import { EarthLayersSection } from "@/components/earth/sections/anatomy";
import { EarthNumbersSection } from "@/components/earth/sections/numbers";
import { EarthRecordsSection } from "@/components/earth/sections/records";
import { EarthTimelineSection } from "@/components/earth/sections/timeline";
import { EarthMythsSection } from "@/components/earth/sections/myths";
import { EarthMysteriesSection } from "@/components/earth/sections/mysteries";

export const metadata: Metadata = {
  title: "Earth - The Only World That Breathes",
  description:
    "The only planet known to support life - a fragile blue marble of water, air, and stone adrift in the dark. An immersive journey to our home planet.",
  openGraph: {
    title: "Earth - The Only World That Breathes",
    description:
      "For over 4.5 billion years, Earth has been the only world we know that harbors life.",
    type: "website",
  },
};

export default function EarthPage() {
  return (
    <>
      <Navbar />
      <main>
        <EarthHero />
        <WhatIsEarthSection />
        <EarthFactsSection />
        <EarthLayersSection />
        <EarthNumbersSection />
        <EarthRecordsSection />
        <EarthTimelineSection />
        <EarthMythsSection />
        <EarthMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
