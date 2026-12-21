'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Home,
  Landmark,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const SCHEME_CATEGORIES = [
  { key: 'All', en: 'All Schemes', hi: 'सभी योजनाएँ', icon: Landmark, color: 'text-[#0B2C52]' },
  { key: 'Education', en: 'Education', hi: 'शिक्षा योजनाएँ', icon: GraduationCap, color: 'text-[#1D4ED8]' },
  { key: 'Employment', en: 'Employment', hi: 'रोजगार योजनाएँ', icon: Briefcase, color: 'text-[#EA580C]' },
  { key: 'Skill Development', en: 'Skill Development', hi: 'कौशल विकास', icon: Settings, color: 'text-[#16A34A]' },
  { key: 'Women Welfare', en: 'Women Welfare', hi: 'महिला कल्याण', icon: UserCheck, color: 'text-[#DB2777]' },
  { key: 'Rural Schemes', en: 'Rural & Entrepreneurship', hi: 'ग्रामीण व स्वरोजगार', icon: Home, color: 'text-[#D97706]' },
];

const STATES = [
  { value: 'All', en: 'All (Central & MP Govt)', hi: 'सभी (भारत व म.प्र. सरकार)' },
  { value: 'All India', en: 'Central Govt (India)', hi: 'भारत सरकार (केंद्र)' },
  { value: 'Madhya Pradesh', en: 'Madhya Pradesh Govt', hi: 'मध्य प्रदेश सरकार' },
];

function getSchemeStateLabel(stateVal, bi) {
  const match = STATES.find((st) => st.value === stateVal);
  if (match) return bi(match.en, match.hi);
  return stateVal || bi('Central Govt (India)', 'भारत सरकार (केंद्र)');
}

export default function GovernmentSchemesPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const loadSchemes = useCallback(async (overrideCat = null) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (stateFilter && stateFilter !== 'All') params.set('state', stateFilter);
      const effectiveCat = overrideCat !== null ? overrideCat : categoryFilter;
      if (effectiveCat && effectiveCat !== 'All') params.set('category', effectiveCat);

      const res = await fetch(`${API_BASE}/api/schemes?${params.toString()}`);
      const data = await res.json();
      setSchemes(Array.isArray(data?.schemes) ? data.schemes : []);
    } catch {
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  }, [q, stateFilter, categoryFilter]);

  useEffect(() => {
    loadSchemes();
  }, [loadSchemes]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadSchemes();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#0B2C52] text-white">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-amber-200">
                <Landmark className="w-4 h-4 text-[#FACC15]" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {bi('Sarkari Yojana Sahayata Kendra', 'सरकारी योजना सहायता केंद्र')}
                </span>
              </div>
              <h1 className={`text-2xl sm:text-4xl font-black leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Government Welfare & Skill Schemes Directory', 'सरकारी रोजगार, शिक्षा एवं कल्याण योजनाएँ')}
              </h1>
              <p className={`text-xs sm:text-sm text-emerald-50 max-w-2xl leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Search Central Government (India) and Madhya Pradesh Government schemes for students, job seekers, women self-help groups, rural youth, and MSME entrepreneurs.',
                  'भारत सरकार एवं मध्य प्रदेश सरकार द्वारा संचालित शिक्षा, छात्रवृत्ति, कौशल प्रशिक्षण, रोजगार, महिला कल्याण व स्वरोजगार योजनाओं की सरल व सटीक जानकारी खोजें।'
                )}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/registration?type=Government%20Scheme"
                className={`inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Need Help Applying? (Form 15)', 'योजना आवेदन मार्गदर्शन लें (फॉर्म 15)')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white border-b border-slate-200">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F26522]">
                <Home className="w-3.5 h-3.5 text-[#0B2C52]" />
                <span className={isHi ? 'font-devanagari' : ''}>{bi('Home', 'मुखपृष्ठ')}</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className={`font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Government Schemes', 'सरकारी योजनाएँ')}
              </span>
            </div>
          </div>
        </section>

        {/* Search & Filter Card */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {SCHEME_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = categoryFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(cat.key);
                      loadSchemes(cat.key);
                    }}
                    className={`rounded-xl border p-3 text-center flex flex-col items-center justify-center transition ${
                      active
                        ? 'border-[#16A34A] bg-emerald-50 ring-2 ring-[#16A34A]/25'
                        : 'border-slate-200 bg-[#F8FAFC] hover:border-[#16A34A]'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-1 ${cat.color}`} />
                    <span className={`text-[11px] font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(cat.en, cat.hi)}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={bi('Search by scheme name, PMKVY, Mudra, Scholarship...', 'योजना का नाम या कीवर्ड खोजें (उदा. PMKVY, मुद्रा, छात्रवृत्ति)...')}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs outline-none focus:border-[#15803D]"
                />
              </div>
              <div className="md:col-span-3">
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 bg-white"
                >
                  {STATES.map((st) => (
                    <option key={st.value} value={st.value}>
                      {bi(st.en, st.hi)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-extrabold text-white"
                >
                  {bi('Search Schemes', 'खोजें')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQ('');
                    setStateFilter('All');
                    setCategoryFilter('All');
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  {bi('Reset', 'रीसेट')}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Results */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-52 rounded-xl bg-white border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : schemes.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-500">
              {bi('No schemes matched your filters.', 'चयनित फ़िल्टर के अनुसार कोई योजना नहीं मिली।')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {schemes.map((sc) => (
                <article
                  key={sc._id || sc.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3 hover:border-[#16A34A] transition"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10.5px] font-extrabold">
                        {sc.category}
                      </span>
                      <span className={`rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5 text-[10.5px] font-bold ${isHi ? 'font-devanagari' : ''}`}>
                        {getSchemeStateLabel(sc.state, bi)}
                      </span>
                    </div>

                    <h2 className={`text-sm sm:text-base font-black text-[#0B2C52] leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(sc.title, sc.titleHi || sc.title)}
                    </h2>
                    {sc.ministry && (
                      <p className="text-[11px] font-bold text-[#F26522] mt-1">{sc.ministry}</p>
                    )}

                    <p className={`mt-2 text-xs text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(sc.description, sc.descriptionHi || sc.description)}
                    </p>

                    {sc.benefits && (
                      <div className="mt-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-[11.5px] text-slate-700">
                        <strong className="text-[#0B2C52]">{bi('Key Benefits:', 'प्रमुख लाभ:')} </strong>
                        <span>{sc.benefits}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href="/registration?type=Government%20Scheme"
                      className={`text-xs font-extrabold text-[#F26522] hover:underline ${isHi ? 'font-devanagari' : ''}`}
                    >
                      {bi('Get Guidance', 'सहायता लें')} &rarr;
                    </Link>
                    {sc.officialLink && (
                      <a
                        href={sc.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] px-3 py-1.5 text-[11px] font-bold text-white"
                      >
                        <span>{bi('Official Portal', 'आधिकारिक पोर्टल')}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Awareness Disclaimer */}
          <div className="rounded-xl border border-amber-200 bg-[#FFF9E6] p-4 flex items-start gap-3 text-xs text-slate-700">
            <ShieldCheck className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
            <p className={isHi ? 'font-devanagari' : ''}>
              {bi(
                'Future Forge Foundation is an independent citizen-guidance NGO. Please verify final eligibility criteria and submit applications directly through official government .gov.in portals.',
                'फ्यूचर फोर्ज फाउंडेशन एक गैर-सरकारी जन-जागरूकता पहल है। अंतिम पात्रता व आवेदन हेतु संबंधित आधिकारिक सरकारी (.gov.in) पोर्टल की जाँच अवश्य करें।'
              )}
            </p>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
