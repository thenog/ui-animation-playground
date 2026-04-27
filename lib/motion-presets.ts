import type { Easing, Transition } from "motion/react";

export const easings: Record<string, Easing> = {
  easeOut: [0.16, 1, 0.3, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeOutBack: [0.34, 1.56, 0.64, 1],
  easeInOut: [0.65, 0, 0.35, 1],
  linear: [0, 0, 1, 1],
};

export type EasingName = keyof typeof easings;

export const springs = {
  gentle: { type: "spring", stiffness: 170, damping: 22, mass: 0.9 },
  wobbly: { type: "spring", stiffness: 220, damping: 12, mass: 1 },
  stiff: { type: "spring", stiffness: 420, damping: 28, mass: 0.6 },
  slow: { type: "spring", stiffness: 80, damping: 18, mass: 1.2 },
} satisfies Record<string, Transition>;

export type SpringName = keyof typeof springs;

export const transitionFromMode = (
  mode: "spring" | EasingName,
  duration: number,
  springName: SpringName = "gentle"
): Transition => {
  if (mode === "spring") return springs[springName];
  return { duration, ease: easings[mode] };
};
