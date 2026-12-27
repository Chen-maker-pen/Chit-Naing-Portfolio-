import { transform, useTransform, type MotionValue } from "motion/react";

/** Visitors who asked their system for less motion get a plain page that scrolls normally. */
export const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Turns scroll progress into a style. Unlike useTransform with the same arguments, the last value holds past
 * the end of the range: motion hands that form to the browser, which goes back to the unstyled value there.
 */
export function useScrollStyle<T extends string | number>(progress: MotionValue<number>, from: number[], to: T[]) {
  const map = transform(from, to);
  return useTransform(progress, (value) => map(value));
}
