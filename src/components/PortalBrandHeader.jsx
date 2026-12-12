'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import ThemeToggle from '@/components/ThemeToggle';

/**
 * Clean minimal header for login and authenticated portal pages,
 * showing only the Future Forge logo, brand name, and language toggle.
 */
export default function PortalBrandHeader() {
  const { lang, setLang, bi } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
          <div className="ff-logo-badge bg-white rounded-lg p-0.5 shrink-0">
            <img
              src="/assets/logo.png"
              alt={bi('Future Forge', 'फ्यूचर फोर्ज')}
              className="h-10 sm:h-11 w-auto object-contain shrink-0"
            />
          </div>
          <span
            className={`text-base sm:text-[19px] font-black text-[#0B2C52] whitespace-nowrap ${
              lang === 'hi'
                ? 'font-devanagari leading-[1.35] pt-0.5 tracking-normal'
                : 'leading-tight tracking-tight'
            }`}
          >
            {bi('FUTURE FORGE', 'फ्यूचर फोर्ज')}
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <div
            className="flex items-center gap-1.5 text-xs bg-slate-100 px-2.5 py-1.5 rounded-lg shrink-0"
            role="group"
            aria-label={bi('Language switch', 'भाषा चुनें')}
          >
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`font-devanagari transition ${
              lang === 'hi'
                ? 'font-extrabold text-[#0B2C52] underline underline-offset-4'
                : 'font-medium text-slate-600 hover:text-[#0B2C52]'
            }`}
          >
            हिंदी
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`transition ${
              lang === 'en'
                ? 'font-extrabold text-[#0B2C52] underline underline-offset-4'
                : 'font-medium text-slate-600 hover:text-[#0B2C52]'
            }`}
          >
            English
          </button>
        </div>
        </div>
      </div>
    </header>
  );
}
