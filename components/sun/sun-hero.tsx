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
import { Starfield } from "@/components/hero/starfield";
import { ScrollIndicator } from "@/components/hero/scroll-indicator";
import { SunStage } from "./sun-stage";
import { SunHeroContent } from "./sun-hero-content";
import { SunAtmosphere } from "./sun-atmosphere";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { clamp } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SunHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sunParallaxRef = useRef<HTMLDivElement>(null);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  // Read by the canvas each frame to thicken the starfield as we descend.
  const densityRef = useRef(0);

  const reduced = usePrefersReducedMotion();

  // Scroll choreography across the first viewport of travel.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sunScale = useTransform(scrollYProgress, [0, 1], [1, 1.55]);
  const sunY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const sunOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.45]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -130]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    densityRef.current = clamp(v * 1.4, 0, 1);
  });

  // GSAP mouse parallax  the star drifts a touch more than the headline,
  // which reads as depth. Springy `quickTo` keeps it from fighting the
  // scroll-bound Framer transforms above.
  useEffect(() => {
    if (reduced) return;
    const sun = sunParallaxRef.current;
    const ct = contentParallaxRef.current;
    if (!sun || !ct) return;

    const opts = { duration: 0.9, ease: "power3" } as const;
    const xSun = gsap.quickTo(sun, "x", opts);
    const ySun = gsap.quickTo(sun, "y", opts);
    const xCt = gsap.quickTo(ct, "x", opts);
    const yCt = gsap.quickTo(ct, "y", opts);

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      xSun(nx * 14);
      ySun(ny * 14);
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
        aria-label="Sun  hero"
        className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      >
        {/* Layer 0  deep-space gradient bed, faintly warmed by the star */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 42%, color-mix(in oklab, var(--color-solar-deep) 22%, var(--color-void)) 0%, var(--color-void) 62%), linear-gradient(180deg, #0a0603 0%, #050505 100%)",
          }}
        />

        {/* Layer 0  animated stars + dust */}
        <Starfield densityRef={densityRef} className="absolute inset-0 z-0" />

        {/* Layer 1  the star */}
        <motion.div
          style={
            reduced
              ? undefined
              : { scale: sunScale, y: sunY, opacity: sunOpacity }
          }
          className="absolute inset-0 z-10 will-change-transform"
        >
          <div ref={sunParallaxRef} className="absolute inset-0 will-change-transform">
            <motion.div
              initial={reduced ? false : { scale: 1.12, opacity: 0 }}
              animate={reduced ? false : { scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: EASE }}
              className="absolute inset-0"
            >
              <SunStage />
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 2  headline + actions */}
        <motion.div
          style={reduced ? undefined : { opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 z-20 grid place-items-center will-change-transform"
        >
          <div ref={contentParallaxRef} className="will-change-transform">
            <SunHeroContent />
          </div>
        </motion.div>

        {/* Layer 3  grain + vignette */}
        <SunAtmosphere />

        <ScrollIndicator />
      </section>
    </MotionConfig>
  );
}
