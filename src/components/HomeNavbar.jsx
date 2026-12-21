'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Heart,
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
  {
    key: 'home',
    en: 'Home',
    hi: 'मुखपृष्ठ',
    href: '/',
    isHome: true,
    chevron: true,
    subLinks: [
      { en: 'Key Initiatives', hi: 'प्रमुख पहलें', href: '/#initiatives' },
      { en: 'Govt Schemes', hi: 'सरकारी योजनाएँ', href: '/#schemes' },
    ],
  },
  {
    key: 'about',
    en: 'About Us',
    hi: 'हमारे बारे में',
    href: '/about',
    chevron: true,
    subLinks: [
      { en: 'Who We Are', hi: 'हम कौन हैं', href: '/about#who-we-are' },
      { en: 'Vision & Mission', hi: 'विज़न व मिशन', href: '/about#vision-mission' },
      { en: 'Vision 2047 Objectives', hi: 'विज़न 2047 लक्ष्य', href: '/about#vision-2047' },
    ],
  },
  {
    key: 'initiatives',
    en: 'Our Initiatives',
    hi: 'हमारी पहलें',
    href: '/initiatives',
    chevron: true,
    subLinks: [
      { en: 'Our Key Programs', hi: 'हमारे प्रमुख कार्यक्रम', href: '/initiatives#programs-grid' },
      { en: 'Featured Campaigns', hi: 'विशेष अभियान', href: '/initiatives#featured-campaigns' },
    ],
  },
  {
    key: 'employment',
    en: 'Employment Portal',
    hi: 'रोजगार पोर्टल',
    href: '/employment-portal',
    chevron: true,
    subLinks: [
      { en: 'Find Jobs', hi: 'नौकरी खोजें', href: '/employment-portal' },
      { en: 'Post Jobs (Form 05)', hi: 'नौकरी पोस्ट करें', href: '/registration?type=Job%20Vacancy#public-registration-form' },
    ],
  },
  {
    key: 'registration',
    en: 'Registration',
    hi: 'पंजीकरण',
    href: '/registration',
    chevron: true,
    subLinks: [
      { en: 'Student Registration', hi: 'विद्यार्थी पंजीकरण', href: '/registration?type=Student#public-registration-form' },
      { en: 'Volunteer Registration', hi: 'स्वयंसेवक पंजीकरण', href: '/registration?type=Volunteer#public-registration-form' },
      { en: 'Job Seeker Registration', hi: 'रोजगार इच्छुक पंजीकरण', href: '/registration?type=Job%20Seeker#public-registration-form' },
      { en: 'All 20 Registration Forms', hi: 'सभी 20 पंजीकरण फॉर्म', href: '/registration#registration-options' },
    ],
  },
  {
    key: 'join',
    en: 'Join Us',
    hi: 'हमसे जुड़ें',
    href: '/join-us',
    chevron: true,
    subLinks: [
      { en: 'Become a Member', hi: 'सदस्य बनें', href: '/registration?type=Member#public-registration-form' },
      { en: 'Become a Volunteer', hi: 'स्वयंसेवक बनें', href: '/registration?type=Volunteer#public-registration-form' },
      { en: 'Become a Mentor', hi: 'मेंटर बनें', href: '/registration?type=Mentor#public-registration-form' },
      { en: 'Village Representative', hi: 'ग्राम प्रतिनिधि', href: '/registration?type=Village%20Representative#public-registration-form' },
    ],
  },
  {
    key: 'schemes',
    en: 'Government Schemes',
    hi: 'सरकारी योजनाएँ',
    href: '/government-schemes',
    chevron: true,
    subLinks: [
      { en: 'Scheme Information Finder', hi: 'सरकारी योजना सूची', href: '/government-schemes' },
      { en: 'Request Scheme Help', hi: 'योजना सहायता अनुरोध', href: '/registration?type=Government%20Scheme#public-registration-form' },
    ],
  },
  {
    key: 'blog',
    en: 'Blog',
    hi: 'ब्लॉग',
    href: '/blog',
    chevron: true,
    subLinks: [
      { en: 'All Knowledge Articles', hi: 'सभी ब्लॉग लेख', href: '/blog#blog-categories' },
    ],
  },
  {
    key: 'media',
    en: 'Media Centre',
    hi: 'मीडिया केंद्र',
    href: '/media-centre',
    chevron: true,
    alignRight: true,
    subLinks: [
      { en: 'Photo Gallery', hi: 'फ़ोटो गैलरी', href: '/media-centre?tab=Photo#media-gallery' },
      { en: 'Video Gallery', hi: 'वीडियो गैलरी', href: '/media-centre?tab=Video#media-gallery' },
      { en: 'Latest News & Press', hi: 'ताज़ा समाचार व प्रेस कवरेज', href: '/media-centre?tab=News#media-gallery' },
      { en: 'Events & Activities', hi: 'कार्यक्रम एवं गतिविधियाँ', href: '/media-centre#events-section' },
    ],
  },
  {
    key: 'support',
    en: 'Support Us',
    hi: 'हमारा समर्थन करें',
    href: '/support-us',
    chevron: true,
    alignRight: true,
    subLinks: [
      { en: 'Donate & Support', hi: 'सहयोग एवं दान', href: '/support-us?action=donate' },
      { en: 'CSR Collaborations', hi: 'CSR साझेदारी', href: '/support-us?action=csr' },
      { en: 'Institutional Partnerships', hi: 'संस्थागत साझेदारी', href: '/registration?type=Partnership' },
    ],
  },
  {
    key: 'contact',
    en: 'Contact Us',
    hi: 'संपर्क करें',
    href: '/contact-us',
    chevron: true,
    alignRight: true,
    subLinks: [
      { en: 'Office & Helpdesk Details', hi: 'कार्यालय संपर्क विवरण', href: '/contact-us#contact-details' },
      { en: 'Submit Enquiry Form', hi: 'पूछताछ संदेश भेजें', href: '/contact-us#contact-form' },
    ],
  },
];

const isNavActive = (key, pathname) =>
  (key === 'home' && pathname === '/') ||
  (key === 'about' && pathname === '/about') ||
  (key === 'initiatives' && pathname === '/initiatives') ||
  (key === 'employment' && pathname === '/employment-portal') ||
  (key === 'registration' && pathname === '/registration') ||
  (key === 'join' && pathname === '/join-us') ||
  (key === 'schemes' && pathname === '/government-schemes') ||
  (key === 'blog' && (pathname === '/blog' || pathname?.startsWith('/blog/'))) ||
  (key === 'media' && pathname === '/media-centre') ||
  (key === 'support' && (pathname === '/support-us' || pathname === '/support')) ||
  (key === 'contact' && (pathname === '/contact-us' || pathname === '/contact'));

const HOVER_NAV_DELAY_MS = 350;

export default function HomeNavbar() {
  const { lang, setLang, bi } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [hoverPendingKey, setHoverPendingKey] = useState(null);
  const hoverTimerRef = useRef(null);

  const cancelHoverNav = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoverPendingKey(null);
  }, []);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const ua = navigator.userAgent || '';
    const mobileHint = navigator.userAgentData?.mobile === true;
    setIsMobileDevice(mobileHint || /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(ua));
  }, []);

  useEffect(() => {
    cancelHoverNav();
  }, [pathname, cancelHoverNav]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return undefined;
    const prefetchNav = () => {
      NAV_LINKS.forEach((item) => {
        router.prefetch(item.href);
      });
    };
    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetchNav, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(prefetchNav, 250);
    return () => window.clearTimeout(timer);
  }, [router]);

  const handleTabPointerEnter = useCallback(
    (e, item) => {
      router.prefetch(item.href);
      if (e.pointerType !== 'mouse' || pathname === item.href) return;
      cancelHoverNav();
      setHoverPendingKey(item.key);
      hoverTimerRef.current = window.setTimeout(() => {
        hoverTimerRef.current = null;
        setHoverPendingKey(null);
        router.push(item.href);
      }, HOVER_NAV_DELAY_MS);
    },
    [cancelHoverNav, pathname, router]
  );

  const handleSubLinkPointerEnter = useCallback(
    (href) => {
      cancelHoverNav();
      const basePath = href.split('#')[0].split('?')[0] || '/';
      router.prefetch(basePath);
    },
    [cancelHoverNav, router]
  );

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
              className={`text-[#B91C1C] font-extrabold text-sm lg:text-base xl:text-[18px] tracking-wide text-center leading-tight ${
                lang === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {bi('An Initiative by Shri Hariom Varma Ji', 'श्री हरिओम वर्मा जी की पहल')}
            </span>
          </div>

          {/* Right: Theme Toggle, Language Toggle, Donate Now Button, Login Button, Register Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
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

            <Link
              href="/support-us?action=donate"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] hover:from-[#15803D] hover:to-[#166534] text-white text-xs sm:text-[13px] font-bold shadow-sm whitespace-nowrap transition shrink-0"
            >
              <Heart className="w-4 h-4 shrink-0 fill-[#EF4444] text-white" strokeWidth={2} />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>
                {bi('Donate Us', 'दान करें')}
              </span>
            </Link>

            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#0F3D6E] hover:bg-[#0B2C52] text-white text-xs sm:text-[13px] font-bold shadow-sm whitespace-nowrap transition shrink-0"
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>{bi('Login', 'लॉगिन')}</span>
            </Link>

            <Link
              href="/registration"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#F26522] hover:bg-[#D95416] text-white text-xs sm:text-[13px] font-bold shadow-sm whitespace-nowrap transition shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5 shrink-0" />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>{bi('Register', 'पंजीकरण')}</span>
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
        <div className="max-w-[1360px] mx-auto px-3 xl:pl-[122px] hidden lg:flex items-center justify-between gap-1">
          <nav className="flex items-center divide-x divide-white/10" aria-label={bi('Main navigation', 'मुख्य नेविगेशन')}>
            {NAV_LINKS.map((item) => {
              const isActive = isNavActive(item.key, pathname);
              const isHoverPending = hoverPendingKey === item.key && !isActive;
              return (
                <div key={item.key} className="group relative px-0.5 py-1 flex items-center">
                  <Link
                    href={item.href}
                    onPointerEnter={(e) => handleTabPointerEnter(e, item)}
                    onPointerLeave={cancelHoverNav}
                    onClick={cancelHoverNav}
                    className={`relative overflow-hidden flex items-center gap-0.5 xl:gap-1 px-1.5 xl:px-2 py-2 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#F26522] text-white rounded-full shadow-sm'
                        : 'hover:bg-[#14447A] rounded-md'
                    }`}
                  >
                    {item.isHome && <Home className="w-3.5 h-3.5 text-white shrink-0" />}
                    <span
                      className={`text-[10.5px] xl:text-[11.5px] 2xl:text-[12.5px] font-bold text-white whitespace-nowrap ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(item.en, item.hi)}
                    </span>
                    {item.chevron && (
                      <ChevronDown
                        className={`w-3 h-3 shrink-0 transition-transform duration-200 group-hover:rotate-180 ${
                          isActive ? 'text-white' : 'text-sky-200'
                        }`}
                      />
                    )}
                    {isHoverPending && (
                      <span
                        aria-hidden="true"
                        className="ff-nav-dwell-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#FACC15]"
                        style={{ animationDuration: `${HOVER_NAV_DELAY_MS}ms` }}
                      />
                    )}
                  </Link>

                  {Array.isArray(item.subLinks) && item.subLinks.length > 0 && (
                    <div
                      onPointerEnter={cancelHoverNav}
                      className={`invisible opacity-0 pointer-events-none translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 transition-all duration-200 ease-out absolute top-full ${
                        item.alignRight ? 'right-0' : 'left-0'
                      } pt-1 z-50 min-w-[210px]`}
                    >
                      <div className="rounded-xl border border-slate-200 bg-white text-[#0B2C52] shadow-xl py-1.5 overflow-hidden">
                        {item.subLinks.map((sub) => (
                          <Link
                            key={sub.href + sub.en}
                            href={sub.href}
                            onPointerEnter={() => handleSubLinkPointerEnter(sub.href)}
                            onClick={cancelHoverNav}
                            className={`block px-3.5 py-2 text-xs font-bold hover:bg-[#FFF7ED] hover:text-[#F26522] transition-colors duration-150 ${
                              lang === 'hi' ? 'font-devanagari' : ''
                            }`}
                          >
                            {bi(sub.en, sub.hi)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <a
            href={isMobileDevice ? 'tel:+916266909267' : 'https://wa.me/916266909267'}
            target={isMobileDevice ? undefined : '_blank'}
            rel={isMobileDevice ? undefined : 'noopener noreferrer'}
            title={
              isMobileDevice
                ? bi('Call +91 62669 09267', '+91 62669 09267 पर कॉल करें')
                : bi('Chat on WhatsApp (+91 62669 09267)', 'WhatsApp पर संपर्क करें (+91 62669 09267)')
            }
            aria-label={
              isMobileDevice
                ? bi('Call +91 62669 09267', '+91 62669 09267 पर कॉल करें')
                : bi('WhatsApp +91 62669 09267', 'WhatsApp +91 62669 09267')
            }
            className="p-2 text-white hover:text-[#FACC15] transition shrink-0"
          >
            <Phone className="w-5 h-5" />
          </a>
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
            <Link
              href="/support-us?action=donate"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] hover:from-[#15803D] hover:to-[#166534] text-white text-xs font-bold shadow-sm transition"
            >
              <Heart className="w-4 h-4 shrink-0 fill-[#EF4444] text-white" strokeWidth={2} />
              <span className={lang === 'hi' ? 'font-devanagari' : ''}>{bi('Donate Us', 'दान करें')}</span>
            </Link>
          </div>
          <nav className="px-4 py-3 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = isNavActive(item.key, pathname);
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
