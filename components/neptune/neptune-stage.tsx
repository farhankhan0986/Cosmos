"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { ProceduralNeptune } from "./procedural-neptune";

type MediaState = "idle" | "ready" | "failed";

/**
 * Shared styling so the video dissolves into the void identically to
 * EarthStage / MarsStage:
 *   - `mix-blend-screen` drops the clip's black surround into the page.
 *   - `mask-radial-feather` erases the rectangular edges to nothing.
 */
const MEDIA_CLASS =
  "absolute inset-0 h-full w-full scale-90 object-cover mix-blend-screen mask-radial-feather";

/** How many seconds before the end to start crossfading to the next loop. */
const CROSSFADE_BEFORE_END = 1.5;

/**
 * Two video elements playing the same clip. When the active video approaches
 * its end, the inactive one is seeked to 0, started, and we crossfade between
 * them — eliminating the visible frame-gap of a native loop.
 */
function SeamlessVideo({
  onReady,
  onError,
  visible,
}: {
  onReady: () => void;
  onError: () => void;
  visible: boolean;
}) {
  const refA = useRef<HTMLVideoElement>(null);
  const refB = useRef<HTMLVideoElement>(null);
  const activeRef = useRef<"a" | "b">("a");
  const [opacityA, setOpacityA] = useState(1);
  const [opacityB, setOpacityB] = useState(0);
  const fadingRef = useRef(false);

  const swap = useCallback(() => {
    if (fadingRef.current) return;
    fadingRef.current = true;

    const next = activeRef.current === "a" ? refB : refA;
    const setNextOpacity = activeRef.current === "a" ? setOpacityB : setOpacityA;
    const setPrevOpacity = activeRef.current === "a" ? setOpacityA : setOpacityB;

    if (!next.current) return;
    next.current.currentTime = 0;
    next.current.play().catch(() => {});

    setNextOpacity(1);

    setTimeout(() => {
      setPrevOpacity(0);
      activeRef.current = activeRef.current === "a" ? "b" : "a";
      fadingRef.current = false;
    }, 1500);
  }, []);

  useEffect(() => {
    const checkTime = () => {
      const vid = activeRef.current === "a" ? refA.current : refB.current;
      if (!vid || !vid.duration) return;
      if (vid.duration - vid.currentTime <= CROSSFADE_BEFORE_END) {
        swap();
      }
    };

    const interval = setInterval(checkTime, 250);
    return () => clearInterval(interval);
  }, [swap]);

  const sharedProps = {
    muted: true,
    playsInline: true,
    preload: "auto" as const,
  };

  return (
    <>
      <video
        ref={refA}
        {...sharedProps}
        autoPlay
        onCanPlay={onReady}
        onError={onError}
        style={{
          opacity: visible ? opacityA : 0,
          transition: "opacity 1500ms ease-out",
        }}
        className={MEDIA_CLASS}
      >
        <source src="/videos/neptune.mp4" type="video/mp4" />
      </video>

      <video
        ref={refB}
        {...sharedProps}
        style={{
          opacity: visible ? opacityB : 0,
          transition: "opacity 1500ms ease-out",
        }}
        className={MEDIA_CLASS}
      >
        <source src="/videos/neptune.mp4" type="video/mp4" />
      </video>
    </>
  );
}

/**
 * The Neptune centerpiece.
 *
 * The looping clip at `public/videos/neptune.mp4` fades in as the hero's
 * heart, using the same SeamlessVideo crossfade pattern as EarthStage.
 * While loading / on failure / under reduced motion, the hand-built
 * {@link ProceduralNeptune} carries the scene so the page is never an
 * empty rectangle.
 */
export function NeptuneStage({ className }: { className?: string }) {
  const [mediaState, setMediaState] = useState<MediaState>("idle");
  const reducedMotion = usePrefersReducedMotion();

  const showProcedural = reducedMotion || mediaState !== "ready";

  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)}>
      <ProceduralNeptune
        className={cn(
          "transition-opacity duration-[1200ms] ease-out",
          showProcedural ? "opacity-100" : "opacity-0",
        )}
      />

      {!reducedMotion && (
        <SeamlessVideo
          onReady={() => setMediaState("ready")}
          onError={() => setMediaState("failed")}
          visible={mediaState === "ready"}
        />
      )}
    </div>
  );
}
