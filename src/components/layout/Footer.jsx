import { useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { SOCIAL_LINKS } from '../../data/navigation.js';
import { useLanguage } from '../../context/LanguageContext.jsx';

const CONNECT_LABELS = {
  GITHUB: 'GitHub',
  LINKEDIN: 'LinkedIn',
  INSTAGRAM: 'Instagram',
  EMAIL: 'Email',
};

const LETTER_SCATTER_OFFSETS = [
  { x: -24, y: -18, rotate: -14, scale: 1.04 },
  { x: -14, y: 16, rotate: 9, scale: 0.96 },
  { x: -6, y: -22, rotate: -7, scale: 1.05 },
  { x: 0, y: 18, rotate: 11, scale: 0.95 },
  { x: 6, y: -20, rotate: -10, scale: 1.05 },
  { x: 14, y: 15, rotate: 8, scale: 0.96 },
  { x: 20, y: -17, rotate: 13, scale: 1.04 },
  { x: 28, y: 14, rotate: -12, scale: 0.97 },
];

function SocialIcon({ shortLabel }) {
  switch (shortLabel) {
    case 'GITHUB':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'LINKEDIN':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'INSTAGRAM':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        </svg>
      );
  }
}

/**
 * Minimalist editorial footer featuring an interactive scatter-on-hover
 * wordmark on a deep black surface with crisp white links and bilingual support.
 */
export function Footer() {
  const { brand, navLinks, ui } = useLanguage();
  const [isWordmarkScattered, setIsWordmarkScattered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const letters = Array.from(brand.name);

  return (
    <footer
      id="site-footer"
      className="w-full bg-[#050505] border-t border-white/10 pt-16 pb-space-xl text-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter md:px-margin flex flex-col gap-12 md:gap-16">
        {/* Top Row: Clean Statement Left + Two Vertical Link Columns Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter items-start">
          <div className="md:col-span-6 flex flex-col gap-space-xs">
            <p className="font-headline-md text-headline-md md:text-[28px] md:leading-[34px] text-primary font-medium tracking-tight">
              {ui.footerHeading}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs leading-relaxed">
              {brand.subTagline}
            </p>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-10 sm:gap-16 md:justify-self-end md:min-w-[300px]">
            <div className="flex flex-col gap-3">
              <span className="font-body-sm text-body-sm text-outline font-medium">
                {ui.footerExplore}
              </span>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.chapterId}>
                    <a
                      href={link.href}
                      className="font-body-sm text-body-sm text-primary/90 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-body-sm text-body-sm text-outline font-medium">
                {ui.footerConnect}
              </span>
              <ul className="flex flex-col gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.shortLabel}>
                    <a
                      href={link.href}
                      className="font-body-sm text-body-sm text-primary/90 hover:text-primary transition-colors"
                      {...(link.isExternal
                        ? { rel: 'noopener noreferrer', target: '_blank' }
                        : {})}
                    >
                      {CONNECT_LABELS[link.shortLabel] ?? link.shortLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Giant Interactive Scatter Wordmark */}
        <div className="w-full py-6 md:py-10 select-none flex justify-center">
          <div
            data-testid="footer-scatter-wordmark"
            aria-label={brand.name}
            onMouseEnter={() => setIsWordmarkScattered(true)}
            onMouseLeave={() => setIsWordmarkScattered(false)}
            className="inline-flex items-center justify-center font-display-xl font-bold tracking-[-0.045em] leading-[0.88] text-primary whitespace-nowrap text-[clamp(2.75rem,13.6vw,11.75rem)] cursor-default"
          >
            {letters.map((char, index) => {
              const offset =
                LETTER_SCATTER_OFFSETS[index % LETTER_SCATTER_OFFSETS.length];

              return (
                <m.span
                  key={`${char}-${index}`}
                  aria-hidden="true"
                  data-testid={`wordmark-letter-${index}`}
                  className="inline-block will-change-transform"
                  animate={
                    !prefersReducedMotion && isWordmarkScattered
                      ? offset
                      : { x: 0, y: 0, rotate: 0, scale: 1 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          type: 'spring',
                          stiffness: 260,
                          damping: 16,
                          mass: 0.7,
                        }
                  }
                >
                  {char}
                </m.span>
              );
            })}
          </div>
        </div>

        {/* Bottom Baseline Bar */}
        <div className="border-t border-white/10 pt-space-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs">
            <span className="font-headline-md text-[18px] font-semibold tracking-tight text-primary">
              {brand.name}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Sayyid Abdullah Azzam
            </span>
            <span className="font-body-sm text-body-sm text-outline">
              {brand.locationTag}
            </span>
            <span className="font-body-sm text-body-sm text-outline">
              {brand.copyright}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={`icon-${link.shortLabel}`}
                aria-label={link.label}
                href={link.href}
                className="text-on-surface-variant hover:text-primary transition-colors p-1"
                {...(link.isExternal
                  ? { rel: 'noopener noreferrer', target: '_blank' }
                  : {})}
              >
                <SocialIcon shortLabel={link.shortLabel} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
