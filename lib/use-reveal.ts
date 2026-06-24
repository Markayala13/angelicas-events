'use client'

/**
 * Premium scroll-reveal animation variants — Wix-style.
 *
 * Strategy: elements are always fully opaque and in their final position
 * from the perspective of opacity/blur. Motion is clean translateY only,
 * with a very short fade (0 → 1 in 0.15s) so nothing ever looks "ghosted"
 * or blurry before it enters. clipPath reveals are used for headings.
 */

/** Fade + very subtle rise (default paragraph / body copy) */
export const fadeUp = (delay = 0, distance = 22) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
})

/** Clip-path reveal — heading "curtain" coming up from below */
export const clipReveal = (delay = 0) => ({
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', y: 12 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    y: 0,
    transition: {
      delay,
      duration: 0.7,
      ease: [0.76, 0, 0.24, 1] as number[],
    },
  },
})

/** Slide in from left */
export const slideLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
})

/** Scale up from 96% — for cards and containers */
export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay,
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
})

/** Stagger container — orchestrates children */
export const staggerContainer = (stagger = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
})

/** Child item for stagger lists */
export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
}

/** Viewport options used everywhere */
export const VIEWPORT = { once: true, margin: '-80px 0px' }
