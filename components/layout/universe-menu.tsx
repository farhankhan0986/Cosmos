"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Cloud, CircleDot, Globe, Orbit, Sun, Wind } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type World = {
  label: string;
  href: string;
  tag: string;
  icon: typeof Globe;
};

/**
 * The destinations behind the navbar's "Universe" trigger. Grouped so the menu
 * reads as a little map of the cosmos; "Other Solar System" holds our star and
 * its planets, with room to grow.
 */
const GROUPS: { group: string; worlds: World[] }[] = [
  {
    group: "Other Solar System",
    worlds: [
      { label: "Sun", href: "/sun", tag: "Our Star · Sol", icon: Sun },
      { label: "Venus", href: "/venus", tag: "The Hottest Planet", icon: Cloud },
      { label: "Earth", href: "/earth", tag: "The Pale Blue Dot", icon: Globe },
      { label: "Mars", href: "/mars", tag: "The Red Planet", icon: Globe },
      { label: "Jupiter", href: "/jupiter", tag: "The Giant Planet", icon: CircleDot },
      { label: "Neptune", href: "/neptune", tag: "The Ice Giant", icon: Wind },
    ],
  },
  {
    group: "Galactic Core",
    worlds: [
      { label: "Black Hole", href: "/", tag: "Sagittarius A*", icon: Orbit },
    ],
  },
];

/** Desktop hover/click dropdown listing the worlds you can travel to. */
export function UniverseMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Escape + outside-click dismissal.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  // Small grace period so a diagonal cursor move into the panel doesn't close it.
  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          "group flex items-center gap-1.5 text-sm transition-colors duration-300",
          open ? "text-mist" : "text-mist/65 hover:text-mist",
        )}
      >
        Universe
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-mist-dim transition-transform duration-300",
            open && "rotate-180",
          )}
          strokeWidth={1.75}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/[0.08] bg-void/85 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            {GROUPS.map((section, gi) => (
              <div key={section.group} className={gi > 0 ? "mt-1" : undefined}>
                <p className="px-3 pb-1.5 pt-2 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-mist-faint">
                  {section.group}
                </p>
                {section.worlds.map((w) => {
                  const active = pathname === w.href;
                  const Icon = w.icon;
                  return (
                    <Link
                      key={w.href}
                      href={w.href}
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group/item flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200",
                        active ? "bg-white/[0.06]" : "hover:bg-white/[0.04]",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-200",
                          active
                            ? "border-sky/50 text-sky"
                            : "border-white/10 text-mist-dim group-hover/item:border-white/25 group-hover/item:text-mist",
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <span className="flex flex-col">
                        <span
                          className={cn(
                            "text-sm transition-colors duration-200",
                            active
                              ? "text-mist"
                              : "text-mist/85 group-hover/item:text-mist",
                          )}
                        >
                          {w.label}
                        </span>
                        <span className="text-xs text-mist-dim">{w.tag}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The same destinations, laid out for the full-screen mobile menu. */
export function UniverseMenuMobile({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="border-b border-white/5 py-4">
      <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-mist-faint">
        Universe
      </p>
      <div className="flex flex-col gap-1">
        {GROUPS.flatMap((s) => s.worlds).map((w) => {
          const active = pathname === w.href;
          const Icon = w.icon;
          return (
            <Link
              key={w.href}
              href={w.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-3 rounded-xl px-1 py-2"
            >
              <span
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-full border",
                  active ? "border-sky/50 text-sky" : "border-white/10 text-mist-dim",
                )}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
              </span>
              <span className="flex flex-col">
                <span
                  className={cn(
                    "font-display text-xl font-medium tracking-tight",
                    active ? "text-mist" : "text-mist/80",
                  )}
                >
                  {w.label}
                </span>
                <span className="text-xs text-mist-dim">{w.tag}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
