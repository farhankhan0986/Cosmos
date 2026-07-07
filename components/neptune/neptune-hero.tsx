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
import { NeptuneStage } from "./neptune-stage";
import { NeptuneHeroContent } from "./neptune-hero-content";
import { NeptuneAtmosphere } from "./neptune-atmosphere";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { clamp } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function NeptuneHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const neptuneParallaxRef = useRef<HTMLDivElement>(null);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  // Read by the canvas each frame to thicken the starfield as we descend.
  const densityRef = useRef(0);

  const reduced = usePrefersReducedMotion();

  // Scroll choreography across the first viewport of travel.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const neptuneScale = useTransform(scrollYProgress, [0, 1], [1, 1.55]);
  const neptuneY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const neptuneOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.45]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -130]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    densityRef.current = clamp(v * 1.4, 0, 1);
  });

  // GSAP mouse parallax — the planet drifts a touch more than the headline,
  // which reads as depth. Springy `quickTo` keeps it from fighting the
  // scroll-bound Framer transforms above.
  useEffect(() => {
    if (reduced) return;
    const neptune = neptuneParallaxRef.current;
    const ct = contentParallaxRef.current;
    if (!neptune || !ct) return;

    const opts = { duration: 0.9, ease: "power3" } as const;
    const xNeptune = gsap.quickTo(neptune, "x", opts);
    const yNeptune = gsap.quickTo(neptune, "y", opts);
    const xCt = gsap.quickTo(ct, "x", opts);
    const yCt = gsap.quickTo(ct, "y", opts);

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      xNeptune(nx * 14);
      yNeptune(ny * 14);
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
        aria-label="Neptune hero"
        className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      >
        {/* Layer 0  deep-space gradient bed, tinted with a cold indigo depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 42%, color-mix(in oklab, var(--color-neptune-deep) 32%, var(--color-void)) 0%, var(--color-void) 62%), linear-gradient(180deg, #03050d 0%, #050505 100%)",
          }}
        />

        {/* Layer 0  animated stars + dust */}
        <Starfield densityRef={densityRef} className="absolute inset-0 z-0" />

        {/* Layer 1  the planet */}
        <motion.div
          style={
            reduced
              ? undefined
              : { scale: neptuneScale, y: neptuneY, opacity: neptuneOpacity }
          }
          className="absolute inset-0 z-10 will-change-transform"
        >
          <div ref={neptuneParallaxRef} className="absolute inset-0 will-change-transform">
            <motion.div
              initial={reduced ? false : { scale: 1.12, opacity: 0 }}
              animate={reduced ? false : { scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: EASE }}
              className="absolute inset-0"
            >
              <NeptuneStage />
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 2  headline + actions */}
        <motion.div
          style={reduced ? undefined : { opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 z-20 grid place-items-center will-change-transform"
        >
          <div ref={contentParallaxRef} className="will-change-transform">
            <NeptuneHeroContent />
          </div>
        </motion.div>

        {/* Layer 3  azure glow, vignette, film grain */}
        <NeptuneAtmosphere />

        <ScrollIndicator />
      </section>
    </MotionConfig>
  );
}
