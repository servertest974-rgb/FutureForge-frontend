'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const JOIN_ROLES = [
  {
    key: 'member',
    formCode: 'FORM 01',
    en: 'Become a Member',
    hi: 'सदस्य बनें (Member)',
    descEn: 'Connect directly with Future Forge Foundation objectives, community programs, and regional development campaigns.',
    descHi: 'संस्था के उद्देश्यों एवं सामाजिक विकास अभियानों से जुड़कर सक्रिय सदस्य बनें।',
    ctaEn: 'Become a Member',
    ctaHi: 'सदस्य बनें',
    href: '/registration?type=Member',
    icon: Users,
    color: 'text-[#EA580C]',
    bg: 'from-[#FFF7ED] to-white border-orange-200',
    btnCls: 'bg-[#EA580C] hover:bg-[#C2410C]',
  },
  {
    key: 'volunteer',
    formCode: 'FORM 09',
    en: 'Become a Volunteer',
    hi: 'स्वयंसेवक बनें (Volunteer)',
    descEn: 'Support education guidance, skill mobilization, Gram Parivar family surveys, and awareness drives in your block.',
    descHi: 'अपने क्षेत्र में शिक्षा, कौशल विकास, ग्राम-परिवार सर्वेक्षण व जागरूकता गतिविधियों में सहयोग करें।',
    ctaEn: 'Become a Volunteer',
    ctaHi: 'स्वयंसेवक बनें',
    href: '/registration?type=Volunteer',
    icon: HeartHandshake,
    color: 'text-[#15803D]',
    bg: 'from-[#ECFDF5] to-white border-emerald-200',
    btnCls: 'bg-[#15803D] hover:bg-[#14532D]',
  },
  {
    key: 'mentor',
    formCode: 'FORM 11',
    en: 'Become a Mentor',
    hi: 'मेंटर / विशेषज्ञ बनें (Mentor)',
    descEn: 'Guide students, rural youth, and job seekers through your professional industry experience, online or offline.',
    descHi: 'अपने पेशेवर अनुभव एवं ज्ञान के माध्यम से युवाओं को आगे बढ़ने में मार्गदर्शन प्रदान करें।',
    ctaEn: 'Become a Mentor',
    ctaHi: 'मेंटर बनें',
    href: '/registration?type=Mentor',
    icon: Compass,
    color: 'text-[#6D28D9]',
    bg: 'from-[#F5F3FF] to-white border-violet-200',
    btnCls: 'bg-[#6D28D9] hover:bg-[#5B21B6]',
  },
  {
    key: 'village',
    formCode: 'FORM 10',
    en: 'Become a Village Representative',
    hi: 'ग्राम संपर्क प्रतिनिधि बनें',
    descEn: 'Bridge families, youth, and women in your Gram Panchayat with welfare schemes, dropout re-entry, and skill camps.',
    descHi: 'अपने गाँव एवं क्षेत्र के लोगों को विकास संबंधी जानकारी और संस्था की गतिविधियों से जोड़ने में सहयोग करें।',
    ctaEn: 'Become a Village Representative',
    ctaHi: 'ग्राम प्रतिनिधि बनें',
    href: '/registration?type=Village%20Representative',
    icon: MapPin,
    color: 'text-[#0284C7]',
    bg: 'from-[#EFF6FF] to-white border-sky-200',
    btnCls: 'bg-[#0284C7] hover:bg-[#0369A1]',
  },
  {
    key: 'partner',
    formCode: 'FORM 12',
    en: 'Become an Institutional Partner',
    hi: 'संस्थागत / कॉर्पोरेट साझेदार बनें',
    descEn: 'Schools, colleges, training centers, NGOs, MSMEs, and CSR teams can collaborate to scale employment and training impact.',
    descHi: 'शैक्षणिक संस्थान, कंपनियाँ, सामाजिक संस्थाएँ, प्रशिक्षण केंद्र एवं संगठन सामाजिक विकास में सहयोग के लिए जुड़ें।',
    ctaEn: 'Become an Institutional Partner',
    ctaHi: 'साझेदार बनें',
    href: '/registration?type=Partnership',
    icon: Building2,
    color: 'text-[#0B2C52]',
    bg: 'from-slate-100 to-white border-slate-300',
    btnCls: 'bg-[#0B2C52] hover:bg-[#14447A]',
  },
];

const STEPS = [
  { en: 'Choose Your Role', hi: 'अपनी भूमिका चुनें' },
  { en: 'Fill Online Form', hi: 'ऑनलाइन फॉर्म भरें' },
  { en: 'Get Unique ID', hi: 'यूनिक आईडी प्राप्त करें' },
  { en: 'Admin Verification', hi: 'एडमिन सत्यापन' },
  { en: 'Start Impact Work', hi: 'ज़मीनी अभियान से जुड़ें' },
];

export default function JoinUsPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#0E3967] text-white">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-amber-200">
                <Sparkles className="w-4 h-4 text-[#F26522]" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {bi('Join Future Forge Foundation', 'फ्यूचर फोर्ज फाउंडेशन से जुड़ें')}
                </span>
              </div>
              <h1 className={`text-2xl sm:text-4xl font-black leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Be a Part of Positive Grassroots Change',
                  'सकारात्मक सामाजिक बदलाव का हिस्सा बनें'
                )}
              </h1>
              <p className={`text-xs sm:text-sm text-sky-100 max-w-2xl leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Every citizen plays a vital role in community progress. Contribute your time, knowledge, mentorship, skills, or local leadership through Future Forge Foundation.',
                  'समाज के विकास में प्रत्येक व्यक्ति की भूमिका महत्वपूर्ण है। Future Forge Foundation के साथ जुड़कर अपने ज्ञान, अनुभव, कौशल और समय के माध्यम से सकारात्मक बदलाव में योगदान दें।'
                )}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/registration"
                  className={`inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow transition ${isHi ? 'font-devanagari' : ''}`}
                >
                  <span>{bi('Open All 20 Registration Forms', 'सभी 20 पंजीकरण फॉर्म देखें')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  className={`inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition ${isHi ? 'font-devanagari' : ''}`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{bi('Already Registered? Member / Volunteer Login', 'पहले से पंजीकृत हैं? पोर्टल लॉगिन')}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4" />
                <span>{bi('Zero Joining Fee', 'निःशुल्क सहभागिता')}</span>
              </div>
              <p className={`text-xs text-sky-100 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'All community registrations generate an instant official Reference ID (`FFF-...`). Approved volunteers gain access to the Gram Parivar Survey Portal.',
                  'प्रत्येक पंजीकरण पर तुरंत आधिकारिक रेफरेंस आईडी (`FFF-...`) प्राप्त होती है। अनुमोदित स्वयंसेवक ग्राम-परिवार सर्वेक्षण पोर्टल का उपयोग कर सकते हैं।'
                )}
              </p>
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
                {bi('Join Us', 'हमसे जुड़ें')}
              </span>
            </div>
          </div>
        </section>

        {/* 5 Join Roles */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {JOIN_ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <article
                  key={role.key}
                  className={`rounded-2xl border bg-gradient-to-br ${role.bg} p-6 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-xs">
                        <Icon className={`w-6 h-6 ${role.color}`} />
                      </span>
                      <span className="rounded-full bg-[#0B2C52] text-white px-2.5 py-0.5 text-[10px] font-black tracking-wide">
                        {role.formCode}
                      </span>
                    </div>
                    <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(role.en, role.hi)}
                    </h2>
                    <p className={`mt-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(role.descEn, role.descHi)}
                    </p>
                  </div>

                  <Link
                    href={role.href}
                    className={`inline-flex items-center justify-center gap-2 rounded-full ${role.btnCls} px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition ${isHi ? 'font-devanagari' : ''}`}
                  >
                    <span>{bi(role.ctaEn, role.ctaHi)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              );
            })}

            {/* Extra Card linking to Support / All Forms */}
            <article className="rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FEF3C7]/60 to-white p-6 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-amber-200 shadow-xs">
                    <CheckCircle2 className="w-6 h-6 text-[#F26522]" />
                  </span>
                  <span className="rounded-full bg-[#F26522] text-white px-2.5 py-0.5 text-[10px] font-black">
                    20 FORMS
                  </span>
                </div>
                <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Need Specific Program Registration?', 'अन्य विशेष कार्यक्रम पंजीकरण?')}
                </h2>
                <p className={`mt-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Explore Students, Job Seekers, Women Empowerment, Entrepreneurship, Health Camps, Legal Literacy, Govt Schemes, Events, and Local Talent forms.',
                    'विद्यार्थी, रोजगार, महिला सशक्तिकरण, उद्यमिता, स्वास्थ्य शिविर, कानूनी जागरूकता, सरकारी योजना व स्थानीय प्रतिभा के सभी 20 फॉर्म देखें।'
                  )}
                </p>
              </div>
              <Link
                href="/registration"
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Explore Registration Hub', 'सभी पंजीकरण फॉर्म खोलें')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          </div>
        </section>

        {/* Automatic Process Strip */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] text-center mb-4 ${isHi ? 'font-devanagari' : ''}`}>
              {bi('How Your Onboarding Works', 'पंजीकरण एवं सहभागिता प्रक्रिया')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {STEPS.map((st, idx) => (
                <div key={st.en} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B2C52] text-white text-xs font-black mb-1.5">
                    {idx + 1}
                  </span>
                  <p className={`text-xs font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(st.en, st.hi)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
