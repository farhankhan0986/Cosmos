"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { ProceduralBlackHole } from "./procedural-black-hole";
import React from "react";

type MediaState = "idle" | "ready" | "failed";

/**
 * Shared styling so a video *or* a photo dissolves into the void identically:
 *   - `mix-blend-screen` drops the clip's black surround into the page.
 *   - `mask-radial-feather` erases the rectangular edges to nothing.
 */
const MEDIA_CLASS =
  "absolute inset-0 h-full w-full scale-105 object-cover mix-blend-screen mask-radial-feather";

/** How many seconds before the end to start crossfading to the next video. */
const CROSSFADE_BEFORE_END = 1.5;

/**
 * Renders two video elements playing the same clip. When the active video
 * approaches its end, the inactive one is seeked to 0, started, and we
 * crossfade between them - eliminating the visible frame-gap of a native loop.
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
  /** Which video is currently "on top" (fully visible) */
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

    // After the CSS transition (~1.5s) hide the old one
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
        <source src="/videos/black-hole.webm" type="video/webm" />
        <source src="/videos/black-hole.mp4" type="video/mp4" />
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
        <source src="/videos/black-hole.webm" type="video/webm" />
        <source src="/videos/black-hole.mp4" type="video/mp4" />
      </video>
    </>
  );
}

/**
 * The centerpiece.
 *
 * By default a looping clip at `public/videos/black-hole.{webm,mp4}` fades in
 * as the hero's heart. You can swap it for a still photo instead  see the
 * VIDEO / PHOTO blocks below. Either way, while loading / on failure / under
 * reduced motion, the hand-built {@link ProceduralBlackHole} carries the scene
 * so the page is *never* an empty rectangle.
 */
export function BlackHoleStage({ className }: { className?: string }) {
  const [mediaState, setMediaState] = useState<MediaState>("idle");
  const reducedMotion = usePrefersReducedMotion();

  const showProcedural = reducedMotion || mediaState !== "ready";

  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)}>
      <ProceduralBlackHole
        className={cn(
          "transition-opacity duration-[1200ms] ease-out",
          showProcedural ? "opacity-100" : "opacity-0",
        )}
      />

      {!reducedMotion && (
        <>
          {/* ── VIDEO (default centerpiece) ─────────────────────────────
              A looping clip from /public/videos. To use a still photo
              instead: comment out this <SeamlessVideo> block and uncomment
              the <img> block below it. */}
          <SeamlessVideo
            onReady={() => setMediaState("ready")}
            onError={() => setMediaState("failed")}
            visible={mediaState === "ready"}
          />

          {/* ── PHOTO (alternative centerpiece) ─────────────────────────
              Drop an image at public/images/black-hole.jpg (a render on a
              pure-black background works best  see that folder's README),
              then comment out the <SeamlessVideo> block above and uncomment
              the <img> block below by removing the comment markers around it. */}
          
          {/* <img
            src="/images/black-hole.png"
            alt=""
            onLoad={() => setMediaState("ready")}
            onError={() => setMediaState("failed")}
            className={cn(
              MEDIA_CLASS,
              mediaState === "ready" ? "opacity-100" : "opacity-0",
            )}
          /> */}
          
        </>
      )}
    </div>
  );
}
