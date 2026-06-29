import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/sections/reveal";

/**
 * The Sun page's section header - the same rhythm as the black hole's
 * {@link SectionHeading}, but with a solar (golden-orange) accent on the
 * eyebrow dot + index, to stay in the star's palette.
 */
export function SunSectionHeading({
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
          {index && <span className="text-solar/90">{index}</span>}
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-solar"
            style={{
              boxShadow:
                "0 0 10px 2px color-mix(in oklab, var(--color-solar) 60%, transparent)",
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

/** A faint, off-center radial glow used to lift a Sun section off the void. */
export function SunSectionGlow({
  className,
  color = "var(--color-solar)",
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
