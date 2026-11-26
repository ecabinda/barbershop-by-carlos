import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, LANGUAGES, translations } from '../locales';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currentLangMeta: typeof LANGUAGES[0];
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const STORAGE_KEY = 'barbershop_by_carlos_lang';

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'en' || saved === 'fr' || saved === 'de' || saved === 'pt' || saved === 'lb')) {
        return saved as Language;
      }
    } catch {
      // In case of restricted localStorage
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  /**
   * Safe nested key lookup (e.g. t('services.classicHaircut.name'))
   */
  const t = (path: string): string => {
    const keys = path.split('.');
    let current: any = translations[language] || translations.en;

    for (const k of keys) {
      if (current && typeof current === 'object' && k in current) {
        current = current[k];
      } else {
        // Fallback to English
        let fallback: any = translations.en;
        for (const fbKey of keys) {
          if (fallback && typeof fallback === 'object' && fbKey in fallback) {
            fallback = fallback[fbKey];
          } else {
            return path; // Return raw key if not found
          }
        }
        return typeof fallback === 'string' ? fallback : path;
      }
    }

    return typeof current === 'string' ? current : path;
  };

  const currentLangMeta = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t, currentLangMeta }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
