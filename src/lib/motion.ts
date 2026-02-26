import { Variants, useTransform, MotionValue } from 'motion/react';

/**
 * Custom Easing Functions
 * Optimized for cinematic feel
 */
export const EASING = {
  easeOutExpo: [0.19, 1, 0.22, 1] as const,
  easeOutQuart: [0.165, 0.84, 0.44, 1] as const,
  easeInOutCubic: [0.65, 0, 0.35, 1] as const,
};

/**
 * Reusable Animation Variants
 */

// Fade Up with Blur - Classic entry animation
export const fadeUp: Variants = {
  hidden: { 
    opacity: 0, 
    y: 40, 
    filter: 'blur(10px)' 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { 
      duration: 0.8, 
      ease: EASING.easeOutExpo 
    }
  }
};

// Stagger Container - Orchestrates children animations
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Hook for Parallax effect
// offset: How much the element should move relative to scroll (e.g., 50, -100)
export function useParallax(value: MotionValue<number>, offset: number) {
  return useTransform(value, [0, 1], [-offset, offset]);
}
