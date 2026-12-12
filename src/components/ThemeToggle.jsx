'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Compact dual-mode Sun/Moon toggle pill placed beside the language switcher.
 */
export default function ThemeToggle({ variant = 'light', className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const { lang, bi } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeDark = mounted ? isDark : false;
  const label = activeDark ? bi('Dark', 'डार्क') : bi('Light', 'लाइट');
  const title = activeDark
    ? bi('Switch to Light Theme', 'लाइट थीम पर जाएँ')
    : bi('Switch to Dark Theme', 'डार्क थीम पर जाएँ');

  const isDarkSurface = variant === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={activeDark}
      aria-label={title}
      title={title}
      className={`ff-theme-toggle inline-flex items-center gap-1 rounded-full border p-0.5 transition shrink-0 cursor-pointer ${
        isDarkSurface
          ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
          : 'bg-slate-100 border-slate-200 text-[#0B2C52] hover:bg-slate-200/80 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700'
      } ${className}`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
          !activeDark
            ? 'bg-white text-amber-500 shadow-xs dark:bg-slate-700'
            : isDarkSurface
            ? 'text-white/60'
            : 'text-slate-400'
        }`}
      >
        <Sun className="h-3.5 w-3.5" strokeWidth={2.3} />
      </span>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
          activeDark
            ? 'bg-[#0B2C52] text-amber-300 shadow-xs dark:bg-[#F26522] dark:text-white'
            : isDarkSurface
            ? 'text-white/60'
            : 'text-slate-500'
        }`}
      >
        <Moon className="h-3.5 w-3.5" strokeWidth={2.2} />
      </span>
      <span
        className={`hidden xl:inline-block pr-2 pl-0.5 text-[11px] font-bold ${
          lang === 'hi' ? 'font-devanagari' : ''
        }`}
      >
        {label}
      </span>
    </button>
  );
}
