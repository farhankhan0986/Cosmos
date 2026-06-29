"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * A restrained scroll cue: a label, a hairline track with a glowing mote that
 * drips downward, fading away the instant the visitor starts to descend.
 */
export function ScrollIndicator() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 180], [1, 0]);
  const y = useTransform(scrollY, [0, 180], [0, 16]);

  return (
    <motion.div
      style={{ opacity, y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-4"
    >
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.32em] text-mist-dim">
        Scroll to Explore
      </span>

      <div className="relative h-12 w-px overflow-hidden bg-gradient-to-b from-white/30 to-transparent">
        <motion.span
          className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-gold"
          animate={{ y: [-8, 48], opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 0.4,
          }}
        />
      </div>
    </motion.div>
  );
}
