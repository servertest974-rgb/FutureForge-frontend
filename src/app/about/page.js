'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Briefcase,
  Settings,
  Users,
  Home,
  HeartPulse,
  Sprout,
  Scale,
  BookOpen,
  Eye,
  Target,
  CheckCircle2,
  Gem,
  HeartHandshake,
  Award,
  Lightbulb,
  Leaf,
  Flag,
  Laptop,
  BarChart3,
  Rocket,
  Heart,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const TEN_PILLARS = [
  { en: 'Education', hi: 'शिक्षा', icon: GraduationCap, color: 'text-[#0B2C52]' },
  { en: 'Employment', hi: 'रोज़गार', icon: Briefcase, color: 'text-[#D97706]' },
  { en: 'Skill Development', hi: 'कौशल विकास', icon: Settings, color: 'text-[#F59E0B]' },
  { en: 'Digital Empowerment', hi: 'डिजिटल सशक्तिकरण', icon: Laptop, color: 'text-[#0284C7]' },
  { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', icon: Users, color: 'text-[#DB2777]' },
  { en: 'Rural Development', hi: 'ग्रामीण विकास', icon: Home, color: 'text-[#D97706]' },
  { en: 'Health', hi: 'स्वास्थ्य', icon: HeartPulse, color: 'text-[#DC2626]' },
  { en: 'Entrepreneurship', hi: 'उद्यमिता', icon: Sprout, color: 'text-[#16A34A]' },
  { en: 'Legal Awareness', hi: 'कानूनी जागरूकता', icon: Scale, color: 'text-[#D97706]' },
  { en: 'Youth Development', hi: 'युवा विकास', icon: Users, color: 'text-[#6D28D9]' },
];

const MISSION_BULLETS = [
  {
    en: 'Connect youth with quality education and career guidance.',
    hi: 'युवाओं को शिक्षा एवं करियर मार्गदर्शन से जोड़ना।',
  },
  {
    en: 'Provide employment opportunities & job awareness to unemployed youth.',
    hi: 'बेरोजगार युवाओं को रोजगार संबंधी अवसरों की जानकारी प्रदान करना।',
  },
  {
    en: 'Promote skill development and digital literacy across communities.',
    hi: 'कौशल विकास एवं डिजिटल साक्षरता को प्रोत्साहित करना।',
  },
  {
    en: 'Advance women entrepreneurship and economic self-reliance.',
    hi: 'महिला उद्यमिता एवं आर्थिक आत्मनिर्भरता को बढ़ावा देना।',
  },
  {
    en: 'Strengthen rural development and community participation.',
    hi: 'ग्रामीण विकास एवं जनभागीदारी को मजबूत करना।',
  },
  {
    en: 'Promote social awareness and grassroots youth leadership.',
    hi: 'सामाजिक जागरूकता और युवा नेतृत्व को प्रोत्साहित करना।',
  },
];

const CORE_VALUES = [
  {
    en: 'Inclusion',
    hi: 'समावेशिता',
    icon: Users,
    iconColor: 'text-[#6D28D9]',
    bg: 'bg-[#F5F3FF] border-purple-200/80',
  },
  {
    en: 'Empowerment',
    hi: 'सशक्तिकरण',
    icon: Sprout,
    iconColor: 'text-[#16A34A]',
    bg: 'bg-[#ECFDF5] border-emerald-200/80',
  },
  {
    en: 'Integrity',
    hi: 'ईमानदारी',
    icon: HeartHandshake,
    iconColor: 'text-[#D97706]',
    bg: 'bg-[#FFFBEB] border-amber-200/80',
  },
  {
    en: 'Excellence',
    hi: 'गुणवत्ता',
    icon: Award,
    iconColor: 'text-[#EA580C]',
    bg: 'bg-[#FFF7ED] border-orange-200/80',
  },
  {
    en: 'Innovation',
    hi: 'नवाचार',
    icon: Lightbulb,
    iconColor: 'text-[#EAB308]',
    bg: 'bg-[#FEFCE8] border-yellow-200/80',
  },
  {
    en: 'Community Participation',
    hi: 'सामुदायिक सहभागिता',
    icon: Users,
    iconColor: 'text-[#9D174D]',
    bg: 'bg-[#FDF2F8] border-pink-200/80',
  },
  {
    en: 'Sustainability',
    hi: 'सतत विकास',
    icon: Leaf,
    iconColor: 'text-[#15803D]',
    bg: 'bg-[#F0FDF4] border-green-200/80',
  },
];

const JOURNEY_STEPS = [
  {
    yearEn: '2018',
    yearHi: '2018',
    titleEn: 'Begun with Vision',
    titleHi: 'विचार से शुरुआत',
    descEn: 'Laid the foundation with a firm commitment to grassroots social impact.',
    descHi: 'सोशल इम्पैक्ट के संकल्प के साथ नींव रखी गई।',
    icon: Sprout,
    badgeBg: 'bg-[#16A34A]',
  },
  {
    yearEn: '2019–2020',
    yearHi: '2019–2020',
    titleEn: 'First Initiatives',
    titleHi: 'पहली पहल',
    descEn: 'Started community programs in education, skills, and youth mentoring.',
    descHi: 'शिक्षा, कौशल और युवा मार्गदर्शन के कार्यक्रम प्रारंभ।',
    icon: BookOpen,
    badgeBg: 'bg-[#1D4ED8]',
  },
  {
    yearEn: '2021–2022',
    yearHi: '2021–2022',
    titleEn: 'Expansion',
    titleHi: 'विस्तार',
    descEn: 'Focused deeply on women empowerment and rural community upliftment.',
    descHi: 'महिला सशक्तिकरण और ग्रामीण विकास पर विशेष फोकस।',
    icon: Users,
    badgeBg: 'bg-[#DB2777]',
  },
  {
    yearEn: '2023',
    yearHi: '2023',
    titleEn: 'Digital Outreach',
    titleHi: 'डिजिटल पहुँच',
    descEn: 'Expanded employment portal, registrations, and training programs online.',
    descHi: 'रोजगार पोर्टल, पंजीकरण और कौशल कार्यक्रमों का डिजिटल विस्तार।',
    icon: Laptop,
    badgeBg: 'bg-[#7C3AED]',
  },
  {
    yearEn: '2024',
    yearHi: '2024',
    titleEn: 'Community Impact',
    titleHi: 'समुदाय पर प्रभाव',
    descEn: 'Operated programs across states, empowering thousands of beneficiaries.',
    descHi: 'कई राज्यों में कार्यक्रम संचालन, हजारों लाभार्थी जुड़े।',
    icon: BarChart3,
    badgeBg: 'bg-[#15803D]',
  },
  {
    yearEn: '2025 & Beyond',
    yearHi: '2025 और आगे',
    titleEn: 'Greater Goal',
    titleHi: 'बड़ा लक्ष्य',
    descEn: 'Scaling access to jobs, entrepreneurship, and sustainable development.',
    descHi: 'अधिक लोगों तक पहुँच, रोजगार, उद्यमिता और सतत विकास का विस्तार।',
    icon: Rocket,
    badgeBg: 'bg-[#F26522]',
  },
];

const CORE_TEAM = [
  {
    img: '/assets/founder-hariom3.png',
    nameEn: 'Hariom Varma',
    nameHi: 'हरिओम वर्मा',
    roleEn: 'Founder',
    roleHi: 'संस्थापक',
  },
  {
    img: '/assets/team-ritika.jpg',
    nameEn: 'Ritika Sharma',
    nameHi: 'रितिका शर्मा',
    roleEn: 'Co-Founder & Director',
    roleHi: 'सह-संस्थापक एवं निदेशक',
  },
  {
    img: '/assets/team-amit.jpg',
    nameEn: 'Amit Tiwari',
    nameHi: 'अमित तिवारी',
    roleEn: 'Program Director',
    roleHi: 'कार्यक्रम निदेशक',
  },
  {
    img: '/assets/team-neha.jpg',
    nameEn: 'Neha Singh',
    nameHi: 'नेहा सिंह',
    roleEn: 'Head - Women Empowerment',
    roleHi: 'महिला सशक्तिकरण प्रमुख',
  },
  {
    img: '/assets/team-sandeep.jpg',
    nameEn: 'Sandeep Yadav',
    nameHi: 'संदीप यादव',
    roleEn: 'Head - Skill & Employment',
    roleHi: 'कौशल एवं रोजगार प्रमुख',
  },
];

const STRATEGIC_GOALS = [
  {
    statEn: '50,000+',
    statHi: '50,000+',
    labelEn: 'Youth supported with skills & employment',
    labelHi: 'युवाओं को कौशल एवं रोजगार सहायता',
    icon: GraduationCap,
    color: 'text-[#6D28D9]',
    bg: 'bg-[#F5F3FF]',
  },
  {
    statEn: '25,000+',
    statHi: '25,000+',
    labelEn: 'Women economically empowered',
    labelHi: 'महिलाओं का आर्थिक सशक्तिकरण',
    icon: Users,
    color: 'text-[#DB2777]',
    bg: 'bg-[#FDF2F8]',
  },
  {
    statEn: '1,000+',
    statHi: '1,000+',
    labelEn: 'Village community initiatives',
    labelHi: 'गाँवों में सामुदायिक विकास पहल',
    icon: Sprout,
    color: 'text-[#16A34A]',
    bg: 'bg-[#ECFDF5]',
  },
  {
    statEn: '10,000+',
    statHi: '10,000+',
    labelEn: 'Education & mentoring beneficiaries',
    labelHi: 'शिक्षा एवं मार्गदर्शन लाभार्थी',
    icon: BarChart3,
    color: 'text-[#D97706]',
    bg: 'bg-[#FFFBEB]',
  },
  {
    statEn: '5,000+',
    statHi: '5,000+',
    labelEn: 'New entrepreneurs & self-employment',
    labelHi: 'नए उद्यमी एवं स्वरोजगार सहयोग',
    icon: HeartHandshake,
    color: 'text-[#EA580C]',
    bg: 'bg-[#FFF7ED]',
  },
  {
    statEn: 'SDG Aligned',
    statHi: 'सतत विकास',
    labelEn: 'Sustainable & inclusive growth roadmap',
    labelHi: 'सतत एवं समावेशी विकास (SDGs आधारित)',
    icon: Leaf,
    color: 'text-[#15803D]',
    bg: 'bg-[#F0FDF4]',
  },
];

export default function AboutPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const [founderQuote, setFounderQuote] = useState({ en: '', hi: '' });

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/site-settings`)
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.settings) return;
        setFounderQuote({
          en: data.settings.founderDeskQuoteEn || '',
          hi: data.settings.founderDeskQuoteHi || '',
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* 1. ABOUT US HERO BANNER + FOUNDER BADGE + OVERLAPPING 9-PILLAR STRIP */}
        <section className="relative pb-3">
          <div className="max-w-[1380px] mx-auto relative">
            <div className="relative lg:h-[365px] xl:h-[395px] bg-[#0B2C52] overflow-hidden shadow-md flex items-center">
              {/* Background Editorial Photograph */}
              <img
                src="/assets/about-hero.jpg"
                alt={bi(
                  'Hariom Varma with Youth and Rural Community',
                  'श्री हरिओम वर्मा जी युवाओं और ग्रामीण समुदाय के साथ'
                )}
                className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
              />

              {/* Smooth Deep Navy Left Readability Gradient — Ends Before Founder's Face */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(9, 34, 68, 0.96) 0%, rgba(9, 34, 68, 0.90) 23%, rgba(11, 44, 82, 0.35) 29%, rgba(16, 56, 104, 0) 34.5%)',
                }}
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(9, 34, 68, 0.90) 0%, rgba(11, 44, 82, 0.68) 65%, rgba(16, 56, 104, 0.28) 100%)',
                }}
              />

              {/* Left Copy Stack */}
              <div className="relative z-10 max-w-[465px] lg:max-w-[355px] xl:max-w-[455px] px-5 sm:px-8 lg:pl-8 xl:pl-10 py-8 lg:pb-12">
                <p
                  className={`text-xs sm:text-sm font-semibold text-sky-200 tracking-wide mb-1.5 ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('About Future Forge', 'फ्यूचर फोर्ज के बारे में')}
                </p>

                {isHi ? (
                  <h1 className="font-devanagari text-2xl sm:text-3xl lg:text-[23px] xl:text-[28px] font-black text-white leading-[1.24] drop-shadow">
                    <span className="block">समावेशी विकास, कौशल, शिक्षा और</span>
                    <span className="block">रोज़गार के माध्यम से आत्मनिर्भर</span>
                    <span className="block">
                      <span className="text-[#FACC15]">भारत</span> के निर्माण हेतु समर्पित संगठन
                    </span>
                  </h1>
                ) : (
                  <h1 className="text-2xl sm:text-[26px] lg:text-[22px] xl:text-[27px] font-black text-white leading-[1.22] drop-shadow">
                    <span className="block">A Dedicated Organization Building a</span>
                    <span className="block">
                      <span className="text-[#FACC15]">Self-Reliant India</span> Through
                    </span>
                    <span className="block">Skills, Education &amp; Employment</span>
                  </h1>
                )}

                <p
                  className={`mt-2.5 text-xs sm:text-[13px] text-slate-200 leading-relaxed max-w-[400px] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'A social-development foundation working to create opportunities, build skills and empower people, especially youth, women and rural communities.',
                    'एक सामाजिक विकास संगठन जो विशेष रूप से युवाओं, महिलाओं और ग्रामीण समुदायों के लिए अवसर सृजन, कौशल विकास और सशक्तिकरण हेतु निरंतर कार्य कर रहा है।'
                  )}
                </p>

                {/* Painted Saffron-Orange Brush Banner */}
                <div className="relative inline-block mt-3.5 px-5 sm:px-6 py-2 drop-shadow-xl max-w-full">
                  <svg
                    viewBox="0 0 460 72"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="aboutBrush" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#EA580C" />
                        <stop offset="55%" stopColor="#F26522" />
                        <stop offset="100%" stopColor="#FB923C" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M14,8 L444,4 C456,16 448,28 458,40 C446,52 454,62 440,68 L6,66 C14,50 2,36 12,24 C4,16 8,10 14,8 Z"
                      fill="url(#aboutBrush)"
                    />
                  </svg>
                  <span
                    className={`relative z-10 text-white font-black block text-center leading-snug sm:whitespace-nowrap ${
                      isHi
                        ? 'font-devanagari text-sm sm:text-base xl:text-[18px]'
                        : 'text-xs sm:text-sm xl:text-[16.5px]'
                    }`}
                  >
                    {bi(
                      'Empowered Society, Skilled Citizens, Prosperous India',
                      'लक्षित समाज, सशक्त नागरिक, समृद्ध भारत'
                    )}
                  </span>
                </div>
              </div>

              {/* Floating Warm Cream/Gold Founder Plaque over Lower Center */}
              <div className="hidden md:block absolute bottom-10 lg:bottom-11 left-[42%] xl:left-[44%] z-10 -rotate-[2deg]">
                <div className="bg-gradient-to-r from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] border border-amber-300/90 rounded-lg px-4 py-1.5 shadow-lg">
                  <p
                    className={`text-sm xl:text-[15px] font-black text-[#0B2C52] leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Hariom Varma', 'हरिओम वर्मा')}
                  </p>
                  <p
                    className={`text-[10px] xl:text-[10.5px] font-bold text-[#0B2C52]/90 leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Founder', 'संस्थापक')}
                  </p>
                  <p
                    className={`text-[10px] font-extrabold text-[#B45309] leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Future Forge', 'फ्यूचर फोर्ज')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 10-Pillar Bar */}
          <div className="mt-3 lg:-mt-7 relative z-20 max-w-[1290px] mx-auto px-4">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
              {TEN_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.en}
                    href="/initiatives"
                    className="px-2 py-3 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition"
                  >
                    <Icon className={`w-6 h-6 mb-1 ${item.color}`} />
                    <span
                      className={`text-[11px] font-extrabold text-[#0B2C52] leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(item.en, item.hi)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. FOUNDER'S MESSAGE (5 COLS) + ABOUT US & CAMPUS PHOTO (7 COLS) */}
        <section id="about-founder" className="max-w-7xl mx-auto px-4 pt-3 pb-4 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left Card: About the Founder & Founder's Message */}
            <div className="lg:col-span-5 bg-[#FFFDF9] rounded-xl border border-amber-200/80 shadow-sm p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-amber-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-md bg-orange-100 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4 text-[#F26522]" />
                  </div>
                  <h2
                    className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi("About the Founder & Message", 'संस्थापक परिचय एवं संदेश')}
                  </h2>
                </div>
              </div>

              <p
                className={`mt-2.5 text-[11.5px] font-semibold text-[#0F3D6E] bg-amber-50/90 border border-amber-200/70 rounded-lg px-3 py-2 leading-relaxed ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Initiated by Shri Hariom Verma Ji keeping regional challenges in youth education, unemployment, skill gaps, and livelihoods at heart—connecting local talent to guidance and self-reliance.',
                  'श्री हरिओम वर्मा जी द्वारा क्षेत्र के युवाओं की शिक्षा, बेरोजगारी, कौशल विकास और रोजगार से जुड़ी चुनौतियों को ध्यान में रखते हुए Future Forge Foundation की पहल शुरू की गई है।'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-3.5 flex-1">
                <div className="sm:col-span-5">
                  <div className="aspect-[4/4.6] rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-white">
                    <img
                      src="/assets/founder-hariom3.png"
                      alt={bi('Hariom Varma', 'हरिओम वर्मा')}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 relative space-y-2">
                  <p
                    className={`text-xs text-slate-700 leading-relaxed ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span className="inline-block text-[#F26522] font-serif font-black text-2xl leading-[0] align-[-5px] mr-1">
                      &ldquo;
                    </span>
                    {bi(
                      'I firmly believe that there is no shortage of talent in our region. What is missing is the right direction, meaningful opportunities, and a trustworthy platform. Future Forge Foundation is an effort to become that very bridge of trust and opportunity.',
                      'मेरा विश्वास है कि हमारे क्षेत्र में प्रतिभाओं की कोई कमी नहीं है, कमी है तो केवल सही दिशा, अवसर और एक ऐसे मंच की जो उन पर विश्वास कर सके। Future Forge Foundation उसी विश्वास और अवसर का नाम है।'
                    )}
                  </p>
                  <p
                    className={`text-xs text-slate-700 leading-relaxed ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi(
                      founderQuote.en ||
                        'With this conviction, Future Forge works tirelessly to help youth, women, and underserved groups become self-reliant with dignified opportunities.',
                      founderQuote.hi ||
                        'फ्यूचर फोर्ज इसी सोच के साथ युवाओं, महिलाओं और वंचित वर्गों को आत्मनिर्भर बनाने और उन्हें सम्मानजनक अवसर देने के लिए निरंतर कार्य कर रहा है।'
                    )}
                    <span className="inline-block text-[#F26522] font-serif font-black text-2xl leading-[0] align-[-6px] ml-1">
                      &rdquo;
                    </span>
                  </p>
                  <div className="pt-1">
                    <p
                      className={`text-xs font-black text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      &mdash; {bi('Hariom Varma', 'हरिओम वर्मा')}
                    </p>
                    <p
                      className={`text-[10.5px] font-bold text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Founder – Future Forge Foundation', 'संस्थापक – फ्यूचर फोर्ज फाउंडेशन')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Who We Are Overview + Modern Campus Photo */}
            <div id="who-we-are" className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between scroll-mt-24">
              <div className="px-4 sm:px-5 pt-4 pb-2.5 flex items-center gap-2 border-b border-slate-100">
                <div className="w-7 h-7 rounded-md bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-[#0284C7]" />
                </div>
                <h2
                  className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Who We Are', 'हम कौन हैं — हमारे बारे में')}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch flex-1">
                <div
                  className={`md:col-span-7 p-4 sm:p-5 flex flex-col justify-center space-y-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <p>
                    {bi(
                      'Future Forge is a social-development non-profit organization established by Shri Hariom Varma Ji with the goal of bringing education, skill training, employment, women empowerment, and holistic community growth to underprivileged, rural, and opportunity-deprived sections of society.',
                      'फ्यूचर फोर्ज एक सामाजिक विकास संगठन (NGO) है, जिसकी स्थापना श्री हरिओम वर्मा जी द्वारा समाज के वंचित, ग्रामीण और अवसरों से वंचित वर्गों के लिए शिक्षा, कौशल विकास, रोजगार, महिला सशक्तिकरण और समग्र सामुदायिक विकास के उद्देश्य से की गई है।'
                    )}
                  </p>
                  <p>
                    {bi(
                      'Guided by the principles of skills, opportunity, and inclusivity, we work to build an empowered society where every person has the chance to grow, learn, earn, and live a life of dignity.',
                      'हम “कौशल, अवसर और समावेशिता” के माध्यम से ऐसा सक्षम समाज बनाने के लिए कार्यरत हैं, जहाँ हर व्यक्ति को अपनी क्षमता के अनुसार आगे बढ़ने, सीखने, काम पाने और सम्मानपूर्वक जीवन जीने का अवसर मिले।'
                    )}
                  </p>
                </div>

                <div className="md:col-span-5 relative min-h-[210px] overflow-hidden">
                  <img
                    src="/assets/about-campus.jpg"
                    alt={bi('Future Forge Campus', 'फ्यूचर फोर्ज परिसर')}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="hidden md:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white via-white/75 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR VISION (LEFT) + OUR MISSION (RIGHT) */}
        <section id="vision-mission" className="max-w-7xl mx-auto px-4 pb-4 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Vision Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#EDF6FF] via-[#F6FAFF] to-white rounded-xl border border-sky-200/80 shadow-sm overflow-hidden relative min-h-[195px] flex flex-col justify-center">
              <img
                src="/assets/vision-peak.jpg"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute right-0 bottom-0 top-0 w-[50%] h-full object-cover object-right mix-blend-multiply opacity-90 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-y-0 left-[44%] w-24 bg-gradient-to-r from-[#F4F9FF] to-transparent pointer-events-none"
              />

              <div className="relative z-10 p-4 sm:p-5 sm:max-w-[65%]">
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-7 h-7 rounded-full bg-white border border-sky-200 flex items-center justify-center shrink-0 shadow-xs">
                    <Eye className="w-4 h-4 text-[#0284C7]" />
                  </div>
                  <h2
                    className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Our Vision', 'हमारा विज़न')}
                  </h2>
                </div>
                <p
                  className={`text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'To build an inclusive, skilled, self-reliant India of equal opportunities where every individual—especially youth, women, and rural communities—is empowered with dignity, education, employment, and sustainable progress.',
                    'एक समावेशी, कुशल, आत्मनिर्भर और समान अवसरों वाला भारत बनाना, जहाँ हर व्यक्ति — विशेषकर युवा, महिला और ग्रामीण समुदाय — गरिमा, शिक्षा, रोजगार और विकास के अवसरों से सशक्त हो सके।'
                  )}
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#FFF5EB] via-[#FFF9F2] to-white rounded-xl border border-orange-200/80 shadow-sm overflow-hidden relative min-h-[195px] flex flex-col justify-center">
              <img
                src="/assets/mission-target.jpg"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute right-2 bottom-0 w-[34%] h-[88%] object-contain object-bottom mix-blend-multiply opacity-95 pointer-events-none"
              />

              <div className="relative z-10 p-4 sm:p-5 sm:max-w-[72%]">
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-7 h-7 rounded-full bg-white border border-orange-200 flex items-center justify-center shrink-0 shadow-xs">
                    <Target className="w-4 h-4 text-[#EA580C]" />
                  </div>
                  <h2
                    className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Our Mission', 'हमारा मिशन')}
                  </h2>
                </div>

                <ul className={`space-y-1.5 text-xs text-slate-700 ${isHi ? 'font-devanagari' : ''}`}>
                  {MISSION_BULLETS.map((bullet) => (
                    <li key={bullet.en} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5" />
                      <span className="leading-snug font-medium">{bi(bullet.en, bullet.hi)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CORE VALUES (7 PASTEL PILLAR CARDS) */}
        <section className="max-w-7xl mx-auto px-4 pb-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3.5">
              <Gem className="w-5 h-5 text-[#6D28D9]" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Core Values', 'हमारे मूल मूल्य')}
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.en}
                    className={`rounded-xl border p-3 text-center flex flex-col items-center justify-center transition hover:shadow-sm ${val.bg}`}
                  >
                    <Icon className={`w-7 h-7 mb-1.5 ${val.iconColor}`} />
                    <span
                      className={`text-xs font-extrabold text-[#0B2C52] leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(val.en, val.hi)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. OUR JOURNEY TIMELINE */}
        <section className="max-w-7xl mx-auto px-4 pb-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-4 sm:px-5 pt-4 pb-2.5 flex items-center gap-2 border-b border-slate-100">
              <Flag className="w-5 h-5 text-[#F26522]" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Our Journey', 'हमारी यात्रा')}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-2 relative hidden lg:block min-h-[170px]">
                <img
                  src="/assets/journey-sunrise.jpg"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-left"
                />
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none" />
              </div>

              <div className="lg:col-span-10 p-4 sm:p-5 relative">
                {/* Horizontal Connector Line (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-14 right-14 top-[40px] border-t-2 border-dashed border-orange-300 z-0"
                />

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
                  {JOURNEY_STEPS.map((step) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.yearEn} className="text-center flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full ${step.badgeBg} text-white flex items-center justify-center shadow-md ring-4 ring-white mb-2`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-black text-[#0B2C52]">
                          {bi(step.yearEn, step.yearHi)}
                        </p>
                        <p
                          className={`text-[11px] font-extrabold text-[#F26522] mt-0.5 leading-tight ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(step.titleEn, step.titleHi)}
                        </p>
                        <p
                          className={`text-[10.5px] text-slate-600 mt-1 leading-snug ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(step.descEn, step.descHi)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. OUR LEADERSHIP & CORE TEAM (7 COLS) + OUR STRATEGIC GOALS (5 COLS) */}
        <section className="max-w-7xl mx-auto px-4 pb-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left 7 Cols: Leadership & Team */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3.5">
                <Users className="w-5 h-5 text-[#F26522]" />
                <h2
                  className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Our Leadership & Core Team', 'हमारी टीम')}
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 flex-1">
                {CORE_TEAM.map((member) => (
                  <div
                    key={member.nameEn}
                    className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-2 text-center hover:border-[#F26522] transition flex flex-col items-center"
                  >
                    <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-200 mb-2 bg-white">
                      <img
                        src={member.img}
                        alt={bi(member.nameEn, member.nameHi)}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <h3
                      className={`text-xs font-extrabold text-[#0B2C52] leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(member.nameEn, member.nameHi)}
                    </h3>
                    <p
                      className={`text-[10px] font-semibold text-slate-600 mt-0.5 leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(member.roleEn, member.roleHi)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Our Strategic Goals */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3.5">
                <Target className="w-5 h-5 text-[#EA580C]" />
                <h2
                  className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Our Strategic Goals', 'हमारे रणनीतिक लक्ष्य')}
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1">
                {STRATEGIC_GOALS.map((goal) => {
                  const Icon = goal.icon;
                  return (
                    <div
                      key={goal.labelEn}
                      className={`rounded-xl border border-slate-200/80 p-2.5 flex flex-col items-center justify-center text-center ${goal.bg}`}
                    >
                      <Icon className={`w-6 h-6 mb-1 ${goal.color}`} />
                      <p
                        className={`text-sm font-black text-[#0B2C52] leading-tight ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(goal.statEn, goal.statHi)}
                      </p>
                      <p
                        className={`text-[10px] font-semibold text-slate-600 mt-1 leading-tight ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(goal.labelEn, goal.labelHi)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6B. VISION 2047 — VIKSIT BHARAT SECTION */}
        <section id="vision-2047" className="max-w-7xl mx-auto px-4 pb-4 scroll-mt-24">
          <div className="rounded-2xl bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#15803D] text-white p-5 sm:p-6 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-[11px] font-extrabold text-amber-200">
                <Flag className="w-3.5 h-3.5 text-[#FACC15]" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {bi('Vision 2047 – Viksit Bharat', 'विज़न 2047 – विकसित भारत')}
                </span>
              </div>
              <h2 className={`text-lg sm:text-2xl font-black leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Contributing to a Self-Reliant & Developed India by 2047 Through Empowered Citizens',
                  'शिक्षित, कुशल, सशक्त एवं आत्मनिर्भर नागरिकों के माध्यम से विकसित भारत 2047 के निर्माण में योगदान'
                )}
              </h2>
              <p className={`text-xs sm:text-[13px] text-sky-100 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Aligned with Viksit Bharat 2047, Future Forge prepares rural youth, women entrepreneurs, students, and local innovators with digital fluency, career readiness, and grassroots leadership.',
                  'विकसित भारत 2047 के संकल्प के अनुरूप फ्यूचर फोर्ज गाँव-गाँव के युवाओं, महिलाओं और विद्यार्थियों को डिजिटल साक्षरता, कौशल विकास, रोजगार और सामाजिक नेतृत्व के अवसरों से जोड़ रहा है।'
                )}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
              <Link
                href="/initiatives"
                className={`inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B2C52] hover:bg-amber-50 px-4 py-2 text-xs font-extrabold shadow transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <Rocket className="w-3.5 h-3.5 text-[#F26522]" />
                <span>{bi('Explore Missions', 'हमारी पहलें देखें')}</span>
              </Link>
              <Link
                href="/blog/role-of-youth-in-viksit-bharat-2047"
                className={`inline-flex items-center gap-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white px-4 py-2 text-xs font-extrabold shadow transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Read Vision 2047 Article', 'विज़न 2047 लेख पढ़ें')}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 7. SUNRISE BOTTOM CTA STRIP */}
        <section className="max-w-7xl mx-auto px-4 pb-6">
          <div className="relative rounded-2xl border border-amber-200/90 bg-[#FFF8EB] shadow-md overflow-hidden min-h-[116px] flex items-center">
            <img
              src="/assets/cta-sunset.jpg"
              alt=""
              aria-hidden="true"
              className="hidden md:block absolute left-[24%] right-[28%] inset-y-0 w-[48%] h-full object-cover object-center opacity-90 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="ff-about-cta-fade hidden md:block absolute inset-0 pointer-events-none"
            />

            <div className="relative z-10 w-full px-5 sm:px-7 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
              <h2
                className={`text-base sm:text-lg xl:text-xl font-black text-[#0B2C52] leading-snug max-w-md text-center lg:text-left ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Together, let us build an opportunity-rich, empowered & self-reliant India!',
                  'आइए, मिलकर अवसरों से भरा, सशक्त और आत्मनिर्भर भारत बनाएं!'
                )}
              </h2>

              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs sm:text-[13px] font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Heart className="w-4 h-4 shrink-0" />
                  <span>{bi('Support Our Work', 'हमारा साथ दें')}</span>
                </Link>

                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5298] hover:bg-[#0B3C73] text-white text-xs sm:text-[13px] font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{bi('Join as Volunteer', 'स्वयंसेवक बनें')}</span>
                </Link>

                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-[13px] font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span>{bi('Partner with Us', 'साझेदारी करें')}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
