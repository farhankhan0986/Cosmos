"use client";

import { type ReactNode, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, clamp } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden rounded-full text-[0.95rem] font-medium leading-none tracking-tight transition-colors duration-300 will-change-transform focus-visible:outline-none",
  {
    variants: {
      variant: {
        primary: "bg-mist px-8 py-4 text-void hover:bg-white",
        secondary:
          "border border-white/15 bg-white/[0.02] px-8 py-4 text-mist/85 backdrop-blur-sm hover:border-white/30 hover:text-mist",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  icon?: ReactNode;
  href?: string;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: "button" | "submit";
  "aria-label"?: string;
};

const MAX_OFFSET = 16;

/**
 * A button (or link) that leans toward the cursor  the classic "magnetic"
 * Awwwards interaction  with the label drifting slightly further for a sense
 * of depth. Springs keep it weighty; reduced-motion disables the pull entirely.
 */
export function MagneticButton({
  children,
  icon,
  href,
  className,
  variant,
  strength = 0.4,
  onClick,
  type = "button",
  ...aria
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 160, damping: 15, mass: 0.1 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  // Label drifts ~40% further than the shell.
  const labelX = useTransform(x, (v) => v * 0.4);
  const labelY = useTransform(y, (v) => v * 0.4);

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    mx.set(clamp(relX * strength, -MAX_OFFSET, MAX_OFFSET));
    my.set(clamp(relY * strength, -MAX_OFFSET, MAX_OFFSET));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const shared = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    onClick,
    style: { x, y },
    whileTap: reduce ? undefined : { scale: 0.97 },
    className: cn(buttonVariants({ variant }), className),
    ...aria,
  };

  const inner = (
    <motion.span
      style={{ x: labelX, y: labelY }}
      className="relative z-10 inline-flex items-center gap-2.5"
    >
      {children}
      {icon}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        {...shared}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      {...shared}
    >
      {inner}
    </motion.button>
  );
}
