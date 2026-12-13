import type { Variants } from "framer-motion";

/**
 * Shared motion presets for the minimalist theme: one soft entrance used
 * everywhere instead of per-component springs and offsets.
 * Only transform and opacity are animated.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

/** Parent variant: reveals children 80ms apart. */
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/**
 * Spread onto a motion element to reveal it when it scrolls into view.
 * framer-motion's `whileInView` uses IntersectionObserver under the hood.
 */
export const revealOnScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
} as const;
