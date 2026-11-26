import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext.jsx';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mobile slide-over navigation drawer with focus management, Tab trapping,
 * Escape key handling, body scroll lock restoration, and automatic close at
 * desktop breakpoints.
 */
export function MobileNavDrawer({
  isOpen,
  onClose,
  activeChapterId,
  returnFocusRef,
}) {
  const { brand, navLinks, ui } = useLanguage();
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusedElementRef = useRef(null);
  const wasOpenRef = useRef(false);
  const skipRestoreFocusRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      skipRestoreFocusRef.current = false;
      previousFocusedElementRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      const initialFocusTarget =
        closeButtonRef.current ?? drawerRef.current?.querySelector(FOCUSABLE_SELECTOR);
      if (initialFocusTarget && typeof initialFocusTarget.focus === 'function') {
        initialFocusTarget.focus({ preventScroll: true });
      }
      return undefined;
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (!skipRestoreFocusRef.current) {
        const returnTarget = returnFocusRef?.current ?? previousFocusedElementRef.current;
        if (
          returnTarget &&
          returnTarget.isConnected &&
          typeof returnTarget.focus === 'function'
        ) {
          returnTarget.focus({ preventScroll: true });
        }
      }
      previousFocusedElementRef.current = null;
      skipRestoreFocusRef.current = false;
    }

    return undefined;
  }, [isOpen, returnFocusRef]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
        return;
      }

      if (event.key === 'Tab') {
        const container = drawerRef.current;
        if (!container) return;

        const focusable = Array.from(
          container.querySelectorAll(FOCUSABLE_SELECTOR),
        ).filter(
          (element) =>
            !element.hasAttribute('disabled') &&
            element.getAttribute('aria-hidden') !== 'true',
        );

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !container.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !container.contains(active)) {
          event.preventDefault();
          first.focus();
        }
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

  const handleNavLinkClick = () => {
    skipRestoreFocusRef.current = true;
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[60] md:hidden">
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
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={ui.mobileNavLabel}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-surface-container-low border-l border-surface-variant p-gutter flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between pb-space-md border-b border-surface-container-high">
              <span className="font-mono-tag text-mono-tag tracking-widest uppercase text-on-surface-variant">
                {brand.name}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={ui.closeMenu}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container border border-surface-variant text-on-surface hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-space-xs py-space-lg">
              {navLinks.map((link, index) => {
                const isActive = link.chapterId === activeChapterId;
                const chapterIndex = String(index + 1).padStart(2, '0');

                return (
                  <a
                    key={link.chapterId}
                    href={link.href}
                    onClick={handleNavLinkClick}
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
                onClick={handleNavLinkClick}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full bg-surface-container border border-surface-variant text-on-surface font-body-sm text-body-sm hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-200 group"
              >
                <span>{ui.letsTalk}</span>
                <span
                  className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </a>
              <p className="font-mono-tag text-mono-tag uppercase tracking-widest text-outline text-center">
                {brand.locationTag}
              </p>
            </div>
          </m.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
