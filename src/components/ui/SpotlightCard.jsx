import { useCallback, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Tracks cursor coordinates relative to a card container using CSS custom
 * properties (--spot-x, --spot-y) with zero React re-renders per move.
 */
export function useSpotlight() {
  const spotlightRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion || event.pointerType === 'touch') return;
      const el = spotlightRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
    },
    [prefersReducedMotion],
  );

  return {
    spotlightRef,
    spotlightProps: {
      onPointerMove: handlePointerMove,
    },
  };
}

/**
 * Cursor-following radial surface and border glow overlay layers.
 * Must be placed inside a `group relative overflow-hidden` parent with
 * `spotlightRef` + `spotlightProps` attached.
 */
export function SpotlightLayers({ radiusClass = 'rounded' }) {
  return (
    <>
      {/* Cursor-following soft surface glow */}
      <span
        aria-hidden="true"
        data-testid="card-spotlight-surface"
        className={`pointer-events-none absolute inset-0 z-10 ${radiusClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300 motion-reduce:hidden`}
        style={{
          background:
            'radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.085), transparent 60%)',
        }}
      />
      {/* Cursor-following glowing chrome border highlight */}
      <span
        aria-hidden="true"
        data-testid="card-spotlight-border"
        className={`pointer-events-none absolute inset-0 z-10 ${radiusClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300 motion-reduce:hidden`}
        style={{
          padding: '1px',
          background:
            'radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.45), transparent 60%)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
        }}
      />
    </>
  );
}

/**
 * Interactive card wrapper with cursor-following radial spotlight & chrome border glow.
 */
export function SpotlightCard({ children, className = '', radiusClass = 'rounded' }) {
  const { spotlightRef, spotlightProps } = useSpotlight();

  return (
    <div
      ref={spotlightRef}
      {...spotlightProps}
      className={`group relative overflow-hidden ${radiusClass} ${className}`}
    >
      <SpotlightLayers radiusClass={radiusClass} />
      {children}
    </div>
  );
}
