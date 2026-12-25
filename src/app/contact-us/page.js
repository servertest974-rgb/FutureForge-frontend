'use client';

import React, { useEffect, useRef, useState } from 'react';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Handshake,
  Heart,
  Home as HomeIcon,
  LayoutGrid,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Paperclip,
  Phone,
  Plus,
  RotateCw,
  Send,
  Settings,
  ShieldAlert,
  Sprout,
  Tag,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';
import FileUploadField from '@/components/FileUploadField';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const HERO_PILLARS = [
  { en: 'Education', hi: 'शिक्षा', Icon: GraduationCap, color: '#0B2C52' },
  { en: 'Employment', hi: 'रोजगार', Icon: Briefcase, color: '#EA580C' },
  { en: 'Skill Development', hi: 'कौशल विकास', Icon: Settings, color: '#D97706' },
  { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', Icon: Users, color: '#DB2777' },
  { en: 'Rural Development', hi: 'ग्रामीण विकास', Icon: HomeIcon, color: '#16A34A' },
];

const SUBJECT_OPTIONS = [
  { value: 'Education & Scholarships', en: 'Education & Scholarships', hi: 'शिक्षा एवं छात्रवृत्ति' },
  { value: 'Employment & Placement', en: 'Employment & Placement', hi: 'रोजगार एवं प्लेसमेंट' },
  { value: 'Skill Training', en: 'Skill Training', hi: 'कौशल प्रशिक्षण' },
  { value: 'Women Empowerment', en: 'Women Empowerment', hi: 'महिला सशक्तिकरण' },
  { value: 'Rural Development', en: 'Rural Development', hi: 'ग्रामीण विकास' },
  { value: 'Partnership / CSR', en: 'Partnership / CSR', hi: 'साझेदारी / CSR' },
  { value: 'General Inquiry', en: 'General Inquiry', hi: 'सामान्य पूछताछ' },
];

const QUICK_ENQUIRY_CATS = [
  { value: 'Education & Scholarships', en: 'Education & Scholarships', hi: 'शिक्षा एवं छात्रवृत्ति', Icon: GraduationCap, color: '#2563EB', bg: 'bg-blue-50' },
  { value: 'Employment & Placement', en: 'Employment & Placement', hi: 'रोजगार एवं प्लेसमेंट', Icon: Briefcase, color: '#EA580C', bg: 'bg-orange-50' },
  { value: 'Skill Training', en: 'Skill Training', hi: 'कौशल प्रशिक्षण', Icon: Settings, color: '#16A34A', bg: 'bg-emerald-50' },
  { value: 'Women Empowerment', en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', Icon: Users, color: '#7C3AED', bg: 'bg-purple-50' },
  { value: 'Rural Development', en: 'Rural Development', hi: 'ग्रामीण विकास', Icon: HomeIcon, color: '#15803D', bg: 'bg-green-50' },
  { value: 'Partnership / CSR', en: 'Partnership / CSR', hi: 'साझेदारी / CSR', Icon: Handshake, color: '#D97706', bg: 'bg-amber-50' },
];

const CAPTCHA_POOL = ['F7K9D', 'H4M8P', 'R3W6N', 'C9T2X', 'J5V7B', 'K8N4Q'];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  state: '',
  district: '',
  cityVillage: '',
  subject: '',
  message: '',
  agreedToTerms: true,
  captchaInput: '',
};

export default function ContactUsPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const formRef = useRef(null);
  const fullNameRef = useRef(null);
  const highlightTimerRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [emailVerification, setEmailVerification] = useState(null);
  const [attachment, setAttachment] = useState(null);
  const [captchaIdx, setCaptchaIdx] = useState(0);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapExpanded, setMapExpanded] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [siteInfo, setSiteInfo] = useState(null);
  const [formHighlight, setFormHighlight] = useState(false);
  const [formNotice, setFormNotice] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/site-settings`)
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.settings) setSiteInfo(data.settings);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const { hash } = window.location;
    if (hash === '#contact-details' || hash === '#contact-form') {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const activeCaptcha = CAPTCHA_POOL[captchaIdx];

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'email') setEmailVerification(null);
    const nextValue =
      name === 'mobile'
        ? String(value || '').replace(/\D/g, '').slice(0, 10)
        : type === 'checkbox'
        ? checked
        : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleQuickCategorySelect = (subjectValue, emailHint = false) => {
    setForm((prev) => ({ ...prev, subject: subjectValue }));
    setErrorMsg('');
    setFormNotice({ subject: subjectValue, emailHint });
    setFormHighlight(true);
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => setFormHighlight(false), 2000);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      fullNameRef.current?.focus({ preventScroll: true });
    }, 300);
  };

  const refreshCaptcha = () => {
    setCaptchaIdx((prev) => (prev + 1) % CAPTCHA_POOL.length);
    setForm((prev) => ({ ...prev, captchaInput: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setTicketId('');

    if (!emailVerification || emailVerification.email !== form.email.trim().toLowerCase()) {
      setErrorMsg(bi('Please verify your email first.', 'कृपया पहले अपना ईमेल सत्यापित करें।'));
      return;
    }

    if (form.captchaInput.trim().toUpperCase() !== activeCaptcha) {
      setErrorMsg(
        bi('Security code does not match. Please try again.', 'सुरक्षा कोड मेल नहीं खा रहा है। कृपया फिर प्रयास करें।')
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/contact-inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          mobile: form.mobile.trim(),
          email: form.email.trim(),
          emailVerificationToken: emailVerification.token,
          state: form.state.trim(),
          district: form.district.trim(),
          cityVillage: form.cityVillage.trim(),
          enquiryCategory: form.subject || 'General Inquiry',
          subject: form.subject || 'General Inquiry',
          message: form.message.trim(),
          attachment,
          agreedToTerms: form.agreedToTerms,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED' || res.status >= 500) setEmailVerification(null);
        throw new Error(data.message || bi('Could not submit inquiry.', 'संदेश भेजा नहीं जा सका।'));
      }
      setTicketId(data.inquiryId || data.registrationId);
      setFormNotice(null);
      setForm(INITIAL_FORM);
      setEmailVerification(null);
      setAttachment(null);
      refreshCaptcha();
    } catch (err) {
      setErrorMsg(
        err.message || bi('Unable to submit message right now.', 'अभी संदेश नहीं भेजा जा सका। कृपया फिर प्रयास करें।')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <HomeNavbar />

      <main>
        {/* 1. HERO BANNER + OVERLAPPING 5-PILLAR FLOATING STRIP */}
        <section className="relative mx-auto max-w-[1360px] pb-7">
          <div className="relative overflow-hidden bg-[#082B52] text-white min-h-[260px] flex items-center">
            <div
              className="absolute inset-0 lg:left-[34%]"
              style={{
                maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
              }}
            >
              <img
                src="/assets/hero-youth.png"
                alt={bi('Future Forge Team and Citizens', 'फ्यूचर फोर्ज समुदाय')}
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <div
              className="lg:hidden absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(7,35,68,0.92) 0%, rgba(10,43,82,0.72) 55%, rgba(11,44,82,0.28) 100%)',
              }}
            />

            <div className="relative z-10 px-5 py-7 sm:px-8 lg:px-10 max-w-[540px]">
              <h1
                className={`text-3xl sm:text-4xl font-black text-[#FACC15] leading-tight drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Contact Us', 'संपर्क करें')}
              </h1>
              <p
                className={`mt-2.5 text-sm sm:text-[15px] font-semibold leading-relaxed text-slate-100 ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Contact us with your suggestions, support, partnerships or any information. Together, we work toward education, skills, employment and empowered communities.',
                  'अपने सुझाव, सहयोग, साझेदारी या किसी भी जानकारी के लिए हमसे संपर्क करें। हम मिलकर शिक्षा, कौशल, रोजगार और सशक्त समुदायों के निर्माण की दिशा में कार्य करते हैं।'
                )}
              </p>

              {/* Ragged Saffron Orange Brush Strip */}
              <div className="mt-4 inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-2 shadow-lg -rotate-[0.6deg] border border-orange-300/40">
                <span className={`text-xs sm:text-sm font-black text-white ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Get in Touch with Future Forge', 'फ्यूचर फोर्ज से जुड़ें')}
                </span>
              </div>
            </div>
          </div>

          {/* Floating 5-Pillar Bar Overlapping Hero Bottom */}
          <div className="relative z-20 mx-auto max-w-[1160px] px-4 -mt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white py-2.5 px-2 shadow-md">
              {HERO_PILLARS.map(({ en, hi, Icon, color }) => (
                <div key={en} className="flex items-center justify-center gap-2.5 px-3 py-1.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 border border-slate-200"
                  >
                    <Icon className="h-4 w-4" style={{ color }} />
                  </span>
                  <span className={`text-xs font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(en, hi)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. CONTACT FUTURE Forge HEADER + 5 INFO CARDS + SOCIAL STRIP */}
        <section
          id="contact-details"
          className="mx-auto max-w-[1360px] px-4 pb-5 sm:px-6 lg:px-8 scroll-mt-24 lg:scroll-mt-36 xl:scroll-mt-32"
        >
          <div className="text-center max-w-3xl mx-auto mb-5">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-12 sm:w-16 bg-[#F26522]" />
              <h2
                className={`text-xl sm:text-2xl font-black text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Contact Future Forge', 'फ्यूचर फोर्ज से संपर्क करें')}
              </h2>
              <span className="h-[2px] w-12 sm:w-16 bg-[#F26522]" />
            </div>
            <p className={`mt-1.5 text-xs sm:text-[13px] font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
              {bi(
                'For any queries, suggestions, support, CSR partnership or collaboration on social development initiatives, feel free to reach out to us.',
                'आपके प्रश्न, सुझाव, सहयोग, CSR साझेदारी या सामाजिक विकास से जुड़े किसी भी प्रस्ताव के लिए हमसे अवश्य संपर्क करें।'
              )}
            </p>
          </div>

          {/* 5 Contact Info Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Address */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F26522] text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <h3 className={`text-xs sm:text-[13px] font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Address', 'मुख्यालय का पता')}
                </h3>
              </div>
              <p className={`text-[11.5px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Future Forge', 'फ्यूचर फोर्ज')}
              </p>
              <p className={`mt-1 text-[11px] leading-relaxed text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Ward 12, Chand Road, In front of Shriram Engineering, Chourai, Dist. Chhindwara, Madhya Pradesh, 489115',
                  'वार्ड 12, चाँद रोड, श्रीराम इंजीनियरिंग के सामने, चौरई, जिला छिंदवाड़ा, मध्य प्रदेश - 489115'
                )}
              </p>
            </div>

            {/* Phone */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16A34A] text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <h3 className={`text-xs sm:text-[13px] font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Phone', 'फ़ोन')}
                </h3>
              </div>
              <div className="space-y-1 text-[12px] font-bold text-[#0B2C52]">
                <a href="tel:+916266909267" className="block hover:text-[#F26522] transition">
                  +91 62669 09267
                </a>
                <p className="text-[11px] font-semibold text-slate-600">6266909267</p>
              </div>
              <p className={`mt-1.5 text-[10.5px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('(Weekdays Only)', '(केवल कार्य दिवस)')}
              </p>
            </div>

            {/* Email */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <h3 className={`text-xs sm:text-[13px] font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Email', 'ईमेल')}
                </h3>
              </div>
              <div className="space-y-1 text-[11px] font-semibold text-slate-700 break-all">
                <a href="mailto:hariom@futureforge.in" className="block hover:text-[#F26522] transition">
                  hariom@futureforge.in
                </a>
                <a href="mailto:support@futureforge.in" className="block hover:text-[#F26522] transition">
                  support@futureforge.in
                </a>
                <a href="mailto:partnerships@futureforge.in" className="block hover:text-[#F26522] transition">
                  partnerships@futureforge.in
                </a>
              </div>
            </div>

            {/* Website */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7C3AED] text-white shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <h3 className={`text-xs sm:text-[13px] font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Website', 'वेबसाइट')}
                </h3>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1D4ED8] hover:text-[#F26522] break-all underline"
              >
                www.futureforge.in
                <ExternalLink className="w-3 h-3 shrink-0" />
              </Link>
            </div>

            {/* Office Hours */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DB2777] text-white shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <h3 className={`text-xs sm:text-[13px] font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Office Hours', 'कार्य समय')}
                </h3>
              </div>
              <p className={`text-[11.5px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Monday – Saturday', 'सोमवार – शनिवार')}
              </p>
              <p className={`text-[11px] font-semibold text-slate-700 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('9:30 AM – 6:00 PM', 'प्रातः 9:30 बजे – सायं 6:00 बजे')}
              </p>
              <p className={`mt-1 text-[10.5px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('(Closed on Sundays & Public Holidays)', '(रविवार एवं सार्वजनिक अवकाश पर बंद)')}
              </p>
            </div>
          </div>

          {/* Social & Partnership Bar */}
          <div className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`text-xs font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Follow Us on Social Media', 'हमें सोशल मीडिया पर फॉलो करें')}
              </span>
              <div className="flex items-center gap-2">
                {[
                  {
                    name: 'Facebook',
                    key: 'facebookUrl',
                    bg: '#1877F2',
                    text: 'f',
                    fallback: 'https://www.facebook.com/profile.php?id=61597252374355',
                    placeholders: ['https://www.facebook.com', 'https://facebook.com'],
                  },
                  {
                    name: 'Instagram',
                    key: 'instagramUrl',
                    bg: '#E4405F',
                    text: 'IG',
                    fallback: 'https://www.instagram.com',
                  },
                  {
                    name: 'YouTube',
                    key: 'youtubeUrl',
                    bg: '#FF0000',
                    text: '▶',
                    fallback: 'https://www.youtube.com/@future_forge_001',
                    placeholders: ['https://www.youtube.com', 'https://youtube.com'],
                  },
                  {
                    name: 'X',
                    key: 'twitterUrl',
                    bg: '#0F172A',
                    text: '𝕏',
                    fallback: 'https://x.com/future_forge001',
                    placeholders: ['https://x.com', 'https://twitter.com'],
                  },
                  {
                    name: 'WhatsApp',
                    bg: '#25D366',
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.88 2.4 1.01 2.57c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.28z" />
                      </svg>
                    ),
                    fallback: 'https://wa.me/916266909267',
                  },
                ].map((s) => {
                  const rawUrl = s.key ? String(siteInfo?.[s.key] || '').trim() : '';
                  const normalizedUrl = rawUrl.replace(/\/+$/, '').toLowerCase();
                  const isBarePlaceholder =
                    Array.isArray(s.placeholders) && s.placeholders.includes(normalizedUrl);
                  const href = !rawUrl || isBarePlaceholder ? s.fallback : rawUrl;
                  return (
                    <a
                      key={s.name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      style={{ backgroundColor: s.bg }}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black text-white shadow-xs hover:scale-110 transition"
                    >
                      {s.icon || s.text}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 border-t md:border-t-0 md:border-l border-slate-200 pt-2.5 md:pt-0 md:pl-5">
              <div className="flex items-center gap-2">
                <Handshake className="w-5 h-5 text-[#EA580C]" />
                <span className={`text-xs font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('For Partnership / Collaboration', 'साझेदारी / सहयोग के लिए')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleQuickCategorySelect('Partnership / CSR', true)}
                className={`inline-flex items-center gap-1.5 rounded-lg border border-orange-300 bg-orange-50/70 hover:bg-[#F26522] hover:text-white px-4 py-1.5 text-xs font-extrabold text-[#C2410C] cursor-pointer transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                {bi('Email Us Now', 'ईमेल भेजें')}
              </button>
            </div>
          </div>
        </section>

        {/* 3. MAIN 2-COLUMN WORKSPACE: CONTACT FORM (LEFT 6) + LOCATION MAP & QUICK CATEGORIES (RIGHT 6) */}
        <section className="mx-auto max-w-[1360px] px-4 pb-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* LEFT 6 COLS: CONTACT FORM */}
            <div
              id="contact-form"
              ref={formRef}
              className={`lg:col-span-6 rounded-xl border bg-white p-5 shadow-sm flex flex-col justify-between scroll-mt-24 lg:scroll-mt-36 xl:scroll-mt-32 transition-all duration-300 ${
                formHighlight
                  ? 'border-[#F26522] ring-2 ring-[#F26522]/40'
                  : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F26522] text-white shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Contact Form', 'संपर्क फॉर्म')}
                  </h2>
                </div>
                <p className={`text-xs text-slate-600 mb-4 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Write to us and our team will get back to you soon.',
                    'हमें लिखें और हमारी टीम शीघ्र ही आपसे संपर्क करेगी।'
                  )}
                </p>

                {ticketId && (
                  <div
                    role="status"
                    className="mb-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <p className={isHi ? 'font-devanagari' : ''}>
                      <strong>
                        {bi('Message sent successfully!', 'आपका संदेश सफलतापूर्वक भेज दिया गया!')}
                      </strong>{' '}
                      <span>
                        {bi('Reference Ticket ID:', 'संदर्भ टिकट आईडी:')}{' '}
                        <b className="font-mono">{ticketId}</b>
                      </span>
                    </p>
                  </div>
                )}

                {formNotice && (
                  <div
                    role="status"
                    className="mb-3 flex items-start justify-between gap-2 rounded-lg border border-orange-200 bg-orange-50/70 px-3 py-2.5 text-xs text-[#9A3412]"
                  >
                    <p className={isHi ? 'font-devanagari' : ''}>
                      {(() => {
                        const matched = SUBJECT_OPTIONS.find((opt) => opt.value === formNotice.subject);
                        const subjectLabel = matched ? bi(matched.en, matched.hi) : formNotice.subject;
                        return formNotice.emailHint ? (
                          <>
                            <strong>{subjectLabel}</strong>{' '}
                            {bi('selected — fill the form below or email ', 'चुना गया — नीचे फॉर्म भरें या सीधे ')}
                            <a
                              href="mailto:partnerships@futureforge.in?subject=Partnership%20%2F%20Collaboration%20Enquiry"
                              className="font-bold underline hover:text-[#F26522]"
                            >
                              partnerships@futureforge.in
                            </a>
                            {bi('.', ' पर ईमेल करें।')}
                          </>
                        ) : (
                          <>
                            <strong>{subjectLabel}</strong>{' '}
                            {bi('selected — please fill in the form below.', 'चुना गया — कृपया नीचे फॉर्म भरें।')}
                          </>
                        );
                      })()}
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormNotice(null)}
                      aria-label={bi('Dismiss notice', 'सूचना बंद करें')}
                      className="text-[#9A3412]/70 hover:text-[#9A3412] font-bold leading-none cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Full Name', 'पूरा नाम')} <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex items-center rounded-md border border-slate-300 px-2.5 py-2 focus-within:border-[#0B2C52]">
                        <User className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <input
                          ref={fullNameRef}
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={handleFieldChange}
                          placeholder={bi('Enter your full name', 'अपना पूरा नाम लिखें')}
                          className={`w-full text-xs text-slate-800 outline-none ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Email', 'ईमेल')} <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex items-center rounded-md border border-slate-300 px-2.5 py-2 focus-within:border-[#0B2C52]">
                        <Mail className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleFieldChange}
                          placeholder={bi('Enter your email address', 'अपना ईमेल दर्ज करें')}
                          className={`w-full text-xs text-slate-800 outline-none ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        />
                      </div>
                      <EmailOtpVerification email={form.email} apiBase={API_BASE} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Mobile Number', 'मोबाइल नंबर')} <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex items-center rounded-md border border-slate-300 px-2.5 py-2 focus-within:border-[#0B2C52]">
                        <Phone className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <input
                          id="contact-mobile"
                          name="mobile"
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          value={form.mobile}
                          onChange={handleFieldChange}
                          placeholder={bi('Enter 10-digit mobile number', '10 अंकों का मोबाइल नंबर लिखें')}
                          className={`w-full text-xs text-slate-800 outline-none ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Subject', 'विषय')} <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex items-center rounded-md border border-slate-300 px-2.5 py-2 focus-within:border-[#0B2C52]">
                        <Tag className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <select
                          id="contact-subject"
                          name="subject"
                          required
                          value={form.subject}
                          onChange={handleFieldChange}
                          className={`w-full bg-transparent text-xs text-slate-800 outline-none ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <option value="">{bi('Select a subject', 'विषय चुनें')}</option>
                          {SUBJECT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {bi(opt.en, opt.hi)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="contact-state" className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi('State', 'राज्य')}
                      </label>
                      <input
                        id="contact-state"
                        name="state"
                        type="text"
                        value={form.state}
                        onChange={handleFieldChange}
                        placeholder={bi('e.g. Madhya Pradesh', 'उदा. मध्य प्रदेश')}
                        className={`w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-district" className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi('District', 'जिला')}
                      </label>
                      <input
                        id="contact-district"
                        name="district"
                        type="text"
                        value={form.district}
                        onChange={handleFieldChange}
                        placeholder={bi('Enter district', 'जिला लिखें')}
                        className={`w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-cityVillage" className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi('Village / City', 'गाँव / शहर')}
                      </label>
                      <input
                        id="contact-cityVillage"
                        name="cityVillage"
                        type="text"
                        value={form.cityVillage}
                        onChange={handleFieldChange}
                        placeholder={bi('Enter village or city', 'गाँव या शहर')}
                        className={`w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className={`block text-[11.5px] font-bold text-[#0B2C52] mb-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Message', 'संदेश')} <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleFieldChange}
                      placeholder={bi(
                        'Type your message, query or suggestion here...',
                        'अपना संदेश, प्रश्न या सुझाव यहाँ लिखें...'
                      )}
                      className={`w-full rounded-md border border-slate-300 p-2.5 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    />
                  </div>

                  {/* Attachment + Security Captcha */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <FileUploadField
                      apiBase={API_BASE}
                      category="contact-attachment"
                      value={attachment}
                      onChange={setAttachment}
                      isHi={isHi}
                      bi={bi}
                    />

                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                      <label
                        htmlFor="contact-captcha"
                        className={`block text-[10.5px] font-bold text-[#0B2C52] mb-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <ShieldAlert className="inline w-3.5 h-3.5 text-[#16A34A] mr-1" />
                        {bi('Security Code / Captcha', 'सुरक्षा कोड / कैप्चा')}{' '}
                        <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="select-none rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-black tracking-widest text-[#0B2C52]">
                          {activeCaptcha}
                        </span>
                        <button
                          type="button"
                          onClick={refreshCaptcha}
                          aria-label={bi('Refresh security code', 'नया कोड प्राप्त करें')}
                          className="p-1 text-slate-500 hover:text-[#F26522] transition"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <input
                          id="contact-captcha"
                          name="captchaInput"
                          type="text"
                          required
                          maxLength={6}
                          value={form.captchaInput}
                          onChange={handleFieldChange}
                          placeholder={bi('Enter code', 'कोड लिखें')}
                          className={`min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs uppercase outline-none focus:border-[#0B2C52] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                      <label className="flex items-start gap-2 text-[11px] font-semibold text-slate-700 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          name="agreedToTerms"
                          checked={form.agreedToTerms}
                          onChange={handleFieldChange}
                          required
                          className="mt-0.5 h-3.5 w-3.5 accent-[#0B2C52]"
                        />
                        <span className={isHi ? 'font-devanagari' : ''}>
                          {bi(
                            'I agree to the Privacy Policy and consent to Future Forge contacting me regarding this enquiry. (We never ask for Aadhaar or bank details.)',
                            'मैं गोपनीयता नीति से सहमत हूँ। (संस्था कभी भी आधार कार्ड या बैंक खाता विवरण नहीं माँगती।)'
                          )}
                        </span>
                      </label>

                  {errorMsg && (
                    <p
                      role="alert"
                      className={`rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] px-5 py-2.5 text-sm font-extrabold text-white shadow transition disabled:opacity-60 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    {submitting
                      ? bi('Sending...', 'भेजा जा रहा है...')
                      : bi('Send Message', 'संदेश भेजें')}
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT 6 COLS: LOCATION MAP + QUICK ENQUIRY CATEGORIES */}
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
              {/* Our Location Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-[#7C3AED]" />
                  <h2 className={`text-sm sm:text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Our Location', 'हमारा स्थान')}
                  </h2>
                </div>

                {/* Styled Chourai, Dist. Chhindwara Vector Map */}
                <div
                  className={`relative overflow-hidden rounded-lg border border-slate-200 bg-[#EBF3E8] transition-all ${
                    mapExpanded ? 'h-72' : 'h-48'
                  }`}
                >
                  <svg
                    viewBox="0 0 600 260"
                    style={{ transform: `scale(${mapZoom})`, transformOrigin: '55% 48%' }}
                    className="h-full w-full transition-transform duration-200"
                    role="img"
                    aria-label={bi(
                      'Map of Future Forge Chourai Chhindwara',
                      'चौरई, जिला छिंदवाड़ा मानचित्र'
                    )}
                  >
                    {/* Urban blocks & parks */}
                    <rect width="600" height="260" fill="#EFF3F6" />
                    <polygon points="30,10 155,10 155,95 30,95" fill="#DCEFD8" />
                    <polygon points="210,12 370,12 365,98 215,98" fill="#E3F2E0" />
                    <polygon points="395,20 550,20 545,140 390,140" fill="#DCEFD8" />
                    <polygon points="20,175 180,175 180,250 20,250" fill="#E4F0DB" />
                    {/* Secondary roads */}
                    <path d="M0,105 L600,85" stroke="#FFFFFF" strokeWidth="9" />
                    <path d="M180,0 L165,260" stroke="#FFFFFF" strokeWidth="9" />
                    <path d="M380,0 L365,260" stroke="#FFFFFF" strokeWidth="8" />
                    <path d="M275,0 L285,220" stroke="#FFFFFF" strokeWidth="6" />
                    {/* Chand Road highway strip */}
                    <path d="M0,158 C180,192 420,195 600,170" stroke="#FDE047" strokeWidth="14" fill="none" />
                    <path d="M0,158 C180,192 420,195 600,170" stroke="#F59E0B" strokeWidth="2" fill="none" />

                    {/* Area Labels */}
                    <text x="105" y="54" fill="#334155" fontSize="14" fontWeight="700" textAnchor="middle">
                      {bi('Ward 12, Chourai', 'वार्ड 12, चौरई')}
                    </text>
                    <text x="462" y="138" fill="#334155" fontSize="12.5" fontWeight="700" textAnchor="middle">
                      {bi('Dist. Chhindwara', 'जिला छिंदवाड़ा')}
                    </text>
                    <text x="200" y="198" fill="#78350F" fontSize="11" fontWeight="700" textAnchor="middle">
                      {bi('Chand Road (MP - 489115)', 'चाँद रोड (म.प्र. - 489115)')}
                    </text>

                    {/* Landmark Badge */}
                    <g transform="translate(86, 122)">
                      <circle cx="0" cy="8" r="10" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
                      <text x="0" y="12" fill="#FFFFFF" fontSize="10" fontWeight="900" textAnchor="middle">H</text>
                      <text x="16" y="6" fill="#0F172A" fontSize="11" fontWeight="700">
                        {bi('Shriram Engineering', 'श्रीराम इंजीनियरिंग')}
                      </text>
                      <text x="16" y="19" fill="#475569" fontSize="10" fontWeight="600">
                        {bi('(In Front Landmark)', '(सामने स्थित)')}
                      </text>
                    </g>

                    {/* Crimson Head Office Pin */}
                    <g transform="translate(285, 86)">
                      <path
                        d="M0,-22 C-9,-22 -16,-15 -16,-6 C-16,6 0,20 0,20 C0,20 16,6 16,-6 C16,-15 9,-22 0,-22 Z"
                        fill="#DC2626"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <circle cx="0" cy="-7" r="5" fill="#FFFFFF" />
                      <rect x="20" y="-22" width="166" height="36" rx="6" fill="#B91C1C" />
                      <text x="29" y="-6" fill="#FFFFFF" fontSize="11" fontWeight="800">
                        {bi('Future Forge', 'फ्यूचर फोर्ज')}
                      </text>
                      <text x="29" y="8" fill="#FEE2E2" fontSize="9.5" fontWeight="600">
                        {bi('(Head Office)', '(मुख्यालय)')}
                      </text>
                    </g>
                  </svg>

                  {/* Map Controls (+ / - / Expand) */}
                  <button
                    type="button"
                    onClick={() => setMapExpanded((prev) => !prev)}
                    aria-label={bi('Toggle map size', 'मानचित्र आकार बदलें')}
                    className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded bg-white text-slate-700 shadow hover:text-[#F26522]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-2.5 right-2.5 flex flex-col overflow-hidden rounded border border-slate-200 bg-white shadow">
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                      aria-label={bi('Zoom in map', 'ज़ूम इन')}
                      className="p-1.5 text-slate-700 hover:bg-slate-100 border-b border-slate-200"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                      aria-label={bi('Zoom out map', 'ज़ूम आउट')}
                      className="p-1.5 text-slate-700 hover:bg-slate-100"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center gap-2 text-xs">
                  <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className={`font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Directions:', 'दिशा-निर्देश:')}
                  </span>
                  <a
                    href="https://maps.google.com/?q=Ward+12+Chand+Road+Chourai+Chhindwara+Madhya+Pradesh+489115"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1 font-bold text-[#1D4ED8] hover:text-[#F26522] underline ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Get Directions on Google Maps', 'Google Maps पर दिशा प्राप्त करें')}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Quick Enquiry Categories Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <LayoutGrid className="w-4 h-4 text-[#7C3AED]" />
                  <h2 className={`text-sm sm:text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Quick Enquiry Categories', 'त्वरित पूछताछ श्रेणियाँ')}
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {QUICK_ENQUIRY_CATS.map(({ value, en, hi, Icon, color, bg }) => {
                    const active = form.subject === value;
                    return (
                      <button
                        type="button"
                        key={value}
                        onClick={() => handleQuickCategorySelect(value)}
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-2.5 text-left transition hover:-translate-y-0.5 hover:shadow-xs ${
                          active
                            ? 'border-[#F26522] bg-orange-50/40 ring-1 ring-[#F26522]'
                            : 'border-slate-200 bg-[#F8FAFC] hover:border-[#F26522]'
                        }`}
                      >
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${bg}`}>
                          <Icon className="w-4 h-4" style={{ color }} />
                        </span>
                        <span
                          className={`text-[11px] font-extrabold leading-snug text-[#0B2C52] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(en, hi)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. BOTTOM COMMUNITY SUPPORT BANNER BAR */}
        <section className="mx-auto max-w-[1360px] px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 rounded-xl border border-amber-200 bg-gradient-to-r from-[#FFF6EC] via-white to-[#FFF6EC] px-5 py-3.5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#16A34A]">
                <Sprout className="w-5 h-5" />
              </span>
              <p className={`text-xs sm:text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Your support is a strong link towards creating positive change in society.',
                  'आपका सहयोग, समाज में सकारात्मक बदलाव की एक मजबूत कड़ी है।'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              <Link
                href="/support-us"
                className={`inline-flex items-center gap-2 text-xs font-extrabold text-[#0B2C52] hover:text-[#F26522] transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                  <Handshake className="w-4 h-4" />
                </span>
                {bi('Support Our Work', 'सहयोग करें')}
              </Link>

              <Link
                href="/registration?type=Volunteer"
                className={`inline-flex items-center gap-2 text-xs font-extrabold text-[#0B2C52] hover:text-[#F26522] transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-[#EA580C]">
                  <UserPlus className="w-4 h-4" />
                </span>
                {bi('Become a Volunteer', 'स्वयंसेवक बनें')}
              </Link>

              <Link
                href="/support-us?action=donate"
                className={`inline-flex items-center gap-2 text-xs font-extrabold text-[#0B2C52] hover:text-[#F26522] transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-50 text-[#E11D48]">
                  <Heart className="w-4 h-4" />
                </span>
                {bi('Donate Now', 'दान करें')}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
