'use client';

import React, { useEffect, useState } from 'react';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronRight,
  Coins,
  FileBarChart2,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Handshake,
  Heart,
  Home as HomeIcon,
  IndianRupee,
  Minus,
  Package,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const SUPPORT_ASSETS = {
  hero: '/assets/support-hero.jpg',
  education: '/assets/support-education.jpg',
  skills: '/assets/support-skills.jpg',
  women: '/assets/blog-3.jpg',
  rural: '/assets/village-scene.jpg',
  handshake: '/assets/support-handshake.jpg',
  sunset: '/assets/support-sunset-climb.jpg',
};

const HERO_STATS = [
  {
    value: '50,000+',
    en: 'Youth Education Support',
    hi: 'युवाओं को शिक्षा सहयोग',
    Icon: GraduationCap,
    color: '#0B2C52',
    bg: 'bg-sky-50',
  },
  {
    value: '35,000+',
    en: 'Employment Opportunities',
    hi: 'रोजगार / प्लेसमेंट अवसर',
    Icon: Briefcase,
    color: '#EA580C',
    bg: 'bg-orange-50',
  },
  {
    value: '10,000+',
    en: 'Skilled Youth Trained',
    hi: 'कौशल प्रशिक्षण लाभार्थी',
    Icon: Users,
    color: '#6D28D9',
    bg: 'bg-violet-50',
  },
  {
    value: '2,500+',
    en: 'Villages & Communities',
    hi: 'ग्राम समुदाय सशक्त',
    Icon: Sprout,
    color: '#16A34A',
    bg: 'bg-emerald-50',
  },
];

const WAYS_TO_SUPPORT = [
  {
    id: 'donate',
    categoryValue: 'Financial Contribution',
    en: 'Financial Contribution',
    hi: 'वित्तीय योगदान',
    descEn: 'Fund education, skilling and employment initiatives.',
    descHi: 'अपने योगदान से शिक्षा, कौशल और रोजगार कार्यक्रमों को गति दें।',
    ctaEn: 'Contribute Now',
    ctaHi: 'योगदान करें',
    primary: true,
    Icon: Coins,
    iconColor: '#D97706',
    iconBg: 'bg-amber-50',
  },
  {
    id: 'csr',
    categoryValue: 'CSR Partnership',
    en: 'CSR Partnership',
    hi: 'CSR साझेदारी',
    descEn: 'Align your CSR with our impactful, compliant programs.',
    descHi: 'अपनी CSR पहल को हमारे प्रमाणित सामाजिक कार्यक्रमों से जोड़ें।',
    ctaEn: 'Partner with Us',
    ctaHi: 'साझेदारी करें',
    primary: false,
    Icon: Handshake,
    iconColor: '#16A34A',
    iconBg: 'bg-emerald-50',
  },
  {
    id: 'sponsor',
    categoryValue: 'Program Sponsorship',
    en: 'Program Sponsorship',
    hi: 'कार्यक्रम प्रायोजन',
    descEn: 'Sponsor a program, training batch or scholarship.',
    descHi: 'किसी विशेष कार्यक्रम, प्रशिक्षण बैच या छात्रवृत्ति को प्रायोजित करें।',
    ctaEn: 'Sponsor a Program',
    ctaHi: 'कार्यक्रम प्रायोजित करें',
    primary: false,
    Icon: Sprout,
    iconColor: '#9333EA',
    iconBg: 'bg-purple-50',
  },
  {
    id: 'volunteer',
    categoryValue: 'Volunteering',
    en: 'Volunteering',
    hi: 'स्वयंसेवा',
    descEn: 'Contribute your time, expertise and skills to mentor and guide youth.',
    descHi: 'अपने समय, ज्ञान और कौशल से युवाओं का मार्गदर्शन करें।',
    ctaEn: 'Volunteer Now',
    ctaHi: 'स्वयंसेवा करें',
    primary: false,
    href: '/registration?type=Volunteer',
    Icon: Users,
    iconColor: '#2563EB',
    iconBg: 'bg-blue-50',
  },
  {
    id: 'inkind',
    categoryValue: 'In-kind Support',
    en: 'In-kind Support',
    hi: 'वस्तु/सेवा सहयोग',
    descEn: 'Support with equipment, learning resources, books, digital tools or other needs.',
    descHi: 'उपकरण, प्रशिक्षण संसाधन, पुस्तकें, डिजिटल संसाधन या अन्य आवश्यक सामग्री से सहयोग दें।',
    ctaEn: 'Support in Kind',
    ctaHi: 'वस्तु/सेवा सहयोग दें',
    primary: false,
    Icon: Package,
    iconColor: '#EA580C',
    iconBg: 'bg-orange-50',
  },
];

const IMPACT_PILLARS = [
  {
    en: 'Continued Education',
    hi: 'शिक्षा में निरंतरता',
    descEn: 'Helps deserving youth continue their education.',
    descHi: 'आर्थिक रूप से कमजोर युवाओं को पढ़ाई जारी रखने में सहायता।',
    img: SUPPORT_ASSETS.education,
    Icon: GraduationCap,
    iconColor: '#6D28D9',
  },
  {
    en: 'Skills & Employability',
    hi: 'कौशल व रोजगार',
    descEn: 'Industry-relevant skilling and employment opportunities.',
    descHi: 'उद्योग की मांग के अनुरूप कौशल प्रशिक्षण और रोजगार के अवसर।',
    img: SUPPORT_ASSETS.skills,
    Icon: Settings,
    iconColor: '#16A34A',
  },
  {
    en: 'Women Empowerment',
    hi: 'महिला सशक्तिकरण',
    descEn: 'Skills, entrepreneurship and economic independence for women.',
    descHi: 'महिलाओं के लिए कौशल, उद्यमिता और आर्थिक स्वतंत्रता।',
    img: SUPPORT_ASSETS.women,
    Icon: Users,
    iconColor: '#DB2777',
  },
  {
    en: 'Rural Development',
    hi: 'ग्रामीण विकास',
    descEn: 'Sustainable education, skilling and livelihoods in rural communities.',
    descHi: 'ग्राम समुदायों में शिक्षा, कौशल और आजीविका के स्थायी अवसर।',
    img: SUPPORT_ASSETS.rural,
    Icon: Sprout,
    iconColor: '#15803D',
  },
];

const FAQS = [
  {
    qEn: 'How will my contribution be used?',
    qHi: 'मेरा योगदान कहाँ और कैसे उपयोग होता है?',
    aEn: 'Over 88% of every contribution goes directly into scholarships, classroom learning kits, industry skill training labs, women SHG micro-enterprise grants, and rural career camps—with quarterly impact summaries shared with donors.',
    aHi: 'प्रत्येक योगदान का 88% से अधिक हिस्सा सीधे छात्रवृत्ति, अध्ययन सामग्री, कौशल प्रशिक्षण केंद्र, महिला स्वयं सहायता समूह उद्यमिता और ग्रामीण रोजगार शिविरों पर खर्च होता है, जिसकी त्रैमासिक रिपोर्ट साझा की जाती है।',
  },
  {
    qEn: 'Is my donation eligible for 80G tax exemption?',
    qHi: 'क्या मुझे 80G कर छूट का लाभ मिलेगा?',
    aEn: 'Yes. Verified monetary contributions to Future Forge qualify for tax deduction under Section 80G of the Income Tax Act, and an official e-receipt with our registration number is issued upon realization.',
    aHi: 'हाँ। फ्यूचर फोर्ज को दिए गए मान्य आर्थिक योगदान आयकर अधिनियम की धारा 80G के अंतर्गत कर छूट के पात्र हैं और योगदान की पुष्टि पर आधिकारिक ई-रसीद प्रदान की जाती है।',
  },
  {
    qEn: 'Can I sponsor a specific program?',
    qHi: 'क्या मैं किसी विशिष्ट कार्यक्रम को प्रायोजित कर सकता/सकती हूँ?',
    aEn: 'Yes! Individuals, families, and CSR partners may adopt a district scholarship cohort, a skill training batch (30–50 learners), a digital Gyan Kendra, or an entrepreneurship clinic with branded completion reporting.',
    aHi: 'जी हाँ। व्यक्ति, परिवार और कॉर्पोरेट साझेदार किसी जिला छात्रवृत्ति समूह, कौशल प्रशिक्षण बैच (30–50 प्रशिक्षु), डिजिटल ज्ञान केंद्र या उद्यमिता शिविर को समर्पित रूप से प्रायोजित कर सकते हैं।',
  },
  {
    qEn: 'How can I join as a volunteer?',
    qHi: 'मैं स्वयंसेवक के रूप में कैसे जुड़ूँ?',
    aEn: 'Click "Volunteer Now" or visit our Registration page and choose Volunteer Registration. You can mentor youth online, assist in district job fairs, or lead digital literacy workshops.',
    aHi: '"स्वयंसेवा करें" पर क्लिक करें या हमारे पंजीकरण पृष्ठ पर जाकर स्वयंसेवक पंजीकरण चुनें। आप ऑनलाइन मार्गदर्शन, रोजगार मेले या डिजिटल साक्षरता कार्यशालाओं में योगदान दे सकते हैं।',
  },
];

const PRESET_AMOUNTS = ['1000', '2500', '5000', '10000', '25000'];

export default function SupportUsPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [reportsOpen, setReportsOpen] = useState(false);

  // Support Pledge / Contribution Modal
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [supportType, setSupportType] = useState('Financial Contribution');
  const [amount, setAmount] = useState('2500');
  const [donorName, setDonorName] = useState('');
  const [donorMobile, setDonorMobile] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [emailVerification, setEmailVerification] = useState(null);
  const [donorCity, setDonorCity] = useState('');
  const [donorState, setDonorState] = useState('');
  const [supporterType, setSupporterType] = useState('Individual');
  const [preferredInitiative, setPreferredInitiative] = useState('Education & Learning Support');
  const [supportMode, setSupportMode] = useState('Financial');
  const [proposedContribution, setProposedContribution] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pledgeId, setPledgeId] = useState('');
  const [pledgeErr, setPledgeErr] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const action = new URLSearchParams(window.location.search).get('action');
    if (!action) return;
    const match = WAYS_TO_SUPPORT.find((w) => w.id === action.toLowerCase());
    if (match && !match.href) {
      setSupportType(match.categoryValue);
      setSupportModalOpen(true);
    }
  }, []);

  const openModalWithType = (typeValue) => {
    setSupportType(typeValue);
    setPledgeId('');
    setPledgeErr('');
    setSupportModalOpen(true);
  };

  const handlePledgeSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setPledgeErr('');
    setPledgeId('');

    try {
      if (!emailVerification || emailVerification.email !== donorEmail.trim().toLowerCase()) {
        throw new Error(bi('Please verify your email first.', 'कृपया पहले अपना ईमेल सत्यापित करें।'));
      }
      const res = await fetch(`${API_BASE}/api/support-pledges`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organizationOrName: donorName.trim(),
          mobile: donorMobile.trim(),
          email: donorEmail.trim(),
          emailVerificationToken: emailVerification.token,
          city: donorCity.trim(),
          state: donorState.trim(),
          supporterType,
          preferredInitiative,
          supportMode: supportType.includes('CSR') ? 'CSR / Institutional' : supportMode,
          supportCategory: supportType,
          amountInr:
            supportType === 'Financial Contribution'
              ? amount === '' || amount === undefined
                ? 0
                : amount
              : 0,
          proposedContribution: proposedContribution.trim(),
          message: donorMessage.trim(),
          agreedToTerms,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED' || res.status >= 500) setEmailVerification(null);
        throw new Error(data.message || 'Submission failed');
      }
      setPledgeId(data.pledgeId || data.registrationId);
      setDonorName('');
      setDonorMobile('');
      setDonorEmail('');
      setEmailVerification(null);
      setDonorCity('');
      setDonorState('');
      setProposedContribution('');
      setDonorMessage('');
    } catch (err) {
      setPledgeErr(
        err.message ||
          bi('Unable to submit pledge right now. Please try again.', 'अभी विवरण जमा नहीं हो सका। कृपया फिर प्रयास करें।')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <HomeNavbar />

      <main>
        {/* 1. HERO BANNER — Left Dark Navy Wash, Center Group Photo, Right 4 Stat Cards */}
        <section className="relative mx-auto max-w-[1360px] overflow-hidden bg-[#082B52] text-white">
          <div className="absolute inset-0 lg:left-[25%]">
            <img
              src={SUPPORT_ASSETS.hero}
              alt={bi('Empowered Youth and Citizens', 'सशक्त युवा और नागरिक')}
              className="h-full w-full object-cover object-[22%_20%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #082B52 0%, rgba(8,43,82,0.88) 12%, rgba(8,43,82,0.35) 28%, rgba(8,43,82,0.0) 46%, rgba(8,43,82,0.08) 100%)',
              }}
            />
          </div>
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,43,82,0.92) 0%, rgba(8,43,82,0.72) 55%, rgba(8,43,82,0.45) 100%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-5 px-5 py-6 sm:px-8 lg:grid-cols-[1.15fr_1fr_auto] lg:px-10 min-h-[275px]">
            {/* Left Heading + CTA Brush Badge */}
            <div className="max-w-[500px]">
              <h1
                className={`text-2xl sm:text-3xl lg:text-[34px] font-black leading-[1.2] text-white drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi ? (
                  <>
                    फ्यूचर फोर्ज को <span className="text-[#FACC15]">समर्थन दें</span>
                  </>
                ) : (
                  <>
                    Support <span className="text-[#FACC15]">Future Forge</span>
                  </>
                )}
              </h1>

              <p
                className={`mt-3 text-sm sm:text-[15.5px] font-semibold leading-relaxed text-slate-100 ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Join us to empower youth through education, skilling, employment and self-reliance.',
                  'युवाओं की शिक्षा, कौशल, रोजगार और आत्मनिर्भरता के लिए हमारे साथ जुड़ें।'
                )}
              </p>

              {/* Ragged Saffron Orange Brush Strip */}
              <div className="mt-4 inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-2 shadow-lg -rotate-[0.8deg] border border-orange-300/40">
                <span
                  className={`text-xs sm:text-[13.5px] font-black text-white leading-snug ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Together, let us build more opportunities, empowered youth and a prosperous India!',
                    'साथ मिलकर, अधिक अवसर, सशक्त युवा और समृद्ध भारत बनाएं!'
                  )}
                </span>
              </div>
            </div>

            {/* Center Spacer allowing clear portrait group photo visibility on desktop */}
            <div className="hidden lg:block" aria-hidden="true" />

            {/* Right 4 Stacked White Impact Stat Boxes */}
            <div className="grid grid-cols-2 gap-2.5 lg:flex lg:flex-col lg:w-[255px]">
              {HERO_STATS.map(({ value, en, hi, Icon, color, bg }) => (
                <div
                  key={en}
                  className="flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2 text-[#0B2C52] shadow-lg backdrop-blur-xs border border-white/60"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${bg}`}
                  >
                    <Icon className="h-5 w-5" style={{ color }} strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-base sm:text-lg font-black text-[#0B2C52]">{value}</p>
                    <p
                      className={`text-[10.5px] font-bold text-slate-700 leading-snug ${
                        isHi ? 'font-devanagari pt-0.5' : ''
                      }`}
                    >
                      {bi(en, hi)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BREADCRUMB + CENTERED PAGE INTRO HEADER */}
        <section className="mx-auto max-w-[1360px] px-4 pt-3 pb-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2 ${
              isHi ? 'font-devanagari' : ''
            }`}
          >
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F26522] transition">
              <HomeIcon className="w-3.5 h-3.5 text-[#0B2C52]" />
              {bi('Home', 'मुखपृष्ठ')}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-bold text-[#0B2C52]">{bi('Support Us', 'हमारा समर्थन करें')}</span>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-12 sm:w-16 bg-[#F26522]" />
              <h2
                className={`text-xl sm:text-2xl font-black text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Support Us', 'हमारा समर्थन करें')}
              </h2>
              <span className="h-[2px] w-12 sm:w-16 bg-[#F26522]" />
            </div>
            <p className={`mt-1 text-xs sm:text-sm font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
              {bi(
                'Your support creates real and lasting change in the lives of youth and communities.',
                'आपका सहयोग युवाओं और समुदायों के जीवन में वास्तविक बदलाव लाता है।'
              )}
            </p>
          </div>
        </section>

        {/* 2. WAYS TO SUPPORT — 5 Interactive Cards inside Warm Cream Frame */}
        <section className="mx-auto max-w-[1360px] px-4 pb-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-b from-[#FFF6EB] to-[#FFFFFF] p-4 sm:p-5 shadow-sm">
            <h3 className={`mb-4 text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {bi('Ways to Support', 'हमें समर्थन देने के तरीके')}
            </h3>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {WAYS_TO_SUPPORT.map((item) => {
                const Icon = item.Icon;
                const btnClasses = item.primary
                  ? 'bg-[#F26522] text-white hover:bg-[#D95416] shadow-sm'
                  : 'border border-orange-300 bg-white text-[#C2410C] hover:bg-orange-50 hover:border-[#F26522]';
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-center shadow-xs hover:shadow-md hover:border-[#F26522]/60 transition"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconBg}`}
                      >
                        <Icon className="h-8 w-8" style={{ color: item.iconColor }} strokeWidth={2.2} />
                      </span>
                      <h4
                        className={`text-[15px] font-black text-[#0B2C52] leading-snug ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.en, item.hi)}
                      </h4>
                      <p
                        className={`mt-2 text-xs leading-relaxed text-slate-600 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.descEn, item.descHi)}
                      </p>
                    </div>

                    {item.href ? (
                      <Link
                        href={item.href}
                        className={`mt-4 w-full inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-extrabold transition ${btnClasses} ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.ctaEn, item.ctaHi)} <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openModalWithType(item.categoryValue)}
                        className={`mt-4 w-full inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-extrabold transition ${btnClasses} ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.ctaEn, item.ctaHi)} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. YOUR SUPPORT CREATES IMPACT (4 Photo Cards) + SECURE & TRANSPARENT SUPPORT PANEL */}
        <section className="mx-auto max-w-[1360px] px-4 py-3 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="hidden h-px flex-1 max-w-[120px] bg-slate-300 sm:block" />
            <h2
              className={`text-center text-lg sm:text-xl font-black text-[#0B2C52] ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('Your Support Creates Impact', 'आपका समर्थन कैसे बदलाव लाता है')}
            </h2>
            <span className="hidden h-px flex-1 max-w-[120px] bg-slate-300 sm:block" />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
            {/* Left 8 Cols: 4 Impact Photo Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {IMPACT_PILLARS.map(({ en, hi, descEn, descHi, img, Icon, iconColor }) => (
                <div
                  key={en}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#F26522] transition"
                >
                  <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100">
                    <Icon className="h-5 w-5 shrink-0" style={{ color: iconColor }} />
                    <h3
                      className={`text-[13px] font-black text-[#0B2C52] leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(en, hi)}
                    </h3>
                  </div>
                  <div className="h-32 overflow-hidden bg-slate-100">
                    <img src={img} alt={bi(en, hi)} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-3 flex-1 flex items-center">
                    <p
                      className={`text-[11.5px] leading-relaxed text-slate-700 font-medium ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(descEn, descHi)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right 4 Cols: Blue Secure & Transparent Support Card */}
            <aside className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-gradient-to-b from-[#0E4A8A] to-[#082E59] p-4 sm:p-5 text-white shadow-md">
              <div>
                <div className="flex items-center gap-2.5 mb-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-white shadow">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <h3 className={`text-base font-black leading-snug text-white ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Secure & Transparent Support', 'सुरक्षित और पारदर्शी योगदान')}
                  </h3>
                </div>

                <div className="rounded-xl bg-white p-3.5 text-[#0B2C52] shadow-inner space-y-2.5">
                  {[
                    { en: 'Secure Online Payment', hi: 'सुरक्षित ऑनलाइन भुगतान' },
                    { en: '80G Tax Exemption*', hi: '80G कर छूट की सुविधा*' },
                    { en: 'Transparent Utilization & Regular Updates', hi: 'पारदर्शी उपयोग एवं नियमित रिपोर्ट' },
                    { en: 'Trusted & Legally Registered NGO', hi: 'विश्वसनीय एवं विधिवत पंजीकृत संस्था' },
                  ].map((item) => (
                    <div key={item.en} className="flex items-start gap-2 text-xs font-bold">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span className={isHi ? 'font-devanagari' : ''}>{bi(item.en, item.hi)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openModalWithType('Financial Contribution')}
                className={`mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <Heart className="h-4 w-4" />
                {bi('Support Now', 'अभी समर्थन करें')} <ChevronRight className="w-4 h-4" />
              </button>
            </aside>
          </div>
        </section>

        {/* 4. OUR PARTNERS & CSR HIGHLIGHTS */}
        <section className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="hidden h-px flex-1 max-w-[120px] bg-slate-300 sm:block" />
            <h2
              className={`text-center text-lg sm:text-xl font-black text-[#0B2C52] ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('Our Partners & CSR Highlights', 'हमारे साझेदार और CSR सहयोग')}
            </h2>
            <span className="hidden h-px flex-1 max-w-[120px] bg-slate-300 sm:block" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {/* Left 3 Cols: Handshake Banner */}
            <div className="lg:col-span-3 relative flex items-center bg-[#FFF8EE] min-h-[110px]">
              <img
                src={SUPPORT_ASSETS.handshake}
                alt={bi('CSR Partnership Handshake', 'CSR साझेदारी')}
                className="w-2/5 h-full object-cover min-h-[110px]"
              />
              <div className="w-3/5 p-3">
                <p
                  className={`text-xs font-black text-[#0B2C52] leading-snug ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Greater Social Impact Through Partnerships', 'साझेदारी से विस्तृत सामाजिक प्रभाव')}
                </p>
              </div>
            </div>

            {/* Center 6 Cols: 5 Corporate Partner Logo Badges */}
            <div className="lg:col-span-6 p-3.5 border-y lg:border-y-0 lg:border-x border-slate-200 flex flex-col justify-center">
              <p className={`text-[11px] font-bold text-slate-600 mb-2 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Our CSR & Corporate Partners', 'हमारे CSR एवं कॉर्पोरेट साझेदार')}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {/* Tata Motors */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-center">
                  <span className="text-xs font-black tracking-tight text-[#0A3D7A]">TATA MOTORS</span>
                  <span className={`text-[9.5px] font-semibold text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('CSR Partner', 'CSR साझेदार')}
                  </span>
                </div>
                {/* HDFC Bank */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-center">
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-3.5 h-3.5 bg-[#E11D48] border-2 border-[#0B2C52] rounded-xs" />
                    <span className="text-[11px] font-black text-[#0B2C52]">HDFC Bank</span>
                  </div>
                  <span className={`text-[9.5px] font-semibold text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('CSR Partner', 'CSR साझेदार')}
                  </span>
                </div>
                {/* Infosys */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-center">
                  <span className="text-[13px] font-black text-[#0284C7] tracking-tight">Infosys</span>
                  <span className={`text-[9.5px] font-semibold text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('CSR Partner', 'CSR साझेदार')}
                  </span>
                </div>
                {/* L&T */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-center">
                  <div className="flex items-center gap-1">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0B2C52] text-[8px] font-black text-[#0B2C52]">
                      L&amp;T
                    </span>
                    <span className="text-[11px] font-black text-[#0B2C52]">L&amp;T</span>
                  </div>
                  <span className={`text-[9.5px] font-semibold text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('CSR Partner', 'CSR साझेदार')}
                  </span>
                </div>
                {/* NTPC */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-center col-span-2 sm:col-span-1">
                  <span className="text-xs font-black tracking-wide text-[#1D4ED8] border-y border-[#1D4ED8] px-1">
                    NTPC
                  </span>
                  <span className={`text-[9.5px] font-semibold text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Partner', 'साझेदार')}
                  </span>
                </div>
              </div>
            </div>

            {/* Right 3 Cols: Partnership Impact Summary */}
            <div className="lg:col-span-3 bg-[#FFFDF6] p-3.5 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 mb-2">
                <TrendingUp className="w-4 h-4 text-[#F26522]" />
                <span className={`text-xs font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Partnership Impact', 'साझेदारी का प्रभाव')}
                </span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-amber-200">
                <div className="pr-2">
                  <p className="text-sm font-black text-[#0B2C52]">50+</p>
                  <p className={`text-[10.5px] font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('CSR Partners', 'CSR साझेदार')}
                  </p>
                </div>
                <div className="pl-3">
                  <p className="text-sm font-black text-[#0B2C52]">100+</p>
                  <p className={`text-[10.5px] font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Programs Supported', 'समर्थित कार्यक्रम')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FREQUENTLY ASKED QUESTIONS (FAQ) + TRANSPARENCY & ACCOUNTABILITY */}
        <section className="mx-auto max-w-[1360px] px-4 py-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
            {/* Left 6 Cols: FAQ Accordion */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
              <h2
                className={`mb-3 text-base sm:text-lg font-black text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Frequently Asked Questions (FAQ)', 'अक्सर पूछे जाने वाले प्रश्न (FAQ)')}
              </h2>

              <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.qEn} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-slate-50 transition"
                      >
                        <span
                          className={`text-xs sm:text-[13px] font-bold text-[#0B2C52] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(faq.qEn, faq.qHi)}
                        </span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0 text-[#F26522]" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-[#0B2C52]" />
                        )}
                      </button>
                      {isOpen && (
                        <div
                          className={`border-t border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(faq.aEn, faq.aHi)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Transparency & Accountability */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2
                  className={`text-base sm:text-lg font-black text-[#0B2C52] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Transparency & Accountability', 'पारदर्शिता और जवाबदेही')}
                </h2>
                <button
                  type="button"
                  onClick={() => setReportsOpen(true)}
                  className={`inline-flex items-center gap-1 rounded-full border border-orange-300 bg-orange-50/60 hover:bg-orange-100 px-3.5 py-1.5 text-xs font-extrabold text-[#C2410C] transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('View Reports', 'रिपोर्ट देखें')} <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  {
                    en: 'Annual Reports',
                    hi: 'वार्षिक रिपोर्ट',
                    Icon: FileText,
                    color: '#6D28D9',
                    bg: 'bg-purple-50',
                  },
                  {
                    en: 'Impact Reports',
                    hi: 'प्रभाव विवरण',
                    Icon: BarChart3,
                    color: '#16A34A',
                    bg: 'bg-emerald-50',
                  },
                  {
                    en: 'Financial Statements',
                    hi: 'वित्तीय विवरण',
                    Icon: IndianRupee,
                    color: '#D97706',
                    bg: 'bg-amber-50',
                  },
                  {
                    en: 'Compliance & Registration',
                    hi: 'अनुपालन एवं पंजीकरण',
                    Icon: ShieldCheck,
                    color: '#15803D',
                    bg: 'bg-green-50',
                  },
                ].map(({ en, hi, Icon, color, bg }) => (
                  <button
                    key={en}
                    type="button"
                    onClick={() => setReportsOpen(true)}
                    className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#F26522] p-3 text-center transition"
                  >
                    <span className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
                      <Icon className="h-5 w-5" style={{ color }} />
                    </span>
                    <span
                      className={`text-[11.5px] font-bold leading-snug text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(en, hi)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. BOTTOM GOLDEN SUNSET MOUNTAIN CTA BANNER */}
        <section className="mx-auto max-w-[1360px] px-4 pt-3 pb-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-[#FFF3DF] shadow-md">
            <img
              src={SUPPORT_ASSETS.sunset}
              alt={bi('Joining hands at sunrise', 'एक साथ मिलकर भविष्य निर्माण')}
              className="absolute inset-0 h-full w-full object-cover object-left"
            />
            <div className="ff-support-sunset-fade absolute inset-0" />

            {/* Tricolor corner accent bottom-right */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-8 -right-8 h-20 w-32 -rotate-[25deg] bg-[#16A34A]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-3 -right-5 h-10 w-36 -rotate-[25deg] bg-[#F26522]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-5 px-5 py-6 sm:px-8 lg:grid-cols-[0.6fr_1.5fr_0.9fr]">
              <div className="hidden lg:block" aria-hidden="true" />

              {/* Center Heading + Buttons */}
              <div className="text-center">
                <h2
                  className={`text-lg sm:text-xl lg:text-[22px] font-black leading-snug text-[#7C2D12] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    "Let's join hands to create a future full of opportunities for millions of youth.",
                    'आइए, मिलकर लाखों युवाओं के लिए अवसरों से भरा भविष्य बनाएं!'
                  )}
                </h2>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openModalWithType('Financial Contribution')}
                    className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md transition ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    {bi('Donate Now', 'अभी योगदान करें')} <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openModalWithType('CSR Partnership')}
                    className={`inline-flex items-center gap-2 rounded-full border-2 border-[#0B2C52] bg-white hover:bg-slate-50 px-6 py-2 text-xs sm:text-sm font-extrabold text-[#0B2C52] shadow-sm transition ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Handshake className="w-4 h-4 text-[#F26522]" />
                    {bi('Partner with Us', 'साझेदारी करें')} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Foundation Emblem Card */}
              <div className="flex flex-col items-center lg:items-end justify-center text-center lg:text-right">
                <div className="flex items-center gap-3.5 bg-white/95 rounded-xl px-4 py-3 shadow-sm border border-slate-200">
                  <img
                    src="/assets/logo.png"
                    alt="Future Forge Logo"
                    className="h-24 sm:h-28 lg:h-[116px] w-auto object-contain shrink-0"
                  />
                  <div className="text-left leading-tight">
                    <p className="text-sm font-black tracking-tight text-[#0B2C52]">
                      FUTURE FORGE
                    </p>
                    <p className="text-xs font-extrabold tracking-wide text-[#0B2C52]">
                      FOUNDATION
                    </p>
                  </div>
                </div>
                <p
                  className={`mt-2 text-[11px] font-extrabold text-[#B91C1C] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Education | Skills | Employment | Empowerment',
                    'शिक्षा | कौशल | रोजगार | सशक्तिकरण'
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CONTRIBUTION / SUPPORT PLEDGE MODAL */}
      {supportModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSupportModalOpen(false);
          }}
        >
          <div className="max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
            <div className="shrink-0 flex items-center justify-between border-b border-slate-200 bg-slate-50/95 px-5 sm:px-6 py-4">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#F26522]" />
                <h3 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Support Future Forge', 'फ्यूचर फोर्ज को समर्थन दें')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                aria-label={bi('Close modal', 'बंद करें')}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
            {pledgeId ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Thank you for your generous support pledge!', 'आपके उदार सहयोग संकल्प के लिए धन्यवाद!')}
                </h4>
                <p className={`text-xs text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Reference ID:', 'संदर्भ आईडी:')} <b className="font-mono text-[#0B2C52]">{pledgeId}</b>
                </p>
                <p className={`text-xs text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Our partnerships & donor care coordinator will reach out within 24 hours with 80G tax-exemption / MOU facilitation details.',
                    'हमारी साझेदारी एवं सहयोग टीम 24 घंटे के भीतर 80G कर छूट / एमओयू विवरण के साथ आपसे संपर्क करेगी।'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(false)}
                  className={`rounded-lg bg-[#0B2C52] px-5 py-2 text-xs font-bold text-white ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Done', 'पूर्ण')}
                </button>
              </div>
            ) : (
              <form onSubmit={handlePledgeSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Support Category *', 'सहयोग श्रेणी *')}
                  </label>
                  <select
                    value={supportType}
                    onChange={(e) => setSupportType(e.target.value)}
                    className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-[#0B2C52] outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {WAYS_TO_SUPPORT.filter((w) => !w.href).map((w) => (
                      <option key={w.id} value={w.categoryValue}>
                        {bi(w.en, w.hi)}
                      </option>
                    ))}
                  </select>
                </div>

                {supportType === 'Financial Contribution' && (
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1.5 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Select Amount (INR)', 'राशि चुनें (रुपये में)')}
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {PRESET_AMOUNTS.map((val) => (
                        <button
                          type="button"
                          key={val}
                          onClick={() => setAmount(val)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-extrabold transition ${
                            amount === val
                              ? 'bg-[#0B2C52] text-white border-[#0B2C52]'
                              : 'bg-slate-50 text-[#0B2C52] border-slate-200 hover:border-[#F26522]'
                          }`}
                        >
                          ₹{Number(val).toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                    <input
                      type="number"
                      min="100"
                      max="100000000"
                      step="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder={bi('Or enter custom amount (INR)', 'या अपनी इच्छित राशि लिखें')}
                      className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    />
                  </div>
                )}

                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Your Name / Organization Name *', 'आपका नाम / संस्था का नाम *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder={bi('Enter full name or company name', 'पूरा नाम या संस्था का नाम दर्ज करें')}
                    className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Mobile Number *', 'मोबाइल नंबर *')}
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={donorMobile}
                      onChange={(e) => setDonorMobile(e.target.value)}
                      placeholder={bi('10-digit mobile number', '10 अंकों का मोबाइल नंबर')}
                      className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Email Address *', 'ईमेल पता *')}
                    </label>
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => { setEmailVerification(null); setDonorEmail(e.target.value); }}
                      placeholder={bi('Enter your email address', 'अपना ईमेल पता दर्ज करें')}
                      className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    />
                    <EmailOtpVerification email={donorEmail} apiBase={API_BASE} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('City', 'शहर')}
                    </label>
                    <input
                      type="text"
                      value={donorCity}
                      onChange={(e) => setDonorCity(e.target.value)}
                      placeholder={bi('Enter city', 'शहर का नाम')}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('State', 'राज्य')}
                    </label>
                    <input
                      type="text"
                      value={donorState}
                      onChange={(e) => setDonorState(e.target.value)}
                      placeholder={bi('Enter state', 'राज्य')}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Individual / Corporate', 'व्यक्तिगत / कॉर्पोरेट')}
                    </label>
                    <select
                      value={supporterType}
                      onChange={(e) => setSupporterType(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                    >
                      <option value="Individual">{bi('Individual Supporter', 'व्यक्तिगत सहयोगी')}</option>
                      <option value="Corporate">{bi('Corporate / CSR', 'कॉर्पोरेट / CSR')}</option>
                      <option value="Institution">{bi('Institution / Trust', 'संस्था / ट्रस्ट')}</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Support Mode', 'सहयोग प्रकार')}
                    </label>
                    <select
                      value={supportMode}
                      onChange={(e) => setSupportMode(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                    >
                      <option value="Financial">{bi('Financial', 'वित्तीय')}</option>
                      <option value="Non-Financial">{bi('Non-Financial', 'गैर-वित्तीय')}</option>
                      <option value="Resource / In-Kind">{bi('Resource / In-Kind', 'सामग्री / सेवा सहयोग')}</option>
                      <option value="CSR / Institutional">{bi('CSR / Institutional', 'CSR / संस्थागत')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Preferred Initiative & Additional Message', 'पसंदीदा अभियान एवं संदेश')}
                  </label>
                  <select
                    value={preferredInitiative}
                    onChange={(e) => setPreferredInitiative(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] mb-2"
                  >
                    <option value="Education & Learning Support">{bi('Support Education', 'शिक्षा सहयोग')}</option>
                    <option value="Skill Development & Training">{bi('Support Skill Development', 'कौशल विकास सहयोग')}</option>
                    <option value="Women Empowerment & SHGs">{bi('Support Women Empowerment', 'महिला सशक्तिकरण सहयोग')}</option>
                    <option value="Rural Development & Villages">{bi('Support Rural Development', 'ग्रामीण विकास सहयोग')}</option>
                    <option value="Health & Community Welfare">{bi('Support Community Welfare', 'सामुदायिक कल्याण सहयोग')}</option>
                    <option value="Institutional & Corporate Collaboration">{bi('Institutional & Corporate Collaboration', 'संस्थागत एवं कॉर्पोरेट सहयोग')}</option>
                  </select>
                  <div>
                    <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Proposed Contribution Details', 'प्रस्तावित सहयोग विवरण')}
                    </label>
                    <input
                      type="text"
                      value={proposedContribution}
                      onChange={(e) => setProposedContribution(e.target.value)}
                      placeholder={bi('e.g. Sponsor 10 skill kits / ₹25,000 CSR grant', 'उदा. 10 कौशल किट / प्रशिक्षण बैच प्रायोजन')}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] mb-2"
                    />
                    <textarea
                      rows={2}
                      value={donorMessage}
                      onChange={(e) => setDonorMessage(e.target.value)}
                      placeholder={bi('Additional message or remarks (optional)...', 'अतिरिक्त संदेश या टिप्पणी (वैकल्पिक)...')}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 text-[11px] font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#0B2C52]"
                  />
                  <span>{bi('I consent to Future Forge contacting me regarding this support request.', 'मैं सहमत हूँ कि संस्था इस सहयोग प्रस्ताव हेतु संपर्क कर सकती है।')}</span>
                </label>

                {pledgeErr && (
                  <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
                    {pledgeErr}
                  </p>
                )}

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSupportModalOpen(false)}
                    className={`rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Cancel', 'रद्द करें')}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center gap-1.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs font-extrabold text-white disabled:opacity-60 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting
                      ? bi('Processing...', 'प्रक्रिया में...')
                      : bi('Confirm Support Request', 'समर्थन अनुरोध भेजें')}
                  </button>
                </div>
              </form>
            )}
            </div>
          </div>
        </div>
      )}

      {/* TRANSPARENCY & ACCOUNTABILITY REPORTS MODAL */}
      {reportsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="max-w-lg w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <FileBarChart2 className="w-5 h-5 text-[#F26522]" />
                <h3 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Transparency & Accountability Reports', 'पारदर्शिता एवं जवाबदेही रिपोर्ट')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReportsOpen(false)}
                aria-label={bi('Close modal', 'बंद करें')}
                className="p-1 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                {
                  en: 'Annual Progress Report (FY 2024–25)',
                  hi: 'वार्षिक प्रगति रिपोर्ट (वित्तीय वर्ष 2024–25)',
                  metaEn: '50,000+ Youth Education • 2,500+ Villages',
                  metaHi: '50,000+ विद्यार्थी • 2,500+ गाँव',
                  Icon: FileText,
                },
                {
                  en: 'Audited Financial Statement Summary',
                  hi: 'लेखा परीक्षित वित्तीय विवरण सारांश',
                  metaEn: '88.4% Direct Program Allocation',
                  metaHi: '88.4% प्रत्यक्ष कार्यक्रम व्यय',
                  Icon: FileSpreadsheet,
                },
                {
                  en: '12A & 80G Compliance Status',
                  hi: '12A एवं 80G अनुपालन प्रमाणपत्र स्थिति',
                  metaEn: 'Verified Registered Non-Profit Trust',
                  metaHi: 'विधिवत पंजीकृत सामाजिक संस्थान',
                  Icon: ShieldCheck,
                },
              ].map(({ en, hi, metaEn, metaHi, Icon }) => (
                <div
                  key={en}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-5 h-5 text-[#0B2C52] shrink-0" />
                    <div>
                      <p className={`text-xs font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(en, hi)}
                      </p>
                      <p className={`text-[11px] text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(metaEn, metaHi)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F26522] shrink-0" />
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setReportsOpen(false)}
                className={`rounded-lg bg-[#0B2C52] px-4 py-2 text-xs font-bold text-white hover:bg-[#14447A] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Close', 'बंद करें')}
              </button>
            </div>
          </div>
        </div>
      )}

      <HomeFooter />
    </div>
  );
}
