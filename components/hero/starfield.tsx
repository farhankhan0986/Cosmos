"use client";

import { type RefObject, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { clamp, lerp } from "@/lib/utils";

type Star = {
  x: number;
  y: number;
  z: number; // depth 0..1  drives parallax + size + brightness
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
  sprite: number; // index into the sprite atlas
  extra: boolean; // only visible as scroll-density rises
};

type Props = {
  /**
   * Optional ref holding a 0..1 value. As it rises (driven by scroll) extra
   * stars fade in and the field brightens  the "stars become denser" beat.
   */
  densityRef?: RefObject<number>;
  className?: string;
};

const TINTS = [
  "255, 255, 255", // white
  "200, 214, 255", // faint blue
  "221, 187, 120", // faint gold
];

/** Build a soft, pre-rendered glow sprite so per-star drawing stays cheap. */
function makeSprite(rgb: string) {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, `rgba(${rgb}, 1)`);
  g.addColorStop(0.2, `rgba(${rgb}, 0.85)`);
  g.addColorStop(0.5, `rgba(${rgb}, 0.18)`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export function Starfield({ densityRef, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const sprites = TINTS.map(makeSprite);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];

    // Pointer parallax  smoothed toward the target each frame.
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const buildStars = () => {
      // Density scales with viewport area, capped for mid-range laptops.
      const area = width * height;
      const count = clamp(Math.round(area / 5400), 90, 360);
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        const extra = Math.random() > 0.62; // ~38% revealed by scroll density
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: lerp(0.4, 1.7, z * z),
          baseAlpha: lerp(0.18, 0.9, z),
          twinkleSpeed: lerp(0.4, 1.6, Math.random()),
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.02,
          vy: (Math.random() - 0.5) * 0.02 + 0.008, // faint downward drift
          sprite: Math.random() > 0.78 ? (Math.random() > 0.5 ? 1 : 2) : 0,
          extra,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const draw = (time: number) => {
      const density = densityRef ? clamp(densityRef.current ?? 0, 0, 1) : 0;

      // Ease pointer toward target for that liquid, weightless feel.
      pointer.x = lerp(pointer.x, pointer.tx, 0.05);
      pointer.y = lerp(pointer.y, pointer.ty, 0.05);

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const t = time * 0.001;
      for (const s of stars) {
        // Drift (wraps around the edges).
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 4) s.x = width + 4;
        else if (s.x > width + 4) s.x = 4;
        if (s.y < 4) s.y = height + 4;
        else if (s.y > height + 4) s.y = 4;

        const twinkle = 0.7 + 0.3 * Math.sin(t * s.twinkleSpeed + s.twinklePhase);
        let alpha = s.baseAlpha * twinkle;
        if (s.extra) alpha *= density; // hidden until scroll deepens the field
        else alpha *= 0.55 + 0.45 * density; // base layer also lifts a touch
        if (alpha < 0.01) continue;

        // Parallax: nearer stars (higher z) shift more.
        const px = s.x + pointer.x * (18 * s.z + 4);
        const py = s.y + pointer.y * (18 * s.z + 4);

        const size = s.r * 6 * (1 + density * 0.15);
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.drawImage(sprites[s.sprite], px - size / 2, py - size / 2, size, size);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    resize();

    if (reducedMotion) {
      draw(0); // one calm, static frame
      return;
    }

    let raf = 0;
    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / width) * 2 - 1;
      pointer.ty = (e.clientY / height) * 2 - 1;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, [densityRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
