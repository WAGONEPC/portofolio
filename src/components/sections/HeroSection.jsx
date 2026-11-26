import { Suspense, lazy, useEffect, useRef } from 'react';
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { SOCIAL_LINKS } from '../../data/navigation.js';

const LiquidChromeCanvas = lazy(() => import('../three/LiquidChromeCanvas'));

/**
 * Chapter 01: Hero & sculptural 3D Liquid Chrome backdrop.
 * Renders headline, CTA, telemetry strip, and social ports immediately without
 * waiting for the lazy-loaded Three.js WebGL scene.
 */
export function HeroSection() {
  const heroRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = prefersReducedMotion ? 0 : latest;
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      scrollProgressRef.current = 0;
    }
  }, [prefersReducedMotion]);

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.72, 0.35]);

  return (
    <section
      ref={heroRef}
      id="hero-section"
      data-chapter="01"
      className="relative w-full min-h-[90vh] flex flex-col justify-between overflow-hidden px-gutter md:px-margin pt-space-lg pb-space-xl bg-[#050505]"
    >
      {/* Lazy Interactive Three.js 3D Liquid Chrome Wave Canvas */}
      <Suspense
        fallback={<div className="absolute inset-0 bg-[#050505]" aria-hidden="true" />}
      >
        <LiquidChromeCanvas heroRef={heroRef} scrollProgressRef={scrollProgressRef} />
      </Suspense>

      {/* Minimal Ambient Vignette & Linear Specular Scrim for Readability */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_45%,rgba(5,5,5,0.7)_0%,transparent_75%)] pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Central Hero Headline & Intent Statement */}
      <m.div
        style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-4xl flex flex-col gap-space-md my-auto pt-space-xl pointer-events-none"
      >
        <div className="flex items-center gap-space-xs">
          <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
            TECHNOLOGY ENTHUSIAST / INDONESIA
          </span>
        </div>

        <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl tracking-tighter text-primary uppercase select-none leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          BEYOND
          <br />
          THE INTERFACE.
        </h1>

        <p className="font-body-lg text-body-lg text-secondary max-w-xl font-light leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          I&apos;m Sayyid Abdullah Azzam, known as WAGONEPC. I explore technology, build digital
          systems, and turn curiosity into practical solutions through continuous experimentation.
        </p>

        <div className="pt-space-md pointer-events-auto">
          <a
            className="inline-flex items-center gap-space-sm min-h-[44px] px-5 py-2.5 rounded-full bg-surface-container-low/90 backdrop-blur-md border border-white/10 text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300 group shadow-lg shadow-black/60"
            href="#philosophy"
          >
            <span
              className="material-symbols-outlined text-[16px] group-hover:translate-y-0.5 transition-transform"
              aria-hidden="true"
            >
              arrow_downward
            </span>
            <span className="font-mono-code text-mono-code tracking-wider uppercase font-medium">
              EXPLORE MY WORK
            </span>
          </a>
        </div>
      </m.div>

      {/* Bottom Telemetry HUD: Index, Timeline Scrub & Social Matrix */}
      <div className="relative z-10 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md pt-space-lg pointer-events-none">
        <div className="flex items-center gap-space-md pointer-events-auto">
          <span className="font-mono-code text-mono-code tracking-widest text-primary font-medium tabular-nums">
            [ 01 / 05 ]
          </span>
          <div className="w-28 sm:w-36 h-[2px] bg-surface-container-high rounded-full overflow-hidden">
            <div className="w-1/5 h-full bg-primary transition-all duration-500" />
          </div>
          <span className="font-mono-tag text-mono-tag uppercase text-outline tracking-widest hidden md:inline">
            BUILDING · LEARNING · EXPERIMENTING
          </span>
        </div>

        {/* Social Icon Ports */}
        <div className="flex items-center gap-space-sm sm:gap-space-md pointer-events-auto">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.shortLabel}
              aria-label={link.label}
              className="w-11 h-11 sm:w-8 sm:h-8 rounded-full bg-surface-container/80 backdrop-blur-sm border border-white/5 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-bright transition-colors"
              href={link.href}
              {...(link.isExternal
                ? { rel: 'noopener noreferrer', target: '_blank' }
                : {})}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {link.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
