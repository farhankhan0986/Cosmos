import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { JupiterHero } from "@/components/jupiter/jupiter-hero";
import { WhatIsJupiterSection } from "@/components/jupiter/sections/what-is";
import { JupiterFactsSection } from "@/components/jupiter/sections/facts";
import { JupiterLayersSection } from "@/components/jupiter/sections/anatomy";
import { JupiterNumbersSection } from "@/components/jupiter/sections/numbers";
import { JupiterRecordsSection } from "@/components/jupiter/sections/records";
import { JupiterTimelineSection } from "@/components/jupiter/sections/timeline";
import { JupiterMythsSection } from "@/components/jupiter/sections/myths";
import { JupiterMysteriesSection } from "@/components/jupiter/sections/mysteries";

export const metadata: Metadata = {
  title: "Jupiter - The Largest World, The Fiercest Storms",
  description:
    "A colossal ball of gas so massive that every other planet could fit inside it twice over. An immersive journey to the king of the Solar System.",
  openGraph: {
    title: "Jupiter - The Largest World, The Fiercest Storms",
    description:
      "Swept by storms bigger than Earth and shielded by the strongest magnetic field of any planet.",
    type: "website",
  },
};

export default function JupiterPage() {
  return (
    <>
      <Navbar />
      <main>
        <JupiterHero />
        <WhatIsJupiterSection />
        <JupiterFactsSection />
        <JupiterLayersSection />
        <JupiterNumbersSection />
        <JupiterRecordsSection />
        <JupiterTimelineSection />
        <JupiterMythsSection />
        <JupiterMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
