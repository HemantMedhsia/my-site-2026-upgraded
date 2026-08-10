import type { Variants, Transition } from "motion/react";

/**
 * Motion presets — single source of truth for animation
 * ------------------------------------------------------
 * Before this file, almost every component re-declared the same
 * `initial / animate / transition` objects. That is duplication: if you ever
 * want to tweak the "feel" of the site, you'd have to edit dozens of files.
 *
 * Now components import a named preset. Change it here → it changes everywhere.
 * This is exactly how design systems keep motion consistent at scale.
 */

/* ----------------------------- transitions ----------------------------- */
export const smooth: Transition = { duration: 0.6, ease: "easeOut" };
export const smoothSlow: Transition = { duration: 1, ease: "easeOut" };
export const springy: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 16,
};

/** Shared viewport config so scroll-reveals behave identically everywhere. */
export const viewportOnce = { once: true, amount: 0.3 } as const;

/* ------------------------------- variants ------------------------------ */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: smooth },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  show: { opacity: 1, y: 0, transition: smoothSlow },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: smoothSlow },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: smooth },
};

/**
 * A parent that reveals its children one after another. Call it as a function
 * so each usage can tune the rhythm:  variants={staggerContainer(0.1)}
 */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0.1
): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/**
 * Item that fades up, with an optional per-item delay driven by `custom`:
 *   <motion.div custom={index} variants={revealItem} />
 */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...smooth, delay: i * 0.1 },
  }),
};

/** Infinite gentle vertical bob — used by floating decorative images. */
export const floatBob: Transition = {
  duration: 2,
  repeat: Infinity,
  ease: "easeInOut",
};
