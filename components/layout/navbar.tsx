"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { UniverseMenu, UniverseMenuMobile } from "./universe-menu";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#explore" },
  { label: "Physics", href: "#physics" },
  { label: "Gallery", href: "#gallery" },
  { label: "Timeline", href: "#timeline" },
  { label: "About", href: "#about" },
] as const;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Wordmark() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.22em] text-mist"
      aria-label="COSMOS  home"
    >
      <span className="relative grid h-4 w-4 place-items-center rounded-full border border-mist/70 transition-colors duration-300 group-hover:border-gold">
        <span className="h-1 w-1 rounded-full bg-mist transition-colors duration-300 group-hover:bg-gold" />
      </span>
      COSMOS
    </Link>
  );
}

function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href");
  if (!href?.startsWith("#")) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Lock scroll + wire Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500",
        scrolled
          ? "border-b border-white/[0.06] bg-void/55 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-6 lg:h-20 lg:px-10"
      >
        <Wordmark />

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          <div className="flex gap-6">
          {LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNavClick}
                aria-current={i === 0 ? "page" : undefined}
                className="group relative text-sm text-mist/65 transition-colors duration-300 hover:text-mist aria-[current=page]:text-mist"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold/80 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </li>
            
          ))}
          </div>
          <div className="relative left-90">
           <UniverseMenu />
          </div>
        </ul>

        <div className="flex items-center gap-3">
          {/* <div className="hidden lg:block">
            <MagneticButton
              href="#explore"
              variant="secondary"
              strength={0.3}
              className="px-5 py-2.5 text-[0.8rem]"
              icon={<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />}
            >
              Explore Universe
            </MagneticButton>
          </div> */}

          {/* Mobile toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-mist transition-colors hover:border-white/25 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 top-0 z-40 flex flex-col bg-void/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
              className="mt-28 px-8"
            >
              <UniverseMenuMobile onNavigate={() => setOpen(false)} />
            </motion.div>

            <ul className="mt-6 flex flex-col gap-2 px-8">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6, ease: EASE }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => { handleNavClick(e); setOpen(false); }}
                    className="block border-b border-white/5 py-4 font-display text-3xl font-medium tracking-tight text-mist/80 transition-colors hover:text-mist"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto p-8">
              <MagneticButton
                href="#explore"
                variant="primary"
                className="w-full justify-center"
                onClick={() => setOpen(false)}
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />}
              >
                Explore Universe
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
