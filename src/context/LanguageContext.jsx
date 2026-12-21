'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';

const LanguageContext = createContext(null);

const PAGE_TITLES = {
  '/': { en: 'Home', hi: 'मुखपृष्ठ' },
  '/about': { en: 'About Us', hi: 'हमारे बारे में' },
  '/initiatives': { en: 'Our Initiatives', hi: 'हमारी पहलें' },
  '/employment-portal': { en: 'Employment Portal', hi: 'रोज़गार पोर्टल' },
  '/employee-portal': { en: 'Employment Portal', hi: 'रोज़गार पोर्टल' },
  '/registration': { en: 'Registration', hi: 'पंजीकरण' },
  '/join-us': { en: 'Join Us', hi: 'हमसे जुड़ें' },
  '/government-schemes': { en: 'Government Schemes', hi: 'सरकारी योजनाएँ' },
  '/blog': { en: 'Blog', hi: 'ब्लॉग' },
  '/media-centre': { en: 'Media Centre', hi: 'मीडिया केंद्र' },
  '/support-us': { en: 'Support Us', hi: 'हमारा समर्थन करें' },
  '/support': { en: 'Support Us', hi: 'हमारा समर्थन करें' },
  '/contact-us': { en: 'Contact Us', hi: 'संपर्क करें' },
  '/contact': { en: 'Contact Us', hi: 'संपर्क करें' },
  '/login': { en: 'Login', hi: 'लॉगिन' },
  '/volunteer': { en: 'Volunteer Portal', hi: 'स्वयंसेवक पोर्टल' },
  '/master-admin': { en: 'Admin Portal', hi: 'एडमिन पोर्टल' },
  '/privacy-policy': { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
  '/terms-and-conditions': { en: 'Terms & Conditions', hi: 'नियम एवं शर्तें' },
  '/disclaimer': { en: 'Disclaimer', hi: 'अस्वीकरण' },
};

function resolveDocumentTitle(pathname, langVal) {
  const cleanPath = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const entry = PAGE_TITLES[cleanPath] || PAGE_TITLES['/'];
  const brand = langVal === 'hi' ? 'फ्यूचर फोर्ज' : 'Future Forge';
  const pageLabel = langVal === 'hi' ? entry.hi : entry.en;
  return `${brand} | ${pageLabel}`;
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('hi');
  const pathname = usePathname();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('fff_default_lang');
      const active = saved === 'hi' || saved === 'en' ? saved : 'hi';
      setLang(active);
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;

    // Blog article reader sets its own article-specific title via BlogArticleClient
    const cleanPath = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    if (cleanPath.startsWith('/blog/')) return;

    const nextTitle = resolveDocumentTitle(cleanPath, lang);
    document.title = nextTitle;
    const raf = window.requestAnimationFrame(() => {
      document.title = nextTitle;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [lang, pathname]);

  const switchLang = useCallback((next) => {
    const val = next === 'hi' ? 'hi' : 'en';
    setLang(val);
    try {
      window.localStorage.setItem('fff_default_lang', val);
      document.documentElement.lang = val;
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
