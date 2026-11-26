import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { TRANSLATIONS } from '../data/translations.js';

const STORAGE_KEY = 'wagonepc-lang';

function readInitialLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage?.getItem(STORAGE_KEY);
    return stored === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

const defaultContextValue = {
  lang: 'en',
  setLang: () => {},
  ...TRANSLATIONS.en,
};

const LanguageContext = createContext(defaultContextValue);

/**
 * Provides active locale ('en' | 'id') and localized portfolio copy/data,
 * persisting selection safely in localStorage and syncing <html lang>.
 */
export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLanguage);

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === 'id' ? 'id' : 'en';
    setLangState(normalized);
    try {
      window.localStorage?.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      ...(TRANSLATIONS[lang] ?? TRANSLATIONS.en),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Returns active locale state and localized dictionary/data arrays.
 * Falls back cleanly to English defaults when rendered outside LanguageProvider.
 */
export function useLanguage() {
  return useContext(LanguageContext);
}
