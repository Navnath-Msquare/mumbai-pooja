import { useState, useEffect } from 'react';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('mumbai_pooja_lang');
      return saved === 'mr' || saved === 'en' || saved === 'hi' ? saved : 'hi';
    } catch {
      return 'hi';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mumbai_pooja_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
