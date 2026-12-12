'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Phone,
  Home,
  User,
  UserPlus,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import ThemeToggle from '@/components/ThemeToggle';

const NAV_LINKS = [
  { key: 'home', en: 'Home', hi: 'मुखपृष्ठ', href: '/', isHome: true },
  { key: 'about', en: 'About Us', hi: 'हमारे बारे में', href: '/about', chevron: true },
  { key: 'initiatives', en: 'Our Initiatives', hi: 'हमारी पहलें', href: '/initiatives', chevron: true },
  { key: 'employment', en: 'Employment Portal', hi: 'रोजगार पोर्टल', href: '/employment-portal' },
  { key: 'registration', en: 'Registration', hi: 'पंजीकरण', href: '/registration', chevron: true },
  { key: 'blog', en: 'Blog', hi: 'ब्लॉग', href: '/blog' },
  { key: 'media', en: 'Media Centre', hi: 'मीडिया केंद्र', href: '/blog', chevron: true },
  { key: 'support', en: 'Support Us', hi: 'हमारा समर्थन करें', href: '/support-us', chevron: true },
  { key: 'contact', en: 'Contact Us', hi: 'संपर्क करें', href: '/contact-us' },
];

export default function HomeNavbar({ onFocusSearch }) {
  const { lang, setLang, bi } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchClick = () => {
    if (typeof onFocusSearch === 'function') {
      onFocusSearch();
    } else {
      router.push('/#schemes');
    }
  };

  return (
    <header id="top" className="sticky top-0 z-50 bg-white shadow-sm">
      {/* 1. TOP UTILITY BAR (White Background, Compact Height on Desktop via Crest Overhang) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-1.5 xl:py-0 xl:h-[66px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Logo + Stacked Navy Brand Text */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3.5 shrink-0 xl:h-full min-w-0">
            <div className="ff-logo-badge shrink-0 relative z-30 bg-white xl:self-start xl:mt-1 xl:rounded-xl xl:p-1 xl:shadow-md xl:border xl:border-slate-200/90 rounded-lg p-0.5">
              <img
                src="/assets/logo.png"
                alt={bi('Future Forge', 'फ्यूचर फोर्ज')}
                className="h-12 sm:h-20 lg:h-[82px] xl:h-[98px] w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <span
                className={`block text-[14px] sm:text-[20px] font-black text-[#0B2C52] whitespace-nowrap ${
                  lang === 'hi'
                    ? 'font-devanagari leading-[1.35] pt-0.5 tracking-normal'
                    : 'leading-tight tracking-tight'
                }`}
              >
                {bi('FUTURE FORGE', 'फ्यूचर फोर्ज')}
              </span>
             
            </div>
          </Link>

          {/* Center: Bold Dark-Red / Crimson Tagline */}
          <div className="hidden md:flex items-center justify-center">
            <span
              className={`text-[#B91C1C] font-extrabold text-base lg:text-[18px] tracking-wide ${
                lang === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {bi('An Initiative by Shri Hariom Varma Ji', 'श्री हरिओम वर्मा जी की पहल')}
            </span>
          </div>

          {/* Right: Theme Toggle, Language Toggle, Search Icon, Login Button, Register Button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ThemeToggle />

            <div
              className="flex items-center gap-1.5 text-xs sm:text-[13px]"
              role="group"
              aria-label={bi('Language switch', 'भाषा चुनें')}
            >
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`cursor-pointer font-devanagari transition ${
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
                className={`cursor-pointer transition ${
                  lang === 'en'
                    ? 'font-extrabold text-[#0B2C52] underline underline-offset-4'
                    : 'font-medium text-slate-600 hover:text-[#0B2C52]'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={handleSearchClick}
              aria-label={bi('Search schemes', 'योजना खोजें')}
              className="p-1.5 rounded-md text-[#0B2C52] hover:bg-slate-100 transition"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#0F3D6E] hover:bg-[#0B2C52] text-white text-xs sm:text-[13px] font-bold shadow-sm transition"
            >
              <User className="w-3.5 h-3.5" />
              <span>{bi('Login', 'लॉगिन')}</span>
            </Link>

            <Link
              href="/registration"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#F26522] hover:bg-[#D95416] text-white text-xs sm:text-[13px] font-bold shadow-sm transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{bi('Register', 'पंजीकरण')}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-1.5 rounded border border-slate-300 text-[#0B2C52]"
              aria-label={bi('Toggle Menu', 'मेनू खोलें')}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <div className="md:hidden text-center pb-1.5 px-4">
          <span
            className={`text-[#B91C1C] font-extrabold text-xs ${
              lang === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {bi('An Initiative by Shri Hariom Varma Ji', 'श्री हरिओम वर्मा जी की पहल')}
          </span>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR (Deep Navy #0B2C52) — Strictly Single Active Language */}
      <div className="bg-[#0B2C52] text-white">
        <div className="max-w-[1360px] mx-auto px-4 xl:pl-[136px] hidden lg:flex items-center justify-between">
          <nav className="flex items-center divide-x divide-white/10" aria-label={bi('Main navigation', 'मुख्य नेविगेशन')}>
            {NAV_LINKS.map((item) => {
              const isActive =
                (item.key === 'about' && pathname === '/about') ||
                (item.key === 'initiatives' && pathname === '/initiatives') ||
                (item.key === 'employment' && pathname === '/employment-portal') ||
                (item.key === 'registration' && pathname === '/registration') ||
                (item.key === 'blog' && pathname === '/blog') ||
                (item.key === 'support' && (pathname === '/support-us' || pathname === '/support')) ||
                (item.key === 'contact' && (pathname === '/contact-us' || pathname === '/contact'));
              return (
                <div key={item.key} className="px-0.5 xl:px-1 py-1 flex items-center">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-0.5 xl:gap-1 px-1.5 xl:px-3 py-2 transition ${
                      isActive
                        ? 'bg-[#F26522] text-white rounded-full shadow-sm'
                        : 'hover:bg-[#14447A] rounded-md'
                    }`}
                  >
                    {item.isHome && <Home className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white shrink-0" />}
                    <span
                      className={`text-[11px] xl:text-[13px] font-bold text-white whitespace-nowrap ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(item.en, item.hi)}
                    </span>
                    {item.chevron && (
                      <ChevronDown
                        className={`w-3 h-3 xl:w-3.5 xl:h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-sky-200'}`}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          <Link
            href="/contact-us"
            title="+91 62669 09267"
            aria-label={bi('Contact Us', 'संपर्क करें')}
            className="p-2 text-white hover:text-[#FACC15] transition shrink-0"
          >
            <Phone className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B2C52] text-white border-t border-white/15">
          <div className="sm:hidden px-4 pt-3 grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[#14447A] border border-white/15 text-white text-xs font-bold"
            >
              <User className="w-3.5 h-3.5" />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>{bi('Login', 'लॉगिन')}</span>
            </Link>
            <Link
              href="/registration"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[#F26522] text-white text-xs font-bold"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>{bi('Register', 'पंजीकरण')}</span>
            </Link>
          </div>
          <nav className="px-4 py-3 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const isActive =
                (item.key === 'about' && pathname === '/about') ||
                (item.key === 'initiatives' && pathname === '/initiatives') ||
                (item.key === 'employment' && pathname === '/employment-portal') ||
                (item.key === 'registration' && pathname === '/registration') ||
                (item.key === 'blog' && pathname === '/blog') ||
                (item.key === 'support' && (pathname === '/support-us' || pathname === '/support')) ||
                (item.key === 'contact' && (pathname === '/contact-us' || pathname === '/contact'));
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded transition text-center ${
                    isActive
                      ? 'bg-[#F26522] text-white'
                      : 'bg-[#14447A] hover:bg-[#F26522]'
                  }`}
                >
                  <span className={`block text-xs font-bold ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                    {bi(item.en, item.hi)}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
