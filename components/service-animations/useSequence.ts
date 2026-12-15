"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Drives a looping step-by-step animation.
 * Returns the current step (0..steps). After the last step it holds for
 * `holdSteps` ticks, then starts again from 0. With reduced motion it returns
 * the final step and never ticks, so the finished scene is shown statically.
 */
export function useSequence(steps: number, stepMs = 700, holdSteps = 4): number {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const cycle = steps + holdSteps + 1;
    const id = window.setInterval(() => setTick((t) => (t + 1) % cycle), stepMs);
    return () => window.clearInterval(id);
  }, [reduce, steps, stepMs, holdSteps]);

  return reduce ? steps : Math.min(tick, steps);
}

/** Tailwind classes for an element that fades in once `visible` is true. */
export const reveal = (visible: boolean) =>
  `transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`;
