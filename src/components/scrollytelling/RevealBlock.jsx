import { m, useReducedMotion } from 'motion/react';

/**
 * Scroll-triggered GPU-composited reveal container (opacity + translateY + scale).
 * Must be rendered within a LazyMotion + MotionConfig tree.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 32,
  initialScale = 0.95,
  duration = 0.65,
  amount = 0.18,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: yOffset, scale: initialScale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration, delay, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {children}
    </m.div>
  );
}
