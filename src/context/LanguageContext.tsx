import React, { useEffect, useState, createContext, useContext } from 'react';
import { translations, Language } from '../data/translations';
interface LanguageContextType {
  language: Language | null;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations) => string;
}
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);
export function LanguageProvider({ children }: {children: React.ReactNode;}) {
  const [language, setLanguageState] = useState<Language | null>(null);
  useEffect(() => {
    const savedLang = localStorage.getItem('haqqi-language') as Language;
    if (savedLang) {
      setLanguageState(savedLang);
    }
  }, []);
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('haqqi-language', lang);
  };
  const t = (key: keyof typeof translations) => {
    if (!language) return translations[key]['en'];
    return translations[key][language] || translations[key]['en'];
  };
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t
      }}>
      
      {children}
    </LanguageContext.Provider>);

}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}