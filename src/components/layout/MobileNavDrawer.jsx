import { useEffect } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { BRAND, NAV_LINKS } from '../../data/navigation.js';

/**
 * Mobile slide-over navigation drawer with Escape key handling,
 * body scroll lock restoration, and automatic close at desktop breakpoints.
 */
export function MobileNavDrawer({ isOpen, onClose, activeChapterId }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    if (mediaQuery.matches) {
      onClose?.();
      return undefined;
    }

    const handleChange = (event) => {
      if (event.matches) {
        onClose?.();
      }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }

    return undefined;
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <m.div
            data-testid="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-surface-container-lowest/80 backdrop-blur-sm"
          />

          <m.aside
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-surface-container-low border-l border-surface-variant p-gutter flex flex-col justify-between shadow-2xl"
          >
            <div className="flex items-center justify-between pb-space-md border-b border-surface-container-high">
              <span className="font-mono-tag text-mono-tag tracking-widest uppercase text-on-surface-variant">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container border border-surface-variant text-on-surface hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-space-xs my-auto py-space-lg">
              {NAV_LINKS.map((link, index) => {
                const isActive = link.chapterId === activeChapterId;
                const chapterIndex = String(index + 1).padStart(2, '0');

                return (
                  <a
                    key={link.chapterId}
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? 'location' : undefined}
                    className={`min-h-[44px] px-4 py-2 rounded-lg flex items-center justify-between font-body-md text-body-md uppercase tracking-wide transition-colors ${
                      isActive
                        ? 'text-primary font-medium bg-surface-container border border-outline-variant/50'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-tag text-mono-tag text-outline">
                      {chapterIndex}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-space-md border-t border-surface-container-high flex flex-col gap-space-md">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full bg-surface-container border border-surface-variant text-on-surface font-body-sm text-body-sm hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-200 group"
              >
                <span>Let&apos;s Talk</span>
                <span
                  className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </a>
              <p className="font-mono-tag text-mono-tag uppercase tracking-widest text-outline text-center">
                {BRAND.locationTag}
              </p>
            </div>
          </m.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
