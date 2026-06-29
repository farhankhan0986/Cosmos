import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/hero/hero";
import { WhatIsSection } from "@/components/sections/what-is";
import { AnatomySection } from "@/components/sections/anatomy";
import { FactsSection } from "@/components/sections/facts";
import { TypesSection } from "@/components/sections/types";
import { NumbersSection } from "@/components/sections/numbers";
import { GallerySection } from "@/components/sections/gallery";
import { TimelineSection } from "@/components/sections/timeline";
import { MythsSection } from "@/components/sections/myths";
import { MysteriesSection } from "@/components/sections/mysteries";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIsSection />
        <AnatomySection />
        <FactsSection />
        <TypesSection />
        <NumbersSection />
        <GallerySection />
        <TimelineSection />
        <MythsSection />
        <MysteriesSection />
      </main>
      <SiteFooter />
    </>
  );
}
