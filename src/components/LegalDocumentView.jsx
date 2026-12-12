'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ChevronRight, ShieldCheck, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

export default function LegalDocumentView({
  icon: Icon = ShieldCheck,
  titleEn,
  titleHi,
  subtitleEn,
  subtitleHi,
  effectiveDateEn,
  effectiveDateHi,
  sections = [],
}) {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#0F3D6E] text-white py-9 px-4 border-b border-white/10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-200 mb-3">
              <Icon className="w-4 h-4 text-[#F26522]" />
              <span className={isHi ? 'font-devanagari' : ''}>
                {bi('Future Forge Foundation — Official Policy', 'फ्यूचर फोर्ज फाउंडेशन — आधिकारिक नीति')}
              </span>
            </div>
            <h1 className={`text-2xl sm:text-4xl font-black leading-tight ${isHi ? 'font-devanagari' : ''}`}>
              {bi(titleEn, titleHi)}
            </h1>
            <p className={`mt-2 text-xs sm:text-sm text-sky-100 max-w-3xl leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
              {bi(subtitleEn, subtitleHi)}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] text-amber-200 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span className={isHi ? 'font-devanagari' : ''}>
                {bi(effectiveDateEn, effectiveDateHi)}
              </span>
            </div>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F26522]">
              <Home className="w-3.5 h-3.5 text-[#0B2C52]" />
              <span className={isHi ? 'font-devanagari' : ''}>{bi('Home', 'मुखपृष्ठ')}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className={`font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {bi(titleEn, titleHi)}
            </span>
          </div>
        </div>

        {/* Content */}
        <section className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Quick TOC & Official Links */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className={`text-sm font-black text-[#0B2C52] border-b border-slate-100 pb-2 mb-3 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Sections Covered', 'प्रमुख बिंदु')}
              </h2>
              <ul className="space-y-2 text-xs">
                {sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className={`flex items-start gap-2 text-slate-600 hover:text-[#F26522] font-semibold transition ${isHi ? 'font-devanagari' : ''}`}
                    >
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-[#0B2C52] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{bi(sec.titleEn, sec.titleHi)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5 text-xs">
              <h3 className={`text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Legal & Policy Pages', 'अन्य कानूनी पृष्ठ')}
              </h3>
              <div className="flex flex-col gap-1.5 font-semibold text-[#0F3D6E]">
                <Link href="/privacy-policy" className="hover:text-[#F26522]">
                  &bull; {bi('Privacy Policy', 'गोपनीयता नीति')}
                </Link>
                <Link href="/terms-and-conditions" className="hover:text-[#F26522]">
                  &bull; {bi('Terms & Conditions', 'नियम एवं शर्तें')}
                </Link>
                <Link href="/disclaimer" className="hover:text-[#F26522]">
                  &bull; {bi('Disclaimer', 'अस्वीकरण')}
                </Link>
                <Link href="/contact-us" className="hover:text-[#F26522]">
                  &bull; {bi('Contact Grievance Desk', 'शिकायत एवं संपर्क प्रकोष्ठ')}
                </Link>
              </div>
            </div>
          </aside>

          {/* Clauses */}
          <div className="lg:col-span-8 space-y-4">
            {sections.map((sec, idx) => (
              <article
                id={sec.id}
                key={sec.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm scroll-mt-24"
              >
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] mb-2.5 flex items-center gap-2 ${isHi ? 'font-devanagari' : ''}`}>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#F26522] text-white text-xs font-extrabold shrink-0">
                    {idx + 1}
                  </span>
                  <span>{bi(sec.titleEn, sec.titleHi)}</span>
                </h2>
                <div className={`space-y-2.5 text-xs sm:text-[13.5px] text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {(isHi ? sec.paragraphsHi : sec.paragraphsEn).map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </article>
            ))}

            {/* Official Office Contact Block */}
            <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
              <h3 className={`text-sm font-black text-[#0B2C52] mb-2 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Grievance & Official Contact', 'शिकायत निवारण एवं आधिकारिक संपर्क')}
              </h3>
              <div className="space-y-1.5 text-xs text-slate-700">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {bi(
                      'Ward 12, Chand Road, In front of Shriram Engineering, Chourai, Dist. Chhindwara, Madhya Pradesh, 489115',
                      'वार्ड 12, चाँद रोड, श्रीराम इंजीनियरिंग के सामने, चौरई, जिला छिंदवाड़ा, मध्य प्रदेश - 489115'
                    )}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>+91 62669 09267</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>hariom@futureforge.in</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
