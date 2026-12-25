'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Handshake,
  Headphones,
  HeartHandshake,
  Home as HomeIcon,
  KeyRound,
  Loader2,
  LogIn,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  RotateCcw,
  Settings,
  ShieldCheck,
  User,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import PortalBrandHeader from '@/components/PortalBrandHeader';
import PortalAuthenticatedView from '@/components/PortalAuthenticatedView';
import { findFormConfig } from '@/data/registrationFormsConfig';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';
const PORTAL_TOKEN_KEY = 'fff_portal_token';

const TOP_LOGIN_OPTIONS = [
  {
    value: 'Member Registration',
    queryKey: 'Member',
    en: 'Member Login',
    hi: 'सदस्य लॉगिन',
    roleDescEn: 'Access membership ID card, community chapters, and annual meet updates.',
    roleDescHi: 'सदस्यता आईडी, सामुदायिक अध्याय और कार्यक्रम अपडेट देखें।',
    icon: Users,
    color: '#F26522',
    tint: '#FFF7ED',
  },
  {
    value: 'Student Registration',
    queryKey: 'Student',
    en: 'Student Login',
    hi: 'छात्र लॉगिन',
    roleDescEn: 'Track scholarship status, learning modules, and career counseling sessions.',
    roleDescHi: 'छात्रवृत्ति स्थिति, अध्ययन सामग्री और करियर परामर्श सत्र देखें।',
    icon: GraduationCap,
    color: '#6D28D9',
    tint: '#F5F3FF',
  },
  {
    value: 'Job Seeker Registration',
    queryKey: 'Job Seeker',
    en: 'Job Seeker Login',
    hi: 'रोजगार अभ्यर्थी लॉगिन',
    roleDescEn: 'View job application status, placement drives, and skill interview invites.',
    roleDescHi: 'नौकरी आवेदन स्थिति, रोजगार मेले और साक्षात्कार आमंत्रण देखें।',
    icon: Briefcase,
    color: '#D97706',
    tint: '#FFFBEB',
  },
  {
    value: 'Employer Registration',
    queryKey: 'Employer',
    en: 'Employer Login',
    hi: 'नियोक्ता लॉगिन',
    roleDescEn: 'Manage company hiring requests, skilled candidate shortlists, and interviews.',
    roleDescHi: 'कंपनी भर्ती अनुरोध और प्रशिक्षित उम्मीदवारों की सूची प्रबंधित करें।',
    icon: Building2,
    color: '#2563EB',
    tint: '#EFF6FF',
  },
  {
    value: 'Skill Development Registration',
    queryKey: 'Skill Development',
    en: 'Skill Development Login',
    hi: 'कौशल विकास लॉगिन',
    roleDescEn: 'View enrolled trade batches, attendance progress, and NSDC certification.',
    roleDescHi: 'प्रशिक्षण बैच, उपस्थिति प्रगति और प्रमाणपत्र विवरण देखें।',
    icon: Settings,
    color: '#16A34A',
    tint: '#F0FDF4',
  },
  {
    value: 'Women Empowerment Registration',
    queryKey: 'Women Empowerment',
    en: 'Women Empowerment Login',
    hi: 'महिला सशक्तिकरण लॉगिन',
    roleDescEn: 'Access SHG micro-enterprise resources, training batches, and welfare support.',
    roleDescHi: 'स्व-सहायता समूह संसाधन, प्रशिक्षण बैच और कल्याण योजना सहायता देखें।',
    icon: User,
    color: '#DB2777',
    tint: '#FDF2F8',
  },
];

const BOTTOM_LOGIN_OPTIONS = [
  {
    value: 'Volunteer Registration',
    queryKey: 'Volunteer',
    en: 'Volunteer Login',
    hi: 'स्वयंसेवक लॉगिन',
    roleDescEn: 'View your Volunteer ID, assigned district role, camp schedule, and verification status.',
    roleDescHi: 'अपनी स्वयंसेवक आईडी, आवंटित भूमिका, शिविर कार्यक्रम और सत्यापन स्थिति देखें।',
    icon: HeartHandshake,
    color: '#7C3AED',
    tint: '#F5F3FF',
  },
  {
    value: 'Village Representative Registration',
    queryKey: 'Village Representative',
    en: 'Village Rep Login',
    hi: 'ग्राम प्रतिनिधि लॉगिन',
    roleDescEn: 'Coordinate village outreach camps, beneficiary verification, and scheme drives.',
    roleDescHi: 'ग्राम शिविर समन्वय, लाभार्थी सहायता और सरकारी योजना अभियान देखें।',
    icon: HomeIcon,
    color: '#15803D',
    tint: '#F0FDF4',
  },
  {
    value: 'Mentor Registration',
    queryKey: 'Mentor',
    en: 'Mentor Login',
    hi: 'मार्गदर्शक (मेंटर) लॉगिन',
    roleDescEn: 'Manage youth mentorship cohorts, counseling schedules, and guidance notes.',
    roleDescHi: 'युवा मार्गदर्शन समूह, परामर्श समय-सारिणी और सत्र नोट्स प्रबंधित करें।',
    icon: UserCheck,
    color: '#EA580C',
    tint: '#FFF7ED',
  },
  {
    value: 'Partnership Registration',
    queryKey: 'Partnership',
    en: 'Partnership Login',
    hi: 'साझेदारी (पार्टनरशिप) लॉगिन',
    roleDescEn: 'Track CSR collaborations, institutional MOUs, and impact reports.',
    roleDescHi: 'सीएसआर सहयोग, संस्थागत साझेदारी और प्रभाव रिपोर्ट देखें।',
    icon: Handshake,
    color: '#15803D',
    tint: '#F0FDF4',
  },
  {
    value: 'Newsletter Subscription',
    queryKey: 'Newsletter',
    en: 'Newsletter Login',
    hi: 'न्यूज़लेटर पोर्टल लॉगिन',
    roleDescEn: 'Manage your email alerts, district announcements, and digest preferences.',
    roleDescHi: 'अपने ईमेल अलर्ट, जिला सूचनाएँ और न्यूज़लेटर प्राथमिकताएँ प्रबंधित करें।',
    icon: Mail,
    color: '#0284C7',
    tint: '#F0F9FF',
  },
  {
    value: 'Entrepreneurship Registration',
    queryKey: 'Entrepreneurship',
    en: 'Entrepreneurship Login',
    hi: 'उद्यमिता लॉगिन',
    roleDescEn: 'Track MSME guidance, startup mentorship requests, and self-employment updates.',
    roleDescHi: 'एमएसएमई मार्गदर्शन, स्टार्टअप सहायता और स्वरोजगार अपडेट देखें।',
    icon: Rocket,
    color: '#0D9488',
    tint: '#F0FDFA',
  },
];

const ALL_LOGIN_OPTIONS = [...TOP_LOGIN_OPTIONS, ...BOTTOM_LOGIN_OPTIONS];

const controlClass =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';

function FieldLabel({ label, required = false, htmlFor, isHi }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`mb-1.5 block text-[12px] font-bold leading-tight text-[#0B2C52] ${
        isHi ? 'font-devanagari' : ''
      }`}
    >
      <span>{label}</span>
      {required && (
        <span className="ml-1 text-rose-600" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

function SecurityShieldIllustration() {
  return (
    <svg viewBox="0 0 130 96" className="h-20 w-28 shrink-0 hidden sm:block" aria-hidden="true">
      <path
        d="M8,62 C18,38 58,28 118,35 C126,38 128,58 114,68 C78,80 28,84 10,72 Z"
        fill="#FDBA74"
        opacity="0.7"
      />
      <path
        d="M14,66 C34,50 84,42 122,49 C125,53 116,71 92,76 C52,82 22,82 14,66 Z"
        fill="#FB923C"
        opacity="0.45"
      />
      <g transform="translate(38 10) rotate(-6)">
        <path
          d="M27,2 L52,11 L52,35 C52,52 40,64 27,70 C14,64 2,52 2,35 L2,11 Z"
          fill="#0B2C52"
        />
        <path
          d="M27,7 L46,14 L46,35 C46,48 37,58 27,63 C17,58 8,48 8,35 L8,14 Z"
          fill="#FFFFFF"
        />
        <rect x="19" y="29" width="16" height="14" rx="3" fill="#F26522" />
        <path
          d="M22,29 V24 C22,20.5 32,20.5 32,24 V29"
          fill="none"
          stroke="#0B2C52"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="27" cy="36" r="2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const loginPanelRef = useRef(null);

  const [loginType, setLoginType] = useState('Volunteer Registration');
  const [authMethod, setAuthMethod] = useState('id'); // 'id' | 'dob' | 'password'
  const [registrationId, setRegistrationId] = useState('');
  const [mobile, setMobile] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(true);

  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [portalToken, setPortalToken] = useState('');
  const [portalUser, setPortalUser] = useState(null);
  const [portalData, setPortalData] = useState(null);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotMobile, setForgotMobile] = useState('');
  const [forgotDob, setForgotDob] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMatches, setForgotMatches] = useState([]);
  const [forgotErr, setForgotErr] = useState('');
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetPending, setResetPending] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [resetError, setResetError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get('type');
    if (typeParam) {
      const match = ALL_LOGIN_OPTIONS.find(
        (opt) =>
          opt.queryKey.toLowerCase() === typeParam.toLowerCase() ||
          opt.value.toLowerCase() === typeParam.toLowerCase()
      );
      if (match) setLoginType(match.value);
    }

    let savedToken = '';
    try {
      savedToken = window.localStorage.getItem(PORTAL_TOKEN_KEY) || '';
    } catch {
      savedToken = '';
    }

    if (!savedToken) {
      setCheckingSession(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${savedToken}` },
        });
        const data = await res.json();
        if (!res.ok || !data.user) {
          throw new Error('Expired');
        }
        setPortalToken(savedToken);
        setPortalUser(data.user);
        setPortalData(data.portalData || null);
      } catch {
        try {
          window.localStorage.removeItem(PORTAL_TOKEN_KEY);
        } catch {
          // Ignore storage failures
        }
      } finally {
        setCheckingSession(false);
      }
    })();
  }, []);

  const selectedMeta =
    ALL_LOGIN_OPTIONS.find((opt) => opt.value === loginType) || BOTTOM_LOGIN_OPTIONS[0];
  const sidebarImage = findFormConfig(portalUser?.category || loginType)?.sidebarImage || '/assets/support-hero.jpg';

  const handleSelectOption = (optionValue) => {
    setLoginType(optionValue);
    setError('');
    if (loginPanelRef.current) {
      loginPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetForm = () => {
    setRegistrationId('');
    setMobile('');
    setDateOfBirth('');
    setEmail('');
    setPassword('');
    setError('');
    setErrorCode('');
  };

  const handleSignOut = async () => {
    if (portalToken) {
      fetch(`${API_BASE}/api/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${portalToken}` },
      }).catch(() => {});
    }
    setPortalToken('');
    setPortalUser(null);
    setPortalData(null);
    try {
      window.localStorage.removeItem(PORTAL_TOKEN_KEY);
    } catch {
      // Ignore storage error
    }
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrorCode('');

    if (!loginType) {
      setError(bi('Please select your registration type.', 'कृपया अपना पंजीकरण प्रकार चुनें।'));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: loginType,
          authMethod: loginType === 'Newsletter Subscription' ? 'email' : authMethod,
          registrationId: registrationId.trim().toUpperCase(),
          mobile: mobile.replace(/\D/g, '').slice(-10),
          dateOfBirth,
          email: email.trim(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.token || !data.user) {
        if (data.code) setErrorCode(data.code);
        throw new Error(
          data.message || bi('Unable to verify login details.', 'लॉगिन विवरण सत्यापित नहीं हो सका।')
        );
      }

      // Fetch full portal overview & linked items using the issued JWT
      const meRes = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      const meData = await meRes.json().catch(() => ({}));

      // Persist token so Volunteer Dashboard (/volunteer) and reloads stay signed in
      if (rememberDevice || (meData.user || data.user)?.kind === 'volunteer') {
        try {
          window.localStorage.setItem(PORTAL_TOKEN_KEY, data.token);
        } catch {
          // Ignore storage error
        }
      }

      const signedUser = meData.user || data.user;
      if (signedUser?.kind === 'volunteer') {
        router.push('/volunteer');
        return;
      }

      setPortalToken(data.token);
      setPortalUser(signedUser);
      setPortalData(meData.portalData || null);
      resetForm();
    } catch (err) {
      setError(
        err.message || bi('Unable to sign in right now. Please try again.', 'अभी लॉगिन नहीं हो सका। कृपया फिर प्रयास करें।')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotIdLookup = async (e) => {
    e.preventDefault();
    setForgotErr('');
    setForgotMatches([]);
    setForgotLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/lookup-id`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mobile: forgotMobile.replace(/\D/g, '').slice(-10),
          dateOfBirth: forgotDob,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || bi('No matching record found.', 'कोई मिलान रिकॉर्ड नहीं मिला।'));
      }
      setForgotMatches(data.matches || []);
    } catch (err) {
      setForgotErr(err.message || bi('Lookup failed.', 'खोज विफल रही।'));
    } finally {
      setForgotLoading(false);
    }
  };

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    setResetPending(true);
    setResetError('');
    setResetMessage('');
    try {
      const response = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resetEmail.trim(), category: loginType }),
      });
      if (!response.ok) {
        if (response.status === 429) throw new Error(bi('Too many requests. Please try again later.', 'बहुत अधिक अनुरोध। कृपया बाद में प्रयास करें।'));
        throw new Error(bi('Password recovery is unavailable. Please try again later.', 'पासवर्ड रिकवरी अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें।'));
      }
      setResetMessage(bi('If an eligible account exists, a password reset link will be sent to its email address. Please check your inbox and spam folder.', 'यदि पात्र खाता मौजूद है, तो पासवर्ड रीसेट लिंक उसके ईमेल पर भेजा जाएगा। कृपया इनबॉक्स और स्पैम फ़ोल्डर देखें।'));
    } catch (err) {
      setResetError(err.message || bi('Please try again later.', 'कृपया बाद में प्रयास करें।'));
    } finally {
      setResetPending(false);
    }
  };

  const renderRoleCardContent = (option) => {
    const Icon = option.icon;
    return (
      <>
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-xs"
          style={{ border: `1.5px solid ${option.color}25` }}
        >
          <Icon className="h-6 w-6" strokeWidth={2.2} style={{ color: option.color }} />
        </div>
        <span
          className={`text-[12.5px] font-extrabold leading-snug text-[#0B2C52] pr-4 ${
            isHi ? 'font-devanagari' : ''
          }`}
        >
          {bi(option.en, option.hi)}
        </span>
        <span
          className="absolute bottom-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full text-white transition-transform group-hover:translate-x-0.5"
          style={{ backgroundColor: option.color }}
        >
          <ArrowRight className="h-3 w-3" />
        </span>
      </>
    );
  };

  const renderRoleCard = (option) => {
    const selected = loginType === option.value;
    return (
      <button
        type="button"
        key={option.value}
        aria-pressed={selected}
        onClick={() => handleSelectOption(option.value)}
        className={`ff-tint-card group relative flex min-h-[112px] flex-col items-center justify-center rounded-xl border px-3 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
          selected ? 'border-[#F26522] ring-2 ring-[#F26522]/30 shadow-md' : 'border-slate-200'
        }`}
        style={{ '--ff-card-tint': option.tint }}
      >
        {renderRoleCardContent(option)}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col">
      <PortalBrandHeader />

      <main className="flex-1">
        {/* 1. HERO BANNER */}
        <section className="relative mx-auto max-w-[1360px] overflow-hidden bg-[#0B2C52] text-white">
          <div
            className="absolute inset-0 lg:left-[31%] lg:right-[14%]"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
            }}
          >
            <img
              src="/assets/hero-youth.png"
              alt={bi('Future Forge Citizen and Volunteer Portal', 'फ्यूचर फोर्ज नागरिक एवं स्वयंसेवक पोर्टल')}
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,36,70,0.92) 0%, rgba(11,44,82,0.72) 55%, rgba(11,44,82,0.28) 100%)',
            }}
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between min-h-[245px]">
            <div className="max-w-[540px] px-5 py-7 sm:px-8 lg:pl-10 lg:pr-4 z-10">
              <h1
                className={`text-3xl sm:text-4xl lg:text-[42px] font-black leading-tight text-white drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Member & Citizen Login', 'सदस्य एवं नागरिक लॉगिन')}
              </h1>
              <p
                className={`mt-2.5 text-sm sm:text-[15px] font-semibold leading-relaxed text-slate-100 max-w-[470px] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Sign in to your registered Future Forge account across all categories to check application status, assignments, and opportunities.',
                  'अपने पंजीकरण की स्थिति, भूमिका और कार्यक्रम अवसरों की जानकारी देखने के लिए अपने फ्यूचर फोर्ज खाते में लॉगिन करें।'
                )}
              </p>

              <div className="mt-4 inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-2 shadow-lg -rotate-[0.7deg] border border-orange-300/40">
                <span
                  className={`text-xs sm:text-[13.5px] font-extrabold tracking-wide text-white ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Login • Track Status • Stay Updated • Grow',
                    'लॉगिन करें • स्थिति जाँचें • अपडेट पाएँ • आगे बढ़ें'
                  )}
                </span>
              </div>
            </div>

            <div className="hidden lg:flex relative z-10 self-stretch items-center">
              <div className="relative bg-white/95 text-[#0B2C52] pl-9 pr-7 py-5 rounded-l-[52px] shadow-2xl border-l-4 border-t border-b border-[#53A548] min-w-[275px]">
                <div className="ff-tricolor-stripe absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b from-[#F26522] via-white to-[#16A34A]" />
                <ul className="space-y-3">
                  {[
                    { en: 'Unified Portal Login', hi: 'एकीकृत पोर्टल लॉगिन' },
                    { en: 'Live Application Tracking', hi: 'लाइव आवेदन स्थिति' },
                    { en: 'ID, DOB & Password Support', hi: 'आईडी, जन्म तिथि व पासवर्ड सहायता' },
                    { en: 'Verified Role Dashboard', hi: 'सत्यापित भूमिका विवरण' },
                  ].map((item) => (
                    <li key={item.en} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#49A045] text-white shadow-xs">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span
                        className={`text-[13px] font-extrabold text-[#0B2C52] leading-snug ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.en, item.hi)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. LOGIN TYPE SELECTOR — All 12 Categories */}
        <section className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="hidden h-px flex-1 max-w-[140px] bg-slate-300 sm:block" />
            <KeyRound className="h-5 w-5 shrink-0 text-[#0B2C52]" />
            <h2
              className={`text-center text-lg font-black text-[#0B2C52] sm:text-xl ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('Select Your Account Type to Login', 'लॉगिन करने के लिए अपनी पंजीकरण श्रेणी चुनें')}
            </h2>
            <span className="hidden h-px flex-1 max-w-[140px] bg-slate-300 sm:block" />
          </div>
          <p className={`mb-4 text-center text-xs text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
            {bi(
              'Choose the category under which you registered to sign in below.',
              'जिस श्रेणी में आपने पंजीकरण किया है उसे चुनें और नीचे लॉगिन करें।'
            )}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {TOP_LOGIN_OPTIONS.map(renderRoleCard)}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {BOTTOM_LOGIN_OPTIONS.map(renderRoleCard)}
          </div>

          {/* 3. LEFT SIDEBAR + RIGHT LOGIN / ACCOUNT PORTAL */}
          <div
            id="login-form-panel"
            ref={loginPanelRef}
            className="mt-4 grid items-stretch gap-4 lg:grid-cols-[270px_minmax(0,1fr)] scroll-mt-24"
          >
            <div className="flex flex-col gap-3">
              <Link
                href="/master-admin"
                title="/master-admin"
                className="ff-tint-card group relative flex min-h-[112px] flex-col items-center justify-center rounded-xl border border-slate-200 px-3 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={{ '--ff-card-tint': '#FEF2F2' }}
              >
                {renderRoleCardContent({
                  icon: ShieldCheck,
                  color: '#DC2626',
                  en: 'Admin Login',
                  hi: 'एडमिन लॉगिन',
                })}
              </Link>

              <aside className="flex flex-1 flex-col overflow-hidden rounded-xl bg-[#07294F] text-white shadow-md">
              <div className="relative h-[220px] sm:h-[240px] w-full shrink-0 overflow-hidden">
                <img
                  src={sidebarImage}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-16"
                  style={{
                    background: 'linear-gradient(180deg, rgba(7,41,79,0) 0%, #07294F 100%)',
                  }}
                />
              </div>

              <div className="relative flex flex-1 flex-col justify-between px-5 pb-5 pt-2">
                <KeyRound
                  className="pointer-events-none absolute right-2 top-8 h-20 w-20 text-white/10"
                  aria-hidden="true"
                />
                <div>
                  <h2
                    className={`text-[22px] font-black leading-tight text-[#FACC15] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {portalUser ? bi(portalUser.category, portalUser.category) : bi(selectedMeta.en, selectedMeta.hi)}
                  </h2>
                  <p
                    className={`mt-2.5 text-[13px] font-semibold leading-relaxed text-slate-100 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi(selectedMeta.roleDescEn, selectedMeta.roleDescHi)}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/15 pt-4">
                  <ul className="space-y-2.5">
                    {[
                      { en: 'Sign in with ID + Mobile', hi: 'आईडी एवं मोबाइल से लॉगिन' },
                      { en: 'Or verify via Mobile + DOB', hi: 'या मोबाइल + जन्म तिथि से लॉगिन' },
                      { en: 'Optional Password Access', hi: 'वैकल्पिक पासवर्ड लॉगिन सुविधा' },
                      { en: 'Direct Program Updates', hi: 'सीधे कार्यक्रम और अवसर अपडेट' },
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2.5 text-[12px] font-semibold">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#4ADE80] text-[#052E16]">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className={isHi ? 'font-devanagari' : ''}>{bi(item.en, item.hi)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-white/10">
                    <Link
                      href="/master-admin"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-[#FACC15] transition"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span className={isHi ? 'font-devanagari' : ''}>
                        {bi('Admin / Coordinator Login', 'एडमिन / समन्वयक लॉगिन')}
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
            </div>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F26522] text-white shadow-sm">
                    <LogIn className="h-6 w-6" />
                  </span>
                  <div>
                    <h2
                      className={`text-lg font-black leading-tight text-[#0B2C52] sm:text-xl ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {portalUser
                        ? bi('Signed In — Member Account Portal', 'लॉगिन सफल — सदस्य खाता पोर्टल')
                        : bi('Public Portal Login Form', 'सार्वजनिक पोर्टल लॉगिन फॉर्म')}
                    </h2>
                    <p
                      className={`mt-0.5 text-xs leading-relaxed text-slate-600 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {portalUser
                        ? bi(
                            'Manage your profile, check application status, or set a portal password.',
                            'अपनी प्रोफ़ाइल प्रबंधित करें, आवेदन स्थिति देखें या पोर्टल पासवर्ड सेट करें।'
                          )
                        : bi(
                            'Select your registration category and enter your details to access your account.',
                            'अपने खाते में प्रवेश करने के लिए अपनी पंजीकरण श्रेणी चुनें और विवरण भरें।'
                          )}
                    </p>
                  </div>
                </div>
                <SecurityShieldIllustration />
              </div>

              {checkingSession ? (
                <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-6 h-6 animate-spin text-[#0B2C52]" />
                  <span>{bi('Checking your portal session...', 'सत्र की जाँच हो रही है...')}</span>
                </div>
              ) : portalUser ? (
                <PortalAuthenticatedView
                  apiBase={API_BASE}
                  token={portalToken}
                  user={portalUser}
                  portalData={portalData}
                  onUserUpdated={(updatedUser) => setPortalUser(updatedUser)}
                  onSignOut={handleSignOut}
                />
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onReset={(ev) => {
                    ev.preventDefault();
                    resetForm();
                  }}
                  className="space-y-4"
                >
                  <div
                    className={`flex items-center justify-between gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <User className="h-4 w-4 text-[#0B2C52]" />
                      <span>{bi('Account Type & Verification Details', 'खाता प्रकार और सत्यापन विवरण')}</span>
                    </span>
                    <Link
                      href="/master-admin"
                      className="text-[11px] font-bold text-[#F26522] hover:underline whitespace-nowrap"
                    >
                      {bi('Staff / Admin ->', 'एडमिन लॉगिन ->')}
                    </Link>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <FieldLabel
                        label={bi('Registration / Login Type', 'पंजीकरण / लॉगिन प्रकार')}
                        htmlFor="login-type"
                        required
                        isHi={isHi}
                      />
                      <select
                        id="login-type"
                        name="loginType"
                        value={loginType}
                        onChange={(e) => {
                          setLoginType(e.target.value);
                          setError('');
                        }}
                        required
                        className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                      >
                        <option value="">
                          {bi('-- Select Registration Type --', '-- पंजीकरण प्रकार चुनें --')}
                        </option>
                        {ALL_LOGIN_OPTIONS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {bi(item.en, item.hi)}
                          </option>
                        ))}
                      </select>
                    </div>

                    {loginType !== 'Newsletter Subscription' ? (
                      <div>
                        <FieldLabel
                          label={bi('Verification Method', 'सत्यापन विकल्प')}
                          htmlFor="auth-method"
                          isHi={isHi}
                        />
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { key: 'id', en: 'ID + Mobile', hi: 'आईडी + मोबाइल' },
                            { key: 'dob', en: 'Mobile + DOB', hi: 'मोबाइल + जन्मतिथि' },
                            { key: 'password', en: 'Password', hi: 'पासवर्ड' },
                          ].map((m) => (
                            <button
                              key={m.key}
                              type="button"
                              onClick={() => {
                                setAuthMethod(m.key);
                                setError('');
                              }}
                              className={`py-2 px-2 rounded-md border text-[11.5px] font-bold transition ${
                                authMethod === m.key
                                  ? 'bg-[#0B2C52] border-[#0B2C52] text-white shadow-xs'
                                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                              } ${isHi ? 'font-devanagari' : ''}`}
                            >
                              {bi(m.en, m.hi)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <FieldLabel
                          label={bi('Subscribed Email Address', 'पंजीकृत ईमेल पता')}
                          htmlFor="newsletter-email"
                          required
                          isHi={isHi}
                        />
                        <input
                          id="newsletter-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={bi('Enter subscribed email address', 'अपना पंजीकृत ईमेल लिखें')}
                          className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                        />
                      </div>
                    )}

                    {loginType !== 'Newsletter Subscription' && (
                      <div>
                        <FieldLabel
                          label={bi('Registered Mobile Number', 'पंजीकृत मोबाइल नंबर')}
                          htmlFor="login-mobile"
                          required
                          isHi={isHi}
                        />
                        <div className="flex overflow-hidden rounded-md border border-slate-300 focus-within:border-[#0B2C52] focus-within:ring-2 focus-within:ring-[#0B2C52]/15">
                          <span className="border-r border-slate-200 bg-slate-50 px-3 py-2 text-[13px] font-bold text-slate-700">
                            +91
                          </span>
                          <input
                            id="login-mobile"
                            type="tel"
                            inputMode="numeric"
                            pattern="[0-9]{10}"
                            maxLength={10}
                            required
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder={bi('Enter 10-digit mobile number', '10 अंकों का मोबाइल नंबर लिखें')}
                            className={`min-w-0 flex-1 px-3 py-2 text-[13px] outline-none ${
                              isHi ? 'font-devanagari' : ''
                            }`}
                          />
                        </div>
                      </div>
                    )}

                    {loginType !== 'Newsletter Subscription' && authMethod === 'id' && (
                      <div>
                        <FieldLabel
                          label={
                            loginType === 'Volunteer Registration'
                              ? bi('Volunteer ID', 'स्वयंसेवक आईडी')
                              : bi('Registration ID', 'पंजीकरण आईडी')
                          }
                          htmlFor="login-reg-id"
                          required
                          isHi={isHi}
                        />
                        <input
                          id="login-reg-id"
                          type="text"
                          required
                          value={registrationId}
                          onChange={(e) => setRegistrationId(e.target.value.toUpperCase())}
                          placeholder={
                            loginType === 'Volunteer Registration' ? 'FFF-VOL-2026-0001' : 'FFF-2026-0001'
                          }
                          className={`${controlClass} font-mono uppercase`}
                        />
                      </div>
                    )}

                    {loginType !== 'Newsletter Subscription' && authMethod === 'dob' && (
                      <div>
                        <FieldLabel
                          label={bi('Date of Birth', 'जन्म तिथि')}
                          htmlFor="login-dob"
                          required
                          isHi={isHi}
                        />
                        <input
                          id="login-dob"
                          type="date"
                          max={new Date().toISOString().slice(0, 10)}
                          required
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className={controlClass}
                        />
                      </div>
                    )}

                    {loginType !== 'Newsletter Subscription' && authMethod === 'password' && (
                      <div>
                        <FieldLabel
                          label={bi('Portal Password', 'पोर्टल पासवर्ड')}
                          htmlFor="login-password"
                          required
                          isHi={isHi}
                        />
                        <input
                          id="login-password"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className={controlClass}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-4">
                      <label
                        className={`flex cursor-pointer items-center gap-2 text-xs text-slate-700 font-semibold ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={rememberDevice}
                          onChange={(e) => setRememberDevice(e.target.checked)}
                          className="h-4 w-4 accent-[#0B2C52]"
                        />
                        <span>{bi('Keep me signed in', 'लॉगिन सुरक्षित रखें')}</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setForgotMatches([]);
                          setForgotErr('');
                          setForgotOpen(true);
                        }}
                        className={`text-xs font-bold text-[#0B2C52] hover:text-[#F26522] underline underline-offset-2 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Forgot Registration ID?', 'पंजीकरण आईडी भूल गए?')}
                      </button>
                      {authMethod === 'password' && loginType !== 'Newsletter Subscription' && (
                        <button type="button" onClick={() => { setResetError(''); setResetMessage(''); setResetOpen(true); }} className={`text-xs font-bold text-[#0B2C52] hover:text-[#F26522] underline underline-offset-2 ${isHi ? 'font-devanagari' : ''}`}>
                          {bi('Forgot Password?', 'पासवर्ड भूल गए?')}
                        </button>
                      )}
                    </div>

                    <Link
                      href={`/registration?type=${encodeURIComponent(selectedMeta.queryKey)}`}
                      className={`text-xs font-bold text-[#F26522] hover:underline ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi("Don't have an account? Register Now ->", 'पंजीकरण नहीं किया? अभी पंजीकरण करें ->')}
                    </Link>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className={`rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${
                        errorCode === 'LOGIN_PENDING_APPROVAL'
                          ? 'border-amber-300 bg-amber-50 text-amber-950'
                          : 'border-rose-200 bg-rose-50 text-rose-800'
                      } ${isHi ? 'font-devanagari' : ''}`}
                    >
                      {errorCode === 'LOGIN_PENDING_APPROVAL' ? (
                        <div>
                          <p className="font-extrabold">
                            {bi('Admin Approval Pending', 'एडमिन अनुमोदन लंबित है')}
                          </p>
                          <p className="mt-0.5">
                            {bi(
                              'Your volunteer account has been registered and is waiting for Admin approval before login is activated.',
                              'आपका स्वयंसेवक पंजीकरण प्राप्त हो गया है। एडमिन द्वारा लॉगिन स्वीकृत करने के बाद आप प्रवेश कर सकेंगे।'
                            )}
                          </p>
                        </div>
                      ) : (
                        <p>{error}</p>
                      )}
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#F26522] px-5 py-3 text-sm font-extrabold text-white shadow transition hover:bg-[#D95416] disabled:cursor-not-allowed disabled:opacity-60 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <LogIn className="h-4 w-4" />
                      {submitting
                        ? bi('Verifying...', 'सत्यापित हो रहा है...')
                        : bi('Sign In Now', 'लॉगिन करें')}
                    </button>

                    <button
                      type="reset"
                      disabled={submitting}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-[#0B2C52] transition hover:bg-slate-50 disabled:opacity-60 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <RotateCcw className="h-4 w-4" />
                      {bi('Reset Form', 'फॉर्म रीसेट करें')}
                    </button>
                  </div>
                </form>
              )}
            </section>
          </div>

          {/* 4. WHAT YOU ACCESS AFTER LOGIN */}
          <div className="mt-5 rounded-xl border border-amber-200 bg-[#FFFDF7] px-3 py-3.5 shadow-sm">
            <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[auto_1fr]">
              <div className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#FACC15] to-[#FBBF24] px-4 py-2.5 text-center shadow-xs -rotate-[0.6deg]">
                <span
                  className={`text-xs sm:text-[13px] font-black text-[#0B2C52] sm:whitespace-nowrap ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('What You Access After Login?', 'लॉगिन के बाद क्या सुविधाएँ मिलेंगी?')}
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-y-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-1.5">
                {[
                  {
                    en: 'View Registration Status',
                    hi: 'पंजीकरण स्थिति देखें',
                    Icon: CheckCircle2,
                    bg: 'bg-[#16A34A]',
                  },
                  {
                    en: 'Role & District Assignment',
                    hi: 'भूमिका एवं जिला कार्यभार',
                    Icon: Calendar,
                    bg: 'bg-[#F26522]',
                  },
                  {
                    en: 'Program & Event Alerts',
                    hi: 'कार्यक्रम एवं शिविर सूचनाएँ',
                    Icon: Users,
                    bg: 'bg-[#6D28D9]',
                  },
                  {
                    en: 'Direct Growth & Support',
                    hi: 'कौशल, रोजगार एवं सहायता',
                    Icon: BarChart3,
                    bg: 'bg-[#15803D]',
                  },
                ].map(({ en, hi, Icon, bg }, index) => (
                  <React.Fragment key={en}>
                    <div className="flex min-w-0 items-center justify-start gap-2 px-1">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-xs ${bg}`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <span
                        className={`text-[11px] sm:text-[11.5px] font-bold leading-snug text-[#0B2C52] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(en, hi)}
                      </span>
                    </div>
                    {index < 3 && (
                      <ChevronRight
                        className="hidden h-5 w-5 shrink-0 text-[#F26522] lg:block"
                        strokeWidth={3}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* 5. NEED HELP STRIP */}
          <div className="mt-3 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700 shadow-sm sm:grid-cols-2 sm:divide-y-0 sm:gap-3 lg:grid-cols-4 lg:divide-x">
            <div className="flex items-center gap-2.5 py-1 lg:justify-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <Headphones className="h-4 w-4" />
              </span>
              <span className={`font-extrabold text-[#0B2C52] text-[13px] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Need Login Help?', 'लॉगिन सहायता चाहिए?')}
              </span>
            </div>

            <div className="flex items-center gap-2.5 py-1 lg:pl-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-extrabold text-[#0B2C52]">+91 62669 09267</p>
                <p className={`text-[10.5px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('(Mon – Sat, 10:00 AM – 6:00 PM)', '(सोम – शनि, सुबह 10:00 – शाम 6:00 बजे)')}
                </p>
              </div>
            </div>

            <a
              href="mailto:hariom@futureforge.in"
              className="flex items-center gap-2.5 py-1 lg:pl-4 hover:text-[#F26522] transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <Mail className="h-4 w-4" />
              </span>
              <span className="font-bold text-[#0B2C52] break-all">hariom@futureforge.in</span>
            </a>

            <Link
              href="/registration"
              className="flex items-center gap-2.5 py-1 lg:pl-4 hover:opacity-85 transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className={`font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('New Registration', 'नया पंजीकरण')}
                </p>
                <p className={`text-[10.5px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Create a free account in minutes', 'मिनटों में निःशुल्क पंजीकरण करें')}
                </p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      {resetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="forgot-password-title" className="max-w-md w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 id="forgot-password-title" className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Reset your password', 'अपना पासवर्ड रीसेट करें')}
              </h3>
              <button type="button" onClick={() => setResetOpen(false)} className="p-1 text-slate-500 hover:text-slate-800" aria-label={bi('Close', 'बंद करें')}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleForgotPassword} className="mt-4 space-y-3 text-xs">
              <p className="text-slate-600">{bi('Enter the email address on your selected account type. Reset links are available for accounts that already have a portal password.', 'चुनी हुई खाता श्रेणी का ईमेल पता दर्ज करें। रीसेट लिंक उन खातों के लिए उपलब्ध है जिनमें पोर्टल पासवर्ड पहले से सेट है।')}</p>
              <FieldLabel label={bi('Registered email address', 'पंजीकृत ईमेल पता')} htmlFor="reset-email" required isHi={isHi} />
              <input id="reset-email" type="email" required maxLength={254} autoComplete="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} className={controlClass} />
              {resetMessage && <p role="status" className="rounded-md bg-emerald-50 border border-emerald-200 px-3 py-2 text-emerald-700 font-semibold">{resetMessage}</p>}
              {resetError && <p role="alert" className="rounded-md bg-rose-50 border border-rose-200 px-3 py-2 text-rose-700 font-semibold">{resetError}</p>}
              <div className="flex justify-end gap-2 pt-1">
                <button type="button" onClick={() => setResetOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold">{bi('Close', 'बंद करें')}</button>
                <button type="submit" disabled={resetPending} className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold disabled:opacity-60">{resetPending ? bi('Sending...', 'भेज रहे हैं...') : bi('Send reset link', 'रीसेट लिंक भेजें')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Forgot Registration ID Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-w-md w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Recover Registration / Volunteer ID', 'पंजीकरण / स्वयंसेवक आईडी प्राप्त करें')}
              </h3>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="p-1 text-slate-500 hover:text-slate-800"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleForgotIdLookup} className="mt-4 space-y-3 text-xs">
              <div>
                <FieldLabel
                  label={bi('Registered Mobile Number', 'पंजीकृत मोबाइल नंबर')}
                  htmlFor="forgot-mobile"
                  required
                  isHi={isHi}
                />
                <input
                  id="forgot-mobile"
                  type="tel"
                  required
                  maxLength={10}
                  value={forgotMobile}
                  onChange={(e) => setForgotMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile"
                  className={controlClass}
                />
              </div>

              <div>
                <FieldLabel
                  label={bi('Date of Birth', 'जन्म तिथि')}
                  htmlFor="forgot-dob"
                  required
                  isHi={isHi}
                />
                <input
                  id="forgot-dob"
                  type="date"
                  required
                  max={new Date().toISOString().slice(0, 10)}
                  value={forgotDob}
                  onChange={(e) => setForgotDob(e.target.value)}
                  className={controlClass}
                />
              </div>

              {forgotErr && (
                <p className="rounded-md bg-rose-50 border border-rose-200 px-3 py-2 text-rose-700 font-semibold">
                  {forgotErr}
                </p>
              )}

              {forgotMatches.length > 0 && (
                <div className="space-y-2">
                  {forgotMatches.map((m) => (
                    <button
                      type="button"
                      key={m.registrationId}
                      onClick={() => {
                        setLoginType(m.category);
                        setRegistrationId(m.registrationId);
                        setMobile(forgotMobile);
                        setAuthMethod('id');
                        setForgotOpen(false);
                      }}
                      className="w-full text-left rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 p-3 transition"
                    >
                      <p className="font-mono font-bold text-[#0B2C52]">{m.registrationId}</p>
                      <p className="font-semibold text-emerald-900">
                        {m.fullName} &bull; {m.category} ({m.status})
                      </p>
                      <p className="text-[11px] text-[#F26522] font-bold mt-1">
                        {bi('Click to fill login form ->', 'लॉगिन फॉर्म भरने के लिए क्लिक करें ->')}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold"
                >
                  {bi('Close', 'बंद करें')}
                </button>
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold"
                >
                  {forgotLoading ? bi('Searching...', 'खोज रहे हैं...') : bi('Find My ID', 'आईडी खोजें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white py-3 text-center text-xs text-slate-500">
        {bi('© 2026 Future Forge. All Rights Reserved.', '© 2026 फ्यूचर फोर्ज — सर्वाधिकार सुरक्षित।')}
      </footer>
    </div>
  );
}
