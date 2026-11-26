import { useCallback, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { LanguageSwitcher } from './LanguageSwitcher.jsx';
import { MobileNavDrawer } from './MobileNavDrawer.jsx';

/**
 * Global floating navigation header with desktop chapter links, language switcher,
 * CTA button, and mobile drawer trigger.
 */
export function Header({ activeChapterId = 'hero-section' }) {
  const { brand, navLinks, ui } = useLanguage();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const toggleButtonRef = useRef(null);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none bg-transparent border-none shadow-none">
        <div className="h-16 w-full max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md pointer-events-auto bg-transparent">
          {/* Brand Identity & Logo */}
          <div className="flex items-center gap-space-md">
            <a className="flex items-center gap-space-sm group" href="#hero-section">
              <img
                alt={brand.logoAlt}
                className="h-7 w-auto object-contain"
                src={brand.logoSrc}
              />
              <span className="h-4 w-px bg-surface-container-highest" aria-hidden="true" />
              <span className="font-mono-tag text-mono-tag tracking-wider uppercase text-on-surface">
                {brand.name}
              </span>
            </a>
          </div>

          {/* Main Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-space-lg"
            id="desktop-nav"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const isActive = link.chapterId === activeChapterId;

              return (
                <a
                  key={link.chapterId}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`nav-link font-body-sm text-body-sm transition-colors tracking-wide uppercase ${
                    isActive
                      ? 'text-primary font-medium'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Language Switcher, Call to Action & Mobile Menu Trigger */}
          <div className="flex items-center gap-space-sm">
            <LanguageSwitcher />

            <a
              className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-surface-container border border-surface-variant text-on-surface font-body-sm text-body-sm hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-200 group"
              href="#contact"
            >
              <span>{ui.letsTalk}</span>
              <span
                className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              >
                north_east
              </span>
            </a>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container border border-surface-variant text-on-surface hover:border-primary transition-colors"
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isDrawerOpen ? ui.closeMenu : ui.openMenu}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {isDrawerOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        activeChapterId={activeChapterId}
        returnFocusRef={toggleButtonRef}
      />
    </>
  );
}
