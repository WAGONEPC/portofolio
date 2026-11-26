import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';

const LANGUAGE_OPTIONS = [
  { code: 'en', shortLabel: 'EN', fullLabel: 'English' },
  { code: 'id', shortLabel: 'ID', fullLabel: 'Bahasa Indonesia' },
];

/**
 * Compact bilingual language switcher ('EN' / 'ID') matching the monochrome
 * header chrome with keyboard Escape and outside-click closing.
 */
export function LanguageSwitcher({ align = 'right' }) {
  const { lang, setLang, ui } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const currentCode = lang === 'id' ? 'ID' : 'EN';

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ui.languageLabel}
        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-full bg-surface-container/80 backdrop-blur-sm border border-surface-variant text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors font-body-sm text-body-sm cursor-pointer"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          translate
        </span>
        <span className="font-mono-code text-mono-code font-medium text-on-surface uppercase">
          {currentCode}
        </span>
        <span
          className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen ? (
        <ul
          role="listbox"
          aria-label={ui.languageLabel}
          className={`absolute top-full mt-2 w-44 rounded-xl bg-surface-container border border-surface-variant shadow-2xl shadow-black/70 p-1.5 z-[70] ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const selected = lang === option.code;

            return (
              <li key={option.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(option.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left font-body-sm text-body-sm transition-colors ${
                    selected
                      ? 'bg-primary text-on-primary font-medium'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
                  }`}
                >
                  <span>{option.fullLabel}</span>
                  <span className="font-mono-tag text-mono-tag uppercase opacity-80">
                    {option.shortLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
