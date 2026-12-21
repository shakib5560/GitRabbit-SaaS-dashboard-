import type { Transition, Variants } from 'framer-motion';

/**
 * GitRabbit Architectural Editorial motion curves.
 * Fast-out, gentle-settle — no bouncy springs, no pulsing decorative dots.
 */
export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

export const TRANSITION_STATE: Transition = {
  duration: 0.15,
  ease: ARCHITECTURAL_EASE,
};

export const TRANSITION_SURFACE: Transition = {
  duration: 0.22,
  ease: ARCHITECTURAL_EASE,
};

export const TRANSITION_PAGE: Transition = {
  duration: 0.24,
  ease: ARCHITECTURAL_EASE,
};

export const staggerContainer = (staggerChildren = 0.04, delayChildren = 0.02): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: ARCHITECTURAL_EASE,
    },
  },
};

export const surfaceSwap: Variants = {
  initial: { opacity: 0, y: 6 },
  animate: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SURFACE,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: {
      duration: 0.14,
      ease: ARCHITECTURAL_EASE,
    },
  },
};
