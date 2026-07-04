import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { MarsHero } from "@/components/mars/mars-hero";
import { WhatIsMarsSection } from "@/components/mars/sections/what-is";
import { MarsFactsSection } from "@/components/mars/sections/facts";
import { MarsLayersSection } from "@/components/mars/sections/anatomy";
import { MarsNumbersSection } from "@/components/mars/sections/numbers";
import { MarsRecordsSection } from "@/components/mars/sections/records";
import { MarsTimelineSection } from "@/components/mars/sections/timeline";
import { MarsMythsSection } from "@/components/mars/sections/myths";
import { MarsMysteriesSection } from "@/components/mars/sections/mysteries";

export const metadata: Metadata = {
  title: "Mars - The Planet That Could Become Our Second Home",
  description:
    "Cold, dusty, and covered in ancient scars — Mars is our greatest hope for becoming an interplanetary species. An immersive journey to the Red Planet.",
  openGraph: {
    title: "Mars - The Planet That Could Become Our Second Home",
    description:
      "Home to the tallest volcano, the largest canyon, and planet-wide dust storms. Mars is waiting to be reached.",
    type: "website",
  },
};

export default function MarsPage() {
  return (
    <>
      <Navbar />
      <main>
        <MarsHero />
        <WhatIsMarsSection />
        <MarsFactsSection />
        <MarsLayersSection />
        <MarsNumbersSection />
        <MarsRecordsSection />
        <MarsTimelineSection />
        <MarsMythsSection />
        <MarsMysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
