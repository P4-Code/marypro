import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef, ReactNode } from 'react';

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
}

export default function SectionTransition({ children, className = "" }: SectionTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Entry Effect: "Energy Flow" opening
  // Starts with a constrained mask that expands rapidly as the section enters the viewport
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.25], // Transition happens in the first 25% of the section's visibility
    [
      'inset(15% 5% 15% 5% round 40px)', // Initial state: squeezed
      'inset(0% 0% 0% 0% round 0px)'     // Final state: full width/height
    ]
  );

  // Exit Effect: Blur & Fade
  // Applies as the section leaves the top of the viewport
  const blur = useTransform(scrollYProgress, [0.8, 1], ['blur(0px)', 'blur(8px)']);
  const opacity = useTransform(scrollYProgress, [0.8, 1], [1, 0.6]);
  const scale = useTransform(scrollYProgress, [0.8, 1], [1, 0.96]);

  // Energy Line Width
  const lineWidth = useTransform(scrollYProgress, [0, 0.2], ["0%", "100%"]);
  const lineOpacity = useTransform(scrollYProgress, [0.15, 0.3], [1, 0]);

  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{
        clipPath: prefersReducedMotion ? undefined : clipPath,
        filter: prefersReducedMotion ? undefined : blur,
        opacity: prefersReducedMotion ? 1 : opacity,
        scale: prefersReducedMotion ? 1 : scale,
        willChange: 'clip-path, transform, opacity, filter'
      }}
    >
      {/* Energy Glow Line - Simulates the "flow" entering */}
      <motion.div 
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] bg-brand-orange shadow-[0_0_30px_rgba(255,85,0,1)] z-50 pointer-events-none"
        style={{
            width: prefersReducedMotion ? "0%" : lineWidth,
            opacity: prefersReducedMotion ? 0 : lineOpacity
        }}
      />
      
      {children}
    </motion.div>
  );
}
