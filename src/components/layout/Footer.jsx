import { BRAND, SOCIAL_LINKS } from '../../data/navigation.js';

/**
 * Global site footer preserving legacy editorial typography, social links,
 * and copyright attribution.
 */
export function Footer() {
  return (
    <footer
      id="site-footer"
      className="w-full bg-surface-container-lowest border-t border-surface-container py-space-xl"
    >
      <div className="max-w-7xl mx-auto px-gutter flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md pb-space-lg border-b border-surface-container">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono-code text-mono-code tracking-wider text-primary font-semibold">
              {BRAND.fullTitle}
            </span>
            <p className="font-mono-label text-mono-label uppercase text-primary font-medium tracking-widest">
              {BRAND.tagline}
            </p>
            <p className="font-mono-tag text-mono-tag uppercase text-on-surface-variant tracking-wider pt-0.5">
              {BRAND.subTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-space-lg">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.shortLabel}
                className="font-mono-code text-mono-code text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                href={link.href}
                {...(link.isExternal
                  ? { rel: 'noopener noreferrer', target: '_blank' }
                  : {})}
              >
                <span>{link.shortLabel}</span>
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  north_east
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" aria-hidden="true" />
            <span className="font-mono-tag text-mono-tag uppercase text-outline tracking-widest">
              INDEPENDENTLY BUILT · ALWAYS LEARNING
            </span>
          </div>
          <span className="font-mono-tag text-mono-tag uppercase text-outline tracking-widest">
            {BRAND.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
