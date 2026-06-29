"use client";

import { useEffect, useRef } from "react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { Starfield } from "./starfield";
import { Atmosphere } from "./atmosphere";
import { BlackHoleStage } from "./black-hole-stage";
import { HeroContent } from "./hero-content";
import { ScrollIndicator } from "./scroll-indicator";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { clamp } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bhParallaxRef = useRef<HTMLDivElement>(null);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  // Read by the canvas each frame to thicken the starfield as we descend.
  const densityRef = useRef(0);

  const reduced = usePrefersReducedMotion();

  // Scroll choreography across the first viewport of travel.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bhScale = useTransform(scrollYProgress, [0, 1], [1, 1.65]);
  const bhY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const bhOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.45]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -130]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    densityRef.current = clamp(v * 1.4, 0, 1);
  });

  // GSAP mouse parallax  buttery `quickTo` on dedicated layers so it never
  // fights Framer's scroll-bound transforms. Background drifts less than the
  // foreground, which reads as depth.
  useEffect(() => {
    if (reduced) return;
    const bh = bhParallaxRef.current;
    const ct = contentParallaxRef.current;
    if (!bh || !ct) return;

    const opts = { duration: 0.9, ease: "power3" } as const;
    const xBh = gsap.quickTo(bh, "x", opts);
    const yBh = gsap.quickTo(bh, "y", opts);
    const xCt = gsap.quickTo(ct, "x", opts);
    const yCt = gsap.quickTo(ct, "y", opts);

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      xBh(nx * 14);
      yBh(ny * 14);
      xCt(nx * 6);
      yCt(ny * 6);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="home"
        aria-label="Event Horizon  hero"
        className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      >
        {/* Layer 0  deep-space gradient bed */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 38%, var(--color-void-soft) 0%, var(--color-void) 58%), linear-gradient(180deg, #04040a 0%, #050505 100%)",
          }}
        />

        {/* Layer 0  animated stars + dust */}
        <Starfield densityRef={densityRef} className="absolute inset-0 z-0" />

        {/* Layer 1  the black hole */}
        <motion.div
          style={reduced ? undefined : { scale: bhScale, y: bhY, opacity: bhOpacity }}
          className="absolute inset-0 z-10 will-change-transform"
        >
          <div ref={bhParallaxRef} className="absolute inset-0 will-change-transform">
            <motion.div
              initial={reduced ? false : { scale: 1.12, opacity: 0 }}
              animate={reduced ? false : { scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: EASE }}
              className="absolute inset-0"
            >
              <BlackHoleStage />
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 2  headline + actions */}
        <motion.div
          style={reduced ? undefined : { opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 z-20 grid place-items-center will-change-transform"
        >
          <div ref={contentParallaxRef} className="will-change-transform">
            <HeroContent />
          </div>
        </motion.div>

        {/* Layer 3  grain, vignette, volumetric light */}
        <Atmosphere />

        <ScrollIndicator />
      </section>
    </MotionConfig>
  );
}
