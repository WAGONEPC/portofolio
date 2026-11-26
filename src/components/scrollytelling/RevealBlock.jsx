import { m } from 'motion/react';

/**
 * Scroll-triggered GPU-composited reveal container (opacity + translateY only).
 * Must be rendered within a LazyMotion + MotionConfig tree.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 18,
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
