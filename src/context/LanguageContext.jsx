'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('hi');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('fff_default_lang');
      const active = saved === 'hi' || saved === 'en' ? saved : 'hi';
      setLang(active);
      document.documentElement.lang = active;
      document.title =
        active === 'hi'
          ? 'फ्यूचर फोर्ज  | भविष्य बनता है , बनाया भी जाता है।'
          : 'Future Forge | The Future Is Built, Not Born.';
    } catch {
      // Ignore storage failures
    }
  }, []);

  const switchLang = useCallback((next) => {
    const val = next === 'hi' ? 'hi' : 'en';
    setLang(val);
    try {
      window.localStorage.setItem('fff_default_lang', val);
      document.documentElement.lang = val;
      document.title =
        val === 'hi'
          ? 'फ्यूचर फोर्ज | भविष्य बनता है , बनाया भी जाता है।'
          : 'Future Forge | The Future Is Built, Not Born.';
    } catch {
      // Ignore storage failures
    }
  }, []);

  const bi = useCallback(
    (enText, hiText) => (lang === 'hi' ? hiText || enText || '' : enText || hiText || ''),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang: switchLang, bi }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
