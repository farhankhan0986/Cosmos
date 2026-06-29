"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ProceduralSun } from "./procedural-sun";

type MediaState = "idle" | "ready" | "failed";

/**
 * Shared styling so the video dissolves into the void identically to the
 * Earth hero - same size and same effects:
 *   - `object-cover scale-90` fills the frame exactly like Earth's clip.
 *   - `mix-blend-screen` drops the clip's black surround into the page.
 *   - `mask-radial-feather` erases the rectangular edges to nothing.
 */
const MEDIA_CLASS =
  "absolute inset-0 h-full w-full scale-100 object-cover mix-blend-screen mask-radial-feather";

/**
 * Crossfades two copies of the sun video so the loop restart is invisible.
 * One copy ("A") plays while the other ("B") sits reset at t=0; ~1.5 s before
 * A ends we fade B in and A out, then restart A silently in the background.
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
  const CROSSFADE_BEFORE_END = 1.5; // seconds

  const swap = useCallback(() => {
    if (fadingRef.current) return;
    fadingRef.current = true;
    const next = activeRef.current === "a" ? refB : refA;
    const setNext = activeRef.current === "a" ? setOpacityB : setOpacityA;
    const setPrev = activeRef.current === "a" ? setOpacityA : setOpacityB;
    if (!next.current) return;
    next.current.currentTime = 0;
    next.current.play().catch(() => {});
    setNext(1);
    setTimeout(() => {
      setPrev(0);
      activeRef.current = activeRef.current === "a" ? "b" : "a";
      fadingRef.current = false;
    }, 1500);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      const vid =
        activeRef.current === "a" ? refA.current : refB.current;
      if (
        vid?.duration &&
        vid.duration - vid.currentTime <= CROSSFADE_BEFORE_END
      )
        swap();
    }, 250);
    return () => clearInterval(id);
  }, [swap]);

  const shared = {
    muted: true,
    playsInline: true,
    preload: "auto" as const,
  };

  return (
    <>
      <video
        ref={refA}
        {...shared}
        autoPlay
        onCanPlay={onReady}
        onError={onError}
        style={{
          opacity: visible ? opacityA : 0,
          transition: "opacity 1500ms ease-out",
        }}
        className={MEDIA_CLASS}
      >
        <source src="/videos/sun.mp4" type="video/mp4" />
      </video>
      <video
        ref={refB}
        {...shared}
        style={{
          opacity: visible ? opacityB : 0,
          transition: "opacity 1500ms ease-out",
        }}
        className={MEDIA_CLASS}
      >
        <source src="/videos/sun.mp4" type="video/mp4" />
      </video>
    </>
  );
}

/**
 * The Sun centerpiece.
 *
 * The looping video at `public/videos/sun.mp4` fades in as the hero's heart.
 * While it loads / on failure / for the very first paint, the hand-built
 * {@link ProceduralSun} carries the scene so the page is *never* an empty
 * rectangle.  SeamlessVideo crossfades two copies so the loop restart is
 * invisible.
 */
export function SunStage({ className }: { className?: string }) {
  const [mediaState, setMediaState] = useState<MediaState>("idle");
  const showProcedural = mediaState !== "ready";

  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)}>
      {/* Procedural fallback - visible until the first video frame is ready */}
      <ProceduralSun
        className={cn(
          "transition-opacity duration-[1200ms] ease-out",
          showProcedural ? "opacity-100" : "opacity-0",
        )}
      />

      {/* ── VIDEO centerpiece ────────────────────────────────────────────── */}
      <SeamlessVideo
        onReady={() => setMediaState("ready")}
        onError={() => setMediaState("failed")}
        visible={mediaState === "ready"}
      />
    </div>
  );
}
