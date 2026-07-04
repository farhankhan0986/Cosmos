import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/sections/reveal";

/**
 * The Mars page's section header — same rhythm as EarthSectionHeading but
 * accented in the planet's rust-orange palette instead of sky-blue.
 */
export function MarsSectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "flex flex-col items-center text-center", className)}>
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.34em] text-mist-dim">
          {index && <span style={{ color: "var(--color-mars-bright)" }}>{index}</span>}
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{
              background: "var(--color-mars-bright)",
              boxShadow:
                "0 0 10px 2px color-mix(in oklab, var(--color-mars-bright) 60%, transparent)",
            }}
          />
          {eyebrow}
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,5vw,3.4rem)] font-light leading-[1.06] tracking-tight text-balance text-mist">
          {title}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-6 max-w-2xl text-pretty text-base leading-relaxed text-mist-dim sm:text-[1.075rem]",
              centered && "mx-auto",
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** A faint off-centre radial glow to lift a Mars section off the void. */
export function MarsSectionGlow({
  className,
  color = "var(--color-mars)",
  at = "50% 0%",
}: {
  className?: string;
  color?: string;
  at?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-0", className)}
      style={{
        background: `radial-gradient(60% 50% at ${at}, color-mix(in oklab, ${color} 18%, transparent) 0%, transparent 70%)`,
      }}
    />
  );
}
