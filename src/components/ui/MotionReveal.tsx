"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type TargetAndTransition,
} from "motion/react";

export type RevealPreset =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-settle";

interface MotionRevealProps {
  children: ReactNode;
  preset?: RevealPreset;
  delay?: number;
  duration?: number;
  distance?: number;
  active?: boolean;
  observeViewport?: boolean;
  once?: boolean;
  amount?: number | "some" | "all";
  className?: string;
}

const EASE_BOTANICAL = [0.22, 1, 0.36, 1] as const;

function getHiddenState(preset: RevealPreset, distance: number): TargetAndTransition {
  switch (preset) {
    case "fade":
      return { opacity: 0 };
    case "fade-up":
      return { opacity: 0, y: distance };
    case "fade-down":
      return { opacity: 0, y: -distance };
    case "fade-left":
      return { opacity: 0, x: -distance };
    case "fade-right":
      return { opacity: 0, x: distance };
    case "zoom-settle":
      return { opacity: 0, scale: 1.07 };
  }
}

const VISIBLE_STATE: TargetAndTransition = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
};

export function MotionReveal({
  children,
  preset = "fade-up",
  delay = 0,
  duration = 0.8,
  distance = 28,
  active = true,
  observeViewport = true,
  once = true,
  amount = "some",
  className,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount });
  const prefersReduced = useReducedMotion();

  const hidden = getHiddenState(preset, distance);
  const isVisible = Boolean(prefersReduced) || (active && (!observeViewport || isInView));

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : hidden}
      animate={isVisible ? VISIBLE_STATE : hidden}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration, delay, ease: EASE_BOTANICAL }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
