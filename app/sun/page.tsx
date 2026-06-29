import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SunHero } from "@/components/sun/sun-hero";
import { WhatIsSunSection } from "@/components/sun/sections/what-is";
import { SunFactsSection } from "@/components/sun/sections/facts";
import { SunLayersSection } from "@/components/sun/sections/anatomy";
import { SunNumbersSection } from "@/components/sun/sections/numbers";
import { SunRecordsSection } from "@/components/sun/sections/records";
import { SunTimelineSection } from "@/components/sun/sections/timeline";
import { SunMythsSection } from "@/components/sun/sections/myths";
import { SunMysteriesSection } from "@/components/sun/sections/mysteries";

export const metadata: Metadata = {
  title: "The Sun - The Star That Makes Life Possible",
  description:
    "A 4.6-billion-year-old star at the center of our Solar System that powers every living thing on Earth. An immersive journey from its fusion core to its flaming corona.",
  openGraph: {
    title: "The Sun - The Star That Makes Life Possible",
    description:
      "Every ray of sunlight, every ocean current, every breath of life depends on it.",
    type: "website",
  },
};

export default function SunPage() {
  return (
    <>
      <Navbar />
      <main>
        <SunHero />
        <WhatIsSunSection />
        <SunFactsSection />
        <SunLayersSection />
        <SunNumbersSection />
        <SunRecordsSection />
        <SunTimelineSection />
        <SunMythsSection />
        <SunMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
