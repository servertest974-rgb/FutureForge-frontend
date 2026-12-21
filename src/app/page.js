'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Briefcase,
  Settings,
  Users,
  Home,
  Building2,
  UserCheck,
  HeartHandshake,
  HeartPulse,
  Scale,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  BookOpen,
  Calendar,
  Eye,
  Search,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  X,
  Landmark,
  Laptop,
  Rocket,
  Heart,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';
import { formatBlogDate } from '@/data/blogCategories';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const FIVE_PILLARS = [
  { hi: 'शिक्षा', en: 'Education', icon: GraduationCap, color: 'text-[#0B2C52]' },
  { hi: 'कौशल विकास', en: 'Skill Development', icon: Settings, color: 'text-[#EA580C]' },
  { hi: 'रोज़गार', en: 'Employment', icon: Briefcase, color: 'text-[#F26522]' },
  { hi: 'महिला सशक्तिकरण', en: 'Women Empowerment', icon: Users, color: 'text-[#DB2777]' },
  { hi: 'ग्रामीण विकास', en: 'Rural Development', icon: Home, color: 'text-[#D97706]' },
];

const TEN_INITIATIVES = [
  {
    hi: 'शिक्षा एवं करियर विकास',
    en: 'Education & Career Development',
    cat: 'Student Registration',
    icon: GraduationCap,
    color: 'text-[#6D28D9]',
    img: '/assets/init-education.jpg',
    titleEn: 'Education & Career Mission',
    titleHi: 'शिक्षा एवं करियर विकास मिशन',
    descEn: 'Career guidance, dropout re-enrollment, scholarship awareness, and practical learning paths.',
    descHi: 'करियर मार्गदर्शन, छूटी पढ़ाई की वापसी, छात्रवृत्ति जानकारी एवं व्यावहारिक शिक्षा सहयोग।',
    highlightsEn: [
      'Career & Competitive Exam Counselling',
      'Dropout Re-enrollment & Open Schooling',
      'Scholarship & Practical Skill Readiness',
    ],
    highlightsHi: [
      'करियर काउंसलिंग एवं परीक्षा मार्गदर्शन',
      'छूटी पढ़ाई की पुनः शुरुआत में सहयोग',
      'छात्रवृत्ति व कौशल उन्नयन जानकारी',
    ],
    primaryHref: '/registration?type=Student',
    primaryEn: 'Apply as Student',
    primaryHi: 'छात्र पंजीकरण करें',
    secondaryHref: '/initiatives#education-career',
    secondaryEn: 'Explore Program',
    secondaryHi: 'कार्यक्रम देखें',
  },
  {
    hi: 'रोज़गार',
    en: 'Employment',
    cat: 'Job Seeker Registration',
    icon: Briefcase,
    color: 'text-[#EA580C]',
    img: '/assets/init-employment.jpg',
    titleEn: 'Employment & Placement Mission',
    titleHi: 'रोज़गार एवं अवसर मिशन',
    descEn: 'Connecting youth with regional vacancies, Rozgar Melas, resume support, and interview readiness.',
    descHi: 'स्थानीय युवाओं को क्षेत्रीय नौकरियों, रोजगार मेलों, रिज्यूमे और साक्षात्कार तैयारी से जोड़ना।',
    highlightsEn: [
      'Verified Regional Job Listings',
      'District Rozgar Melas & Placement Drives',
      'Free Resume & Interview Guidance',
    ],
    highlightsHi: [
      'सत्यापित क्षेत्रीय नौकरी अवसर',
      'जिला स्तर पर रोजगार मेले व ड्राइव',
      'रिज्यूमे निर्माण व इंटरव्यू तैयारी',
    ],
    primaryHref: '/employment-portal',
    primaryEn: 'Open Employment Portal',
    primaryHi: 'रोज़गार पोर्टल खोलें',
    secondaryHref: '/registration?type=Job%20Seeker',
    secondaryEn: 'Job Seeker Form',
    secondaryHi: 'रोजगार पंजीकरण',
  },
  {
    hi: 'कौशल विकास',
    en: 'Skill Development',
    cat: 'Skill Development',
    icon: Settings,
    color: 'text-[#16A34A]',
    img: '/assets/init-skills.jpg',
    titleEn: 'Skill Development Academy',
    titleHi: 'कौशल विकास अकादमी',
    descEn: 'Job-oriented vocational trades, computer literacy, communication skills, and self-reliance workshops.',
    descHi: 'व्यावहारिक व्यवसाय, कंप्यूटर शिक्षा, संवाद कौशल एवं आत्मनिर्भरता प्रशिक्षण।',
    highlightsEn: [
      'Vocational & Technical Trade Training',
      'Computer, Tally & Digital Fluency',
      'Workplace Communication Workshops',
    ],
    highlightsHi: [
      'व्यावहारिक एवं तकनीकी ट्रेड प्रशिक्षण',
      'कंप्यूटर, टैली और डिजिटल साक्षरता',
      'प्रोफेशनल संवाद एवं कार्य कौशल',
    ],
    primaryHref: '/registration?type=Skill%20Development',
    primaryEn: 'Join Skill Batch',
    primaryHi: 'कौशल पंजीकरण करें',
    secondaryHref: '/initiatives#skill-development',
    secondaryEn: 'View Training Details',
    secondaryHi: 'प्रशिक्षण विवरण देखें',
  },
  {
    hi: 'महिला सशक्तिकरण',
    en: 'Women Empowerment',
    cat: 'Women Empowerment',
    icon: UserCheck,
    color: 'text-[#DB2777]',
    img: '/assets/init-women.jpg',
    titleEn: 'Women Empowerment & SHGs',
    titleHi: 'महिला सशक्तिकरण एवं स्व-सहायता समूह',
    descEn: 'Supporting women with skill training, Self-Help Groups (SHGs), micro-enterprise, and financial awareness.',
    descHi: 'महिलाओं को कौशल प्रशिक्षण, स्वयं सहायता समूह, घरेलू उद्यम एवं वित्तीय साक्षरता से जोड़ना।',
    highlightsEn: [
      'Tailoring, Craft & Livelihood Skills',
      'Self-Help Group (SHG) Formation',
      'Mudra & Welfare Scheme Support',
    ],
    highlightsHi: [
      'सिलाई, हस्तशिल्प व आजीविका कौशल',
      'स्वयं सहायता समूह (SHG) गठन',
      'मुद्रा व महिला कल्याण योजना सहायता',
    ],
    primaryHref: '/registration?type=Women%20Empowerment',
    primaryEn: 'Women Registration',
    primaryHi: 'महिला पंजीकरण करें',
    secondaryHref: '/initiatives#women-empowerment',
    secondaryEn: 'Explore Initiatives',
    secondaryHi: 'पहल देखें',
  },
  {
    hi: 'ग्रामीण विकास',
    en: 'Rural Development',
    cat: 'Rural Development',
    icon: Home,
    color: 'text-[#15803D]',
    img: '/assets/init-rural.jpg',
    titleEn: 'Rural Development & Village Outreach',
    titleHi: 'ग्रामीण विकास एवं ग्राम संपर्क अभियान',
    descEn: 'Reaching Gram Panchayats through Village Representatives, family surveys, and doorstep scheme guidance.',
    descHi: 'ग्राम प्रतिनिधियों के माध्यम से गाँव-गाँव परिवार सर्वेक्षण एवं सरकारी योजना मार्गदर्शन।',
    highlightsEn: [
      'Gram Pratinidhi Community Network',
      'Doorstep Family Welfare Surveys',
      'Rural Talent & Scheme Facilitation',
    ],
    highlightsHi: [
      'ग्राम संपर्क प्रतिनिधि नेटवर्क',
      'घर-घर परिवार कल्याण सर्वेक्षण',
      'सरकारी योजनाओं की पात्रता सहायता',
    ],
    primaryHref: '/registration?type=Village%20Representative',
    primaryEn: 'Join as Village Rep',
    primaryHi: 'ग्राम प्रतिनिधि बनें',
    secondaryHref: '/initiatives#rural-development',
    secondaryEn: 'Explore Rural Mission',
    secondaryHi: 'ग्रामीण पहल देखें',
  },
  {
    hi: 'स्वयंसेवा',
    en: 'Volunteering',
    cat: 'Volunteer Registration',
    icon: HeartHandshake,
    color: 'text-[#15803D]',
    img: '/assets/init-youth.jpg',
    titleEn: 'Youth Leadership & Volunteering',
    titleHi: 'युवा नेतृत्व एवं स्वयंसेवा',
    descEn: 'Join our district volunteer network to lead village camps, literacy drives, and community surveys.',
    descHi: 'जिला स्तर पर जागरूकता शिविर, साक्षरता अभियान व ग्राम सर्वेक्षण में सक्रिय योगदान दें।',
    highlightsEn: [
      'Official Volunteer ID & Portal Access',
      'District Camp & Survey Coordination',
      'Civic & Youth Leadership Recognition',
    ],
    highlightsHi: [
      'आधिकारिक स्वयंसेवक आईडी एवं पोर्टल',
      'शिविर व ग्राम सर्वेक्षण में सहभागिता',
      'युवा नेतृत्व एवं सामुदायिक सम्मान',
    ],
    primaryHref: '/registration?type=Volunteer',
    primaryEn: 'Become a Volunteer',
    primaryHi: 'स्वयंसेवक बनें',
    secondaryHref: '/join-us',
    secondaryEn: 'See Volunteer Roles',
    secondaryHi: 'भूमिकाएँ देखें',
  },
  {
    hi: 'मेंटर्स / विशेषज्ञ',
    en: 'Mentors',
    cat: 'Mentor & Expert',
    icon: Users,
    color: 'text-[#0B2C52]',
    img: '/assets/support-handshake.jpg',
    titleEn: 'Mentors & Career Experts',
    titleHi: 'मेंटर्स एवं करियर विशेषज्ञ',
    descEn: 'Share industry wisdom, career counseling, and startup guidance with aspiring youth and rural learners.',
    descHi: 'ग्रामीण विद्यार्थियों, अभ्यर्थियों व उद्यमियों को अपना अनुभव एवं करियर मार्गदर्शन दें।',
    highlightsEn: [
      '1-on-1 Career & Exam Mentorship',
      'Entrepreneurship & Interview Prep',
      'Flexible Online or Camp Sessions',
    ],
    highlightsHi: [
      'विद्यार्थी करियर एवं परीक्षा परामर्श',
      'उद्यमिता व साक्षात्कार मार्गदर्शन',
      'ऑनलाइन या क्षेत्रीय शिविर सत्र',
    ],
    primaryHref: '/registration?type=Mentor',
    primaryEn: 'Register as Mentor',
    primaryHi: 'मेंटर पंजीकरण करें',
    secondaryHref: '/join-us',
    secondaryEn: 'How Mentoring Works',
    secondaryHi: 'अधिक जानें',
  },
  {
    hi: 'नियोक्ता पंजीकरण',
    en: 'Employer Registration',
    cat: 'Employer Registration',
    icon: Building2,
    color: 'text-[#2563EB]',
    img: '/assets/hero-employment.png',
    titleEn: 'Employer & Hiring Connect',
    titleHi: 'नियोक्ता एवं भर्ती सहयोग',
    descEn: 'Partner with Future Forge to hire job-ready local candidates and host district placement drives.',
    descHi: 'प्रशिक्षित स्थानीय युवाओं की भर्ती व क्षेत्रीय रोजगार मेलों में भागीदारी हेतु जुड़ें।',
    highlightsEn: [
      'Direct Verified Candidate Shortlists',
      'Post Open Vacancies Online',
      'Co-Host District Rozgar Melas',
    ],
    highlightsHi: [
      'सत्यापित एवं प्रशिक्षित अभ्यर्थी चयन',
      'ऑनलाइन नौकरी रिक्ति पोस्टिंग',
      'जिला रोजगार मेलों में सहभागिता',
    ],
    primaryHref: '/registration?type=Employer',
    primaryEn: 'Register Company',
    primaryHi: 'नियोक्ता पंजीकरण करें',
    secondaryHref: '/employment-portal',
    secondaryEn: 'Visit Job Portal',
    secondaryHi: 'रोज़गार पोर्टल देखें',
  },
  {
    hi: 'स्वास्थ्य',
    en: 'Health',
    cat: 'Health Awareness Camp',
    icon: HeartPulse,
    color: 'text-[#DC2626]',
    img: '/assets/init-health.jpg',
    titleEn: 'Health & Nutrition Outreach',
    titleHi: 'स्वास्थ्य एवं पोषण जागरूकता',
    descEn: 'Bringing preventive checkups, maternal nutrition guidance, and community hygiene drives to villages.',
    descHi: 'ग्रामीण व वंचित परिवारों तक निःशुल्क स्वास्थ्य जांच शिविर, पोषण एवं स्वच्छता जागरूकता।',
    highlightsEn: [
      'Free Primary & Eye Checkup Camps',
      'Maternal & Adolescent Nutrition Drives',
      'Clean Hygiene & Preventive Care',
    ],
    highlightsHi: [
      'निःशुल्क प्राथमिक व नेत्र जाँच शिविर',
      'मातृ एवं किशोरी पोषण जागरूकता',
      'स्वच्छता व रोग बचाव परामर्श',
    ],
    primaryHref: '/registration?type=Health%20Awareness',
    primaryEn: 'Join Health Camp',
    primaryHi: 'स्वास्थ्य शिविर से जुड़ें',
    secondaryHref: '/initiatives#health-wellness',
    secondaryEn: 'Explore Health Mission',
    secondaryHi: 'स्वास्थ्य मिशन देखें',
  },
  {
    hi: 'कानूनी जागरूकता',
    en: 'Legal Awareness',
    cat: 'Legal Awareness',
    icon: Scale,
    color: 'text-[#D97706]',
    img: '/assets/init-legal.jpg',
    titleEn: 'Citizen Rights & Legal Literacy',
    titleHi: 'नागरिक अधिकार एवं कानूनी जागरूकता',
    descEn: 'Educating citizens on welfare rights, consumer protection, cyber safety, and free legal aid.',
    descHi: 'सरकारी योजनाओं के अधिकार, उपभोक्ता सुरक्षा, साइबर सुरक्षा एवं निःशुल्क विधिक सहायता की जानकारी।',
    highlightsEn: [
      'Ward & Panchayat Legal Clinics',
      'Cyber Fraud Safety (1930) Awareness',
      'Free DLSA Legal Aid Guidance',
    ],
    highlightsHi: [
      'वार्ड व ग्राम विधिक साक्षरता शिविर',
      'साइबर सुरक्षा (1930) जागरूकता',
      'निःशुल्क विधिक सहायता मार्गदर्शन',
    ],
    primaryHref: '/registration?type=Legal%20Awareness',
    primaryEn: 'Request Awareness Camp',
    primaryHi: 'शिविर पंजीकरण करें',
    secondaryHref: '/initiatives#legal-awareness',
    secondaryEn: 'Explore Legal Mission',
    secondaryHi: 'कानूनी मिशन देखें',
  },
];

const IMPACT_STATS = [
  { value: '12,548+', hi: 'कुल पंजीकृत सदस्य', en: 'Registered Members', icon: Users, color: 'text-[#EA580C]' },
  { value: '1,240+', hi: 'जुड़े स्वयंसेवक', en: 'Volunteers Connected', icon: HeartHandshake, color: 'text-[#15803D]' },
  { value: '426+', hi: 'पहुँचे गाँव', en: 'Villages Reached', icon: Home, color: 'text-[#0D9488]' },
  { value: '2,916+', hi: 'जुड़े युवा', en: 'Youth Connected', icon: GraduationCap, color: 'text-[#1D4ED8]' },
  { value: '8,480+', hi: 'जुड़ी महिलाएँ', en: 'Women Connected', icon: UserCheck, color: 'text-[#DB2777]' },
  { value: '2,660+', hi: 'जागरूकता कार्यक्रम', en: 'Awareness Programs', icon: Scale, color: 'text-[#D97706]' },
  { value: '5,992+', hi: 'करियर मार्गदर्शन सत्र', en: 'Career Guidance', icon: BookOpen, color: 'text-[#6D28D9]' },
  { value: '3,842+', hi: 'रोज़गार अवसर साझा', en: 'Employment Shared', icon: Briefcase, color: 'text-[#0B2C52]' },
];

const TEN_FOCUS_AREAS_PLAN = [
  { en: 'Education & Career Development', hi: 'शिक्षा एवं करियर विकास', href: '/registration?type=Student', icon: GraduationCap, color: 'text-[#6D28D9]' },
  { en: 'Employment & Self-Employment', hi: 'रोज़गार एवं स्वरोज़गार', href: '/employment-portal', icon: Briefcase, color: 'text-[#EA580C]' },
  { en: 'Skill Development', hi: 'कौशल विकास', href: '/registration?type=Skill%20Development', icon: Settings, color: 'text-[#16A34A]' },
  { en: 'Digital Empowerment', hi: 'डिजिटल सशक्तिकरण', href: '/initiatives#programs-grid', icon: Laptop, color: 'text-[#0284C7]' },
  { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', href: '/registration?type=Women%20Empowerment', icon: UserCheck, color: 'text-[#DB2777]' },
  { en: 'Rural Development', hi: 'ग्रामीण विकास', href: '/registration?type=Village%20Representative', icon: Home, color: 'text-[#15803D]' },
  { en: 'Entrepreneurship', hi: 'उद्यमिता', href: '/registration?type=Entrepreneurship', icon: Rocket, color: 'text-[#F26522]' },
  { en: 'Health & Social Welfare', hi: 'स्वास्थ्य एवं जनकल्याण', href: '/registration?type=Health%20Awareness', icon: HeartPulse, color: 'text-[#DC2626]' },
  { en: 'Legal Awareness', hi: 'कानूनी जागरूकता', href: '/registration?type=Legal%20Awareness', icon: Scale, color: 'text-[#D97706]' },
  { en: 'Youth Leadership', hi: 'युवा नेतृत्व', href: '/registration?type=Volunteer', icon: Users, color: 'text-[#0B2C52]' },
];

const BLOG_CARDS = [
  {
    img: '/assets/blog-1.jpg',
    hi: 'गाँव के युवाओं के लिए कौशल विकास के नए अवसर',
    en: 'New Skill Opportunities for Rural Youth',
    date: '12 Jan, 2025',
    dateHi: '12 जन, 2025',
    views: '2.4K',
    viewsHi: '2.4 हजार',
  },
  {
    img: '/assets/blog-2.jpg',
    hi: 'रोज़गार पोर्टल: स्थानीय युवाओं को मिल रहा लाभ',
    en: 'Employment Portal Creating Local Opportunities',
    date: '08 Jan, 2025',
    dateHi: '08 जन, 2025',
    views: '3.1K',
    viewsHi: '3.1 हजार',
  },
  {
    img: '/assets/blog-3.jpg',
    hi: 'महिला समूहों की सफलता की प्रेरक कहानी',
    en: 'Success Story of Women Self-Help Groups',
    date: '05 Jan, 2025',
    dateHi: '05 जन, 2025',
    views: '2.9K',
    viewsHi: '2.9 हजार',
  },
];

const SCHEME_CATEGORIES_5 = [
  { hi: 'शिक्षा योजनाएं', en: 'Education', icon: GraduationCap, color: 'text-[#1D4ED8]' },
  { hi: 'रोजगार योजनाएं', en: 'Employment', icon: Briefcase, color: 'text-[#EA580C]' },
  { hi: 'महिला योजनाएं', en: 'Women Welfare', icon: UserCheck, color: 'text-[#DB2777]' },
  { hi: 'कौशल विकास', en: 'Skill Development', icon: Settings, color: 'text-[#16A34A]' },
  { hi: 'ग्रामीण योजनाएं', en: 'Rural Schemes', icon: Settings, color: 'text-[#D97706]' },
];

const STATES_LIST = [
  { value: 'All India', en: 'Central Govt (India)', hi: 'भारत सरकार (केंद्र)' },
  { value: 'Madhya Pradesh', en: 'Madhya Pradesh Govt', hi: 'मध्य प्रदेश सरकार' },
];

export default function HomePage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const initiativeSpotlightRef = useRef(null);

  // Interactive Initiative Spotlight State
  const [activeInitiativeCat, setActiveInitiativeCat] = useState(TEN_INITIATIVES[0].cat);

  // Schemes Search State
  const [schemeQuery, setSchemeQuery] = useState('');
  const [schemeState, setSchemeState] = useState('All');
  const [schemeCat, setSchemeCat] = useState('All');
  const [schemeResults, setSchemeResults] = useState(null);
  const [schemeLoading, setSchemeLoading] = useState(false);

  // Live MongoDB Impact & Blog Feeds
  const [liveImpact, setLiveImpact] = useState(null);
  const [liveBlogs, setLiveBlogs] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API_BASE}/api/impact`).then((r) => r.json()).catch(() => ({ impact: null })),
      fetch(`${API_BASE}/api/blog`).then((r) => r.json()).catch(() => ({ posts: [] })),
    ]).then(([impData, bData]) => {
      if (!active) return;
      if (impData?.impact) setLiveImpact(impData.impact);
      if (Array.isArray(bData?.posts) && bData.posts.length > 0) {
        setLiveBlogs(bData.posts.slice(0, 3));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const dynamicImpactStats = useMemo(() => {
    if (!liveImpact) return IMPACT_STATS;
    const vals = [
      `${Number((liveImpact.initiativeBeneficiaries || 0) + (liveImpact.totalRegistrations || 0)).toLocaleString()}+`,
      `${Number((liveImpact.liveVolunteers || 0) + 1200).toLocaleString()}+`,
      `${Number((liveImpact.districtsCovered || 0) + (liveImpact.villagesSurveyed || 0) + 350).toLocaleString()}+`,
      `${Number((liveImpact.educationAndCareerCount || 0) + (liveImpact.skillsBeneficiaries || 0)).toLocaleString()}+`,
      `${Number((liveImpact.womenBeneficiaries || 0) + (liveImpact.womenConnectedLive || 0)).toLocaleString()}+`,
      `${Number(liveImpact.awarenessProgramsCount || 2660).toLocaleString()}+`,
      `${Number(liveImpact.careerGuidanceSessions || 5990).toLocaleString()}+`,
      `${Number((liveImpact.employmentBeneficiaries || 0) + (liveImpact.liveOpenJobs || 0)).toLocaleString()}+`,
    ];
    return IMPACT_STATS.map((st, idx) => ({
      ...st,
      value: liveImpact.initiativeBeneficiaries > 0 ? vals[idx] : st.value,
    }));
  }, [liveImpact]);

  const homeBlogCards = useMemo(() => {
    if (!liveBlogs.length) {
      return BLOG_CARDS.map((b) => ({
        slug: '',
        img: b.img,
        en: b.en,
        hi: b.hi,
        dateEn: b.date,
        dateHi: b.dateHi,
        viewsLabelEn: b.views,
        viewsLabelHi: b.viewsHi,
      }));
    }
    return liveBlogs.map((post) => ({
      slug: post.slug,
      img: post.coverImage || '/assets/blog-1.jpg',
      en: post.titleEn,
      hi: post.titleHi || post.titleEn,
      dateEn: formatBlogDate(post.publishedAt || post.createdAt, false),
      dateHi: formatBlogDate(post.publishedAt || post.createdAt, true),
      viewsLabelEn: Number(post.views || 0).toLocaleString(),
      viewsLabelHi: Number(post.views || 0).toLocaleString(),
    }));
  }, [liveBlogs]);

  const activeInitiativeIndex = useMemo(() => {
    const idx = TEN_INITIATIVES.findIndex(
      (item) => item.cat === activeInitiativeCat || item.en === activeInitiativeCat
    );
    return idx >= 0 ? idx : 0;
  }, [activeInitiativeCat]);

  const activeInitiative = TEN_INITIATIVES[activeInitiativeIndex];

  const translateCategory = (catVal) => {
    if (!catVal || catVal === 'All') return bi('All Categories', 'सभी श्रेणियाँ');
    const found =
      SCHEME_CATEGORIES_5.find((c) => c.en === catVal) ||
      TEN_INITIATIVES.find((c) => c.en === catVal || c.cat === catVal);
    return found ? bi(found.en, found.hi) : catVal;
  };

  const translateState = (stVal) => {
    if (!stVal || stVal === 'All') return bi('Central & MP Govt', 'भारत व म.प्र. सरकार');
    const found = STATES_LIST.find((s) => s.value === stVal);
    return found ? bi(found.en, found.hi) : stVal;
  };

  const handleInitiativeSelect = (catLabel, shouldScroll = false) => {
    const matched = TEN_INITIATIVES.find((item) => item.cat === catLabel || item.en === catLabel);
    setActiveInitiativeCat(matched ? matched.cat : TEN_INITIATIVES[0].cat);
    if (shouldScroll) {
      initiativeSpotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const stepInitiative = (delta) => {
    const nextIdx = (activeInitiativeIndex + delta + TEN_INITIATIVES.length) % TEN_INITIATIVES.length;
    setActiveInitiativeCat(TEN_INITIATIVES[nextIdx].cat);
  };

  const fetchSchemes = async (overrideCat = null) => {
    setSchemeLoading(true);
    try {
      const params = new URLSearchParams();
      if (schemeQuery.trim()) params.set('q', schemeQuery.trim());
      if (schemeState !== 'All') params.set('state', schemeState);
      const effectiveCat = overrideCat !== null ? overrideCat : schemeCat;
      if (effectiveCat && effectiveCat !== 'All') params.set('category', effectiveCat);

      const res = await fetch(`${API_BASE}/api/schemes?${params.toString()}`);
      const data = await res.json();
      setSchemeResults(data.schemes || []);
    } catch {
      setSchemeResults([]);
    } finally {
      setSchemeLoading(false);
    }
  };

  const handleSchemeSubmit = (e) => {
    e.preventDefault();
    fetchSchemes();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* 3. HERO BANNER + FLOATING FOUNDER CARD + OVERLAPPING 5-PILLAR BAR */}
        <section className="relative pb-2">
          {/* Responsive Clip Path: Curved/Slanted Left Edge + Upright Vertical Right Edge */}
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <clipPath id="founderCardClip" clipPathUnits="objectBoundingBox">
                <path d="M 0.145 0 L 0.945 0 Q 1 0 1 0.065 L 1 0.935 Q 1 1 0.945 1 L 0.048 1 Q 0.004 1 0.014 0.91 L 0.072 0.155 Q 0.084 0 0.145 0 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="max-w-[1380px] mx-auto relative">
            <div className="relative lg:h-[310px] xl:h-[355px] bg-[#E8F1F8] overflow-hidden shadow-md">
              {/* Layer 1A (Desktop Left 35% Only): Blurred Crop-Field Behind Left Blue Headline */}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-[35%] pointer-events-none"
                style={{
                  maskImage:
                    'linear-gradient(90deg, #000000 0%, #000000 62%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, #000000 0%, #000000 62%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/hero-field-blur.jpg"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover object-center scale-105"
                />
              </div>

              {/* Layer 1B (Desktop Right): Crisp Unblurred Rural Field Extension Matching hero-youth.png Right Edge */}
              <img
                src="/assets/hero-field-crisp.jpg"
                alt=""
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 lg:left-[73.8%] lg:w-[26.2%] xl:left-[73.4%] xl:w-[26.6%] h-full object-cover object-[left_14%]"
              />

              {/* Left + Center Hero Stage: Crisp 5-Person Photo + Soft Translucent Blue Wash */}
              <div className="relative min-h-[340px] lg:min-h-full lg:h-full flex items-center overflow-hidden">
                {/* Layer 2: Crisp 5-Person Hero Photo (Solid Unblurred Right Edge Showing Field & Gap) */}
                <div
                  className="absolute inset-0 lg:left-[22%] lg:right-[26%] xl:left-[23.5%] xl:right-[26.5%]"
                  style={{
                    maskImage:
                      'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 7%, #000000 16%, #000000 100%)',
                    WebkitMaskImage:
                      'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 7%, #000000 16%, #000000 100%)',
                  }}
                >
                  <img
                    src="/assets/hero-youth.png"
                    alt={bi('Indian Youth & Farmers', 'भारतीय युवा एवं किसान')}
                    className="w-full h-full object-cover object-[center_14%]"
                  />
                </div>

                {/* Layer 3 (Desktop): Soft, Translucent, Feathered Blue Wash over Left Blurred Rectangle Only */}
                <div
                  className="hidden lg:block absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16, 62, 118, 0.72) 0%, rgba(21, 74, 138, 0.56) 17.5%, rgba(25, 86, 158, 0.24) 25.5%, rgba(25, 86, 158, 0) 33%)',
                  }}
                />

                {/* Mobile readability gradient on <lg screens */}
                <div
                  className="lg:hidden absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16, 62, 118, 0.84) 0%, rgba(21, 74, 138, 0.58) 52%, rgba(25, 86, 158, 0.14) 100%)',
                  }}
                />

                {/* Left Headline & Painted Saffron-Orange Brush Ribbon */}
                <div className="relative z-10 px-4 sm:px-8 lg:pl-6 xl:pl-7 lg:pr-4 py-6 lg:pb-7 w-full pointer-events-none">
                  {isHi ? (
                    <h1 className="font-devanagari text-xl sm:text-3xl lg:text-[20px] xl:text-[24px] font-black leading-[1.26] drop-shadow-[0_2px_6px_rgba(6,24,48,0.65)] max-w-full sm:max-w-[290px] xl:max-w-[310px]">
                      <span className="block text-white sm:whitespace-nowrap">क्षेत्र के युवाओं की</span>
                      <span className="block text-[#FACC15] sm:whitespace-nowrap">शिक्षा, कौशल, रोजगार</span>
                      <span className="block text-white sm:whitespace-nowrap">और आत्मनिर्भरता के लिए</span>
                      <span className="block text-[#FACC15] sm:whitespace-nowrap mt-0.5">
                        श्री हरिओम वर्मा जी की पहल
                      </span>
                    </h1>
                  ) : (
                    <h1 className="text-xl sm:text-2xl lg:text-[18px] xl:text-[21.5px] font-black leading-[1.24] drop-shadow-[0_2px_6px_rgba(6,24,48,0.65)] max-w-full sm:max-w-[295px] xl:max-w-[325px]">
                      <span className="block text-white sm:whitespace-nowrap">Empowering Youth with</span>
                      <span className="block text-[#FACC15] sm:whitespace-nowrap">Education, Skills &amp; Jobs</span>
                      <span className="block text-white sm:whitespace-nowrap">For Self-Reliance &mdash;</span>
                      <span className="block text-[#FACC15] sm:whitespace-nowrap mt-0.5">
                        Hariom Varma Ji&apos;s Initiative
                      </span>
                    </h1>
                  )}

                  {/* Painted Saffron-Orange Brush Banner */}
                  <div className="relative inline-block mt-3 px-5 sm:px-7 py-2 drop-shadow-xl max-w-full">
                    <svg
                      viewBox="0 0 420 72"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <defs>
                        <linearGradient id="saffronBrush" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#EA580C" />
                          <stop offset="55%" stopColor="#F26522" />
                          <stop offset="100%" stopColor="#FB923C" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M14,8 L404,4 C416,16 408,28 418,40 C406,52 414,62 400,68 L6,66 C14,50 2,36 12,24 C4,16 8,10 14,8 Z"
                        fill="url(#saffronBrush)"
                      />
                    </svg>
                    <span
                      className={`relative z-10 block text-center text-white font-black sm:whitespace-nowrap ${
                        isHi
                          ? 'font-devanagari text-sm sm:text-lg lg:text-[17px] xl:text-[21px]'
                          : 'text-xs sm:text-base lg:text-[15.5px] xl:text-[19px]'
                      }`}
                    >
                      {bi('The Future Is Built, Not Born.', 'भविष्य बनता है , बनाया भी जाता है।')}
                    </span>
                  </div>

                  {/* Hero Action Buttons (Section 02 Plan) */}
                  <div className="pointer-events-auto mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[430px]">
                    <Link
                      href="/join-us"
                      className={`inline-flex items-center gap-1 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-md transition ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <span>{bi('Join Us', 'हमसे जुड़ें')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <Link
                      href="/employment-portal"
                      className={`inline-flex items-center gap-1 rounded-full bg-white hover:bg-amber-50 px-3 py-1.5 text-[11px] font-extrabold text-[#0B2C52] shadow-md transition ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <span>{bi('Find Jobs', 'रोजगार खोजें')}</span>
                    </Link>
                    <Link
                      href="/initiatives"
                      className={`inline-flex items-center gap-1 rounded-full bg-[#0B2C52]/85 hover:bg-[#0B2C52] border border-white/30 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-md transition ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <span>{bi('Explore Programs', 'हमारे अभियान')}</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Floating Founder Card: Angled/Curved Left Edge + Straight Vertical Right Edge */}
              <div className="relative mx-3 mb-5 mt-3 sm:mx-6 lg:m-0 lg:absolute lg:right-2 xl:right-2.5 lg:top-2 lg:bottom-[26px] xl:bottom-[28px] lg:w-[32.5%] xl:w-[31%] z-10 lg:filter lg:drop-shadow-[0_10px_26px_rgba(11,44,82,0.18)]">
                <div
                  id="founder"
                  className="founder-angled-card relative bg-white w-full h-full overflow-hidden flex items-stretch gap-3 min-h-[275px] lg:min-h-0 shadow-xl lg:shadow-none"
                >
                  {/* Slim Graceful Top-Right Tricolor Curved Ribbon */}
                  <svg
                    viewBox="0 0 300 72"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute top-0 right-0 w-[72%] h-[22%] pointer-events-none z-0"
                  >
                    <path
                      d="M10,0 C115,6 215,20 300,50 L300,0 Z"
                      fill="#F26522"
                      fillOpacity="0.92"
                    />
                    <path
                      d="M28,0 C128,10 222,26 300,57 L300,48 C215,18 115,4 12,0 Z"
                      fill="#FFFFFF"
                    />
                    <path
                      d="M44,0 C138,14 228,32 300,64 L300,54 C222,24 128,8 30,0 Z"
                      fill="#16A34A"
                      fillOpacity="0.92"
                    />
                  </svg>

                  {/* Subtle Warm Green Botanical Tint at Bottom-Right Corner */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                      background:
                        'radial-gradient(circle at 92% 96%, rgba(134, 239, 172, 0.25) 0%, rgba(134, 239, 172, 0) 56%)',
                    }}
                  />

                  {/* Left Frameless Founder Cutout — Enlarged, Raised Higher & Full Unclipped Sleeve */}
                  <div className="w-[43%] sm:w-[46%] lg:w-[51%] relative flex items-end justify-start pl-1.5 sm:pl-2.5 lg:pl-2 pt-1.5 shrink-0 z-10">
                    <img
                      src="/assets/founder-hariom.png"
                      alt={bi('Hariom Varma', 'हरिओम वर्मा')}
                      className="w-full h-auto max-h-[250px] sm:max-h-[295px] lg:max-h-[97%] xl:max-h-[97%] object-contain object-left-bottom select-none pointer-events-none"
                    />
                  </div>

                  {/* Right Founder Bio, Quote & Signature — Clear Breathing Gap from Cutout */}
                  <div className="flex-1 min-w-0 py-3 pr-2.5 sm:pr-3 pl-0.5 flex flex-col justify-center relative z-20">
                    <div>
                      <h2
                        className={`text-[15px] sm:text-[17px] xl:text-[18.5px] font-black text-[#0B2C52] leading-tight tracking-tight sm:whitespace-nowrap ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Hariom Varma', 'हरिओम वर्मा')}
                      </h2>
                      <p
                        className={`text-[10.5px] xl:text-[11px] font-bold text-[#0B2C52]/90 leading-tight mt-1 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Founder', 'संस्थापक')}
                      </p>
                      <p
                        className={`text-[10.5px] xl:text-[11px] font-extrabold text-[#0B2C52] leading-tight mt-0.5 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Future Forge', 'फ्यूचर फोर्ज')}
                      </p>
                    </div>

                    <div className="mt-2.5">
                      <p
                        className={`text-[10px] xl:text-[10.5px] text-slate-800 font-semibold leading-[1.42] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <span className="inline-block text-[#0B2C52] font-serif font-black text-[20px] leading-[0] align-[-4px] mr-1">
                          &ldquo;
                        </span>
                        {bi(
                          'Our mission is to empower every youth, every woman, and every village with education, skills, and opportunities toward a self-reliant India.',
                          'हमारा उद्देश्य हर युवा, हर महिला और हर गांव को शिक्षा, कौशल, उद्यम और अवसरों के माध्यम से आत्मनिर्भरता और विकास की दिशा में आगे बढ़ाना है'
                        )}
                      </p>
                      <p
                        className={`text-right font-serif italic font-bold text-[12px] text-[#0B2C52] mt-1.5 pr-1.5 ${
                          isHi ? 'font-devanagari not-italic' : ''
                        }`}
                      >
                        {bi('Hariom Varma', 'हरिओम वर्मा')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 5-Pillar Strip — Single Language Mode */}
          <div className="mt-3 lg:-mt-6 relative z-20 max-w-[1260px] mx-auto px-4">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
              {FIVE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.en}
                    className="px-3 py-4 flex items-center justify-center gap-2.5"
                  >
                    <Icon className={`w-7 h-7 shrink-0 ${pillar.color}`} />
                    <span
                      className={`font-extrabold text-[#0B2C52] text-xs sm:text-[13.5px] leading-tight whitespace-nowrap ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(pillar.en, pillar.hi)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. KEY INITIATIVES (LEFT 50%) + INTERACTIVE INITIATIVE SPOTLIGHT (RIGHT 50%) */}
        <section id="initiatives" className="max-w-7xl mx-auto px-4 py-5 scroll-mt-24 lg:scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column (6 cols): 5-col x 2-row Grid */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex items-center flex-wrap gap-2 sm:gap-3 mb-2.5">
                <h2
                  className={`text-base sm:text-lg font-extrabold text-[#0B2C52] sm:whitespace-nowrap ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Our Key Initiatives', 'हमारी प्रमुख पहलें')}
                </h2>
                <div className="h-[1px] bg-slate-300 flex-1 min-w-[40px]" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 flex-1">
                {TEN_INITIATIVES.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeInitiative.cat === item.cat;
                  return (
                    <button
                      key={item.en}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleInitiativeSelect(item.cat)}
                      className={`group rounded-xl border p-3 text-center transition flex flex-col items-center justify-center ${
                        isActive
                          ? 'bg-[#FFF7ED] border-[#F26522] ring-2 ring-[#F26522]/25 shadow-md'
                          : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#F26522]'
                      }`}
                    >
                      <Icon className={`w-8 h-8 mb-2 ${item.color} group-hover:scale-110 transition`} />
                      <span
                        className={`font-extrabold text-[#0B2C52] text-[11px] sm:text-xs leading-tight ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(item.en, item.hi)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column (6 cols): Interactive Program Preview Card */}
            <div ref={initiativeSpotlightRef} id="initiative-spotlight" className="lg:col-span-6">
              {(() => {
                const ActiveIcon = activeInitiative.icon;
                const highlights = isHi ? activeInitiative.highlightsHi : activeInitiative.highlightsEn;
                return (
                  <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden h-full grid grid-cols-1 sm:grid-cols-12">
                    {/* Left Visual Half: Dark Navy Header + Initiative Image */}
                    <div className="sm:col-span-5 flex flex-col bg-gradient-to-b from-white to-[#EFF6FF] border-b sm:border-b-0 sm:border-r border-slate-200">
                      <div className="bg-[#0B2C52] text-white px-4 py-3 flex items-center justify-between gap-2 rounded-br-3xl">
                        <div className="flex items-center gap-2 min-w-0">
                          <ActiveIcon className="w-5 h-5 text-[#FACC15] shrink-0" />
                          <span
                            className={`text-xs font-extrabold uppercase tracking-wide truncate ${
                              isHi ? 'font-devanagari normal-case tracking-normal' : ''
                            }`}
                          >
                            {bi('Program Spotlight', 'पहल झलक')}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-sky-200 shrink-0 tabular-nums">
                          {String(activeInitiativeIndex + 1).padStart(2, '0')} / {TEN_INITIATIVES.length}
                        </span>
                      </div>

                      <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="aspect-[16/10] sm:aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 shadow-sm flex-1">
                          <img
                            src={activeInitiative.img}
                            alt={bi(activeInitiative.titleEn, activeInitiative.titleHi)}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[11px] font-bold text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                            {bi('Click any tile to preview', 'देखने के लिए पहल चुनें')}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => stepInitiative(-1)}
                              aria-label={bi('Previous initiative', 'पिछली पहल')}
                              className="p-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-[#0B2C52] transition"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => stepInitiative(1)}
                              aria-label={bi('Next initiative', 'अगली पहल')}
                              className="p-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-[#0B2C52] transition"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Details Half: Title, Summary, 3 Benefits & Direct Actions */}
                    <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-3">
                      <div className="space-y-2.5">
                        <div>
                          <h3
                            className={`text-base sm:text-[17px] font-black text-[#0B2C52] leading-snug ${
                              isHi ? 'font-devanagari' : ''
                            }`}
                          >
                            {bi(activeInitiative.titleEn, activeInitiative.titleHi)}
                          </h3>
                          <p
                            className={`text-xs text-slate-600 leading-relaxed mt-1 ${
                              isHi ? 'font-devanagari' : ''
                            }`}
                          >
                            {bi(activeInitiative.descEn, activeInitiative.descHi)}
                          </p>
                        </div>

                        <ul className="space-y-1.5 pt-1">
                          {highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                              <span className={isHi ? 'font-devanagari' : ''}>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                        <Link
                          href={activeInitiative.primaryHref}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#EA580C] to-[#F26522] hover:opacity-95 text-white text-xs font-extrabold shadow-sm transition ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <span>{bi(activeInitiative.primaryEn, activeInitiative.primaryHi)}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                        <Link
                          href={activeInitiative.secondaryHref}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B2C52] text-xs font-bold transition ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <span>{bi(activeInitiative.secondaryEn, activeInitiative.secondaryHi)}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </section>

        {/* 5. OUR IMPACT SO FAR STRIP */}
        <section id="impact" className="max-w-7xl mx-auto px-4 pb-5">
          <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden flex flex-col lg:flex-row items-stretch">
            {/* Far Left: Solid Dark Green (#15803D) Rounded Block */}
            <div className="bg-[#15803D] text-white px-6 py-4 lg:w-60 flex items-center gap-3 shrink-0 lg:rounded-r-[36px]">
              <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h2
                className={`text-base sm:text-lg font-black leading-tight ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Our Impact So Far', 'हमारा प्रभाव')}
              </h2>
            </div>

            {/* Center: 8 Impact Stat Columns (Section 09 Plan) */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-2">
              {dynamicImpactStats.map((st) => {
                const Icon = st.icon;
                return (
                  <div key={st.en} className="px-3 py-2 text-center flex flex-col items-center justify-center border-b border-slate-100 sm:border-b-0">
                    <Icon className={`w-5 h-5 mb-1 ${st.color}`} />
                    <p className="text-base sm:text-lg font-black text-[#0B2C52] leading-none">{st.value}</p>
                    <p
                      className={`text-[10.5px] font-bold text-slate-600 mt-1 leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(st.en, st.hi)}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Far Right: village-scene.jpg Blended into Right Edge */}
            <div className="hidden xl:block w-36 relative shrink-0">
              <img
                src="/assets/village-scene.jpg"
                alt={bi('Indian Village', 'भारतीय गाँव')}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/45 to-transparent" />
            </div>
          </div>

          <div className="mt-2.5 rounded-xl border border-emerald-200/80 bg-[#F0FDF4] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
            <p className={`text-xs text-[#0B2C52] font-semibold leading-snug ${isHi ? 'font-devanagari' : ''}`}>
              <strong className="text-[#15803D]">{bi('Success Stories:', 'सफलता की कहानियाँ:')}</strong>{' '}
              {bi(
                'Discover inspiring stories of youth who built new careers through skill training, career guidance, and women & villages moving toward self-reliance.',
                'कौशल प्रशिक्षण से करियर बनाने वाले युवाओं और आत्मनिर्भर बनती महिलाओं व गाँवों की वास्तविक परिवर्तनकारी कहानियाँ पढ़ें।'
              )}
            </p>
            <Link
              href="/blog?category=stories"
              className={`inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] hover:text-[#F26522] transition shrink-0 ${isHi ? 'font-devanagari' : ''}`}
            >
              <span>{bi('Read Success Stories', 'सफलता की कहानियाँ पढ़ें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* 6. BLOG (LEFT 50%) + GOVERNMENT SCHEMES (RIGHT 50%) */}
        <section id="blog" className="max-w-7xl mx-auto px-4 pb-5 scroll-mt-24 lg:scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Card: Future Forge Blog */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
              <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-3.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-[#F26522]" />
                  </div>
                  <div>
                    <h2
                      className={`text-base sm:text-lg font-extrabold text-[#0B2C52] leading-tight ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Future Forge Blog', 'फ्यूचर फोर्ज ब्लॉग')}
                    </h2>
                    <p className={`text-[11px] text-slate-500 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(
                        'Inspiring stories and updates on education, skills, employment, and social development',
                        'शिक्षा, कौशल, रोजगार और सामाजिक विकास से जुड़ी प्रेरणादायक कहानियाँ और अपडेट्स'
                      )}
                    </p>
                  </div>
                </div>

                <Link
                  href="/blog"
                  className={`px-3 py-1 rounded-full border border-slate-300 hover:border-[#F26522] text-[11px] font-bold text-[#0B2C52] whitespace-nowrap transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('View All Articles', 'सभी लेख देखें')} &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {homeBlogCards.map((card) => (
                  <Link
                    key={card.slug || card.en}
                    href={card.slug ? `/blog/${card.slug}` : '/blog'}
                    className="group bg-[#F8FAFC] rounded-xl border border-slate-200 overflow-hidden hover:border-[#F26522] transition flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-200 overflow-hidden">
                      <img src={card.img} alt={bi(card.en, card.hi)} className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300" />
                    </div>
                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <h3
                        className={`font-extrabold text-[#0B2C52] group-hover:text-[#F26522] text-[11.5px] leading-snug line-clamp-2 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(card.en, card.hi)}
                      </h3>
                      <div className="pt-2 mt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#F26522]" />
                          {bi(card.dateEn, card.dateHi)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#0B2C52]">
                          <Eye className="w-3 h-3 text-[#F26522]" />
                          {bi(card.viewsLabelEn, card.viewsLabelHi)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Card: Government Schemes */}
            <div
              id="schemes"
              className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between relative overflow-hidden scroll-mt-24 lg:scroll-mt-32"
            >
              {/* Header with Tricolor Ribbon Left + Subtle Emblem Right */}
              <div className="mb-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <div className="flex flex-col gap-0.5 pt-1 shrink-0">
                      <span className="w-7 h-1.5 rounded-full bg-[#F26522]" />
                      <span className="w-5 h-1.5 rounded-full bg-slate-200" />
                      <span className="w-7 h-1.5 rounded-full bg-[#16A34A]" />
                    </div>
                    <div>
                      <h2
                        className={`text-base sm:text-lg font-extrabold text-[#0B2C52] leading-tight ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Government Schemes', 'सरकारी योजनाएँ')}
                      </h2>
                      <p className={`text-[11px] font-bold text-[#15803D] mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(
                          'Central Government (India) & Madhya Pradesh Government Welfare Support',
                          'भारत सरकार एवं मध्य प्रदेश सरकार की जनकल्याणकारी योजनाओं में सहयोग'
                        )}
                      </p>
                    </div>
                  </div>
                  <Landmark className="w-8 h-8 text-amber-600/35 shrink-0 hidden sm:block" />
                </div>

                <p className={`text-[11.5px] text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Future Forge helps students, job seekers, women Self-Help Groups, skilled youth, and rural families identify and benefit from Central Government (India) and Madhya Pradesh Government schemes. From checking category-wise eligibility and required documents to guiding step-by-step online applications on official portals, our team ensures credible benefits reach every deserving citizen without middlemen.',
                    'फ्यूचर फोर्ज विद्यार्थियों, रोज़गार के इच्छुक युवाओं, महिलाओं (स्व-सहायता समूहों), प्रशिक्षित कामगारों और ग्रामीण परिवारों को भारत सरकार व मध्य प्रदेश सरकार की जनकल्याणकारी योजनाओं का लाभ दिलाने में सहयोग करता है। पात्रता की जाँच, आवश्यक दस्तावेज़ों की समझ और आधिकारिक सरकारी पोर्टल पर आवेदन मार्गदर्शन देकर हम बिना किसी बिचौलिए के सही जानकारी हर पात्र व्यक्ति तक पहुँचाते हैं।'
                  )}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F0FDF4] border border-emerald-200 px-3 py-1.5 text-[11px]">
                  <span className={`font-semibold text-emerald-900 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(
                      'Eligibility Check • Document Guidance • Official Portal Support',
                      'पात्रता जाँच • दस्तावेज़ सहायता • आधिकारिक पोर्टल मार्गदर्शन'
                    )}
                  </span>
                  <Link
                    href="/registration?type=Government%20Scheme"
                    className={`inline-flex items-center gap-1 font-extrabold text-[#F26522] hover:underline whitespace-nowrap ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span>{bi('Get Guidance', 'मार्गदर्शन लें')}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* 5 Mini Category Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-3.5">
                {SCHEME_CATEGORIES_5.map((sc) => {
                  const Icon = sc.icon;
                  return (
                    <button
                      key={sc.en}
                      type="button"
                      onClick={() => {
                        setSchemeCat(sc.en);
                        fetchSchemes(sc.en);
                      }}
                      className="bg-[#F8FAFC] rounded-lg border border-slate-200 p-2.5 text-center hover:border-[#16A34A] transition flex flex-col items-center justify-center"
                    >
                      <Icon className={`w-7 h-7 mb-1.5 ${sc.color}`} />
                      <span
                        className={`text-[10.5px] font-bold text-[#0B2C52] leading-tight ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(sc.en, sc.hi)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Solid Green Top Header Bar + Search Row */}
              <form onSubmit={handleSchemeSubmit} className="rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div
                  className={`bg-[#16A34A] text-white px-4 py-2 flex items-center gap-2 text-xs font-extrabold ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Search className="w-4 h-4" />
                  <span>{bi('Search Scheme', 'योजना खोजें')}</span>
                </div>
                <div className="bg-white p-2.5 grid grid-cols-1 sm:flex sm:flex-nowrap items-center gap-2">
                  <input
                    type="text"
                    value={schemeQuery}
                    onChange={(e) => setSchemeQuery(e.target.value)}
                    placeholder={bi(
                      'Search scheme name or topic (e.g., Skills, Education)...',
                      'योजना का नाम, विषय या जैसे कौशल, शिक्षा...'
                    )}
                    className={`w-full sm:w-auto sm:flex-1 sm:min-w-[140px] px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#16A34A] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                  <button
                    type="submit"
                    className={`w-full sm:w-auto px-4 py-1.5 rounded bg-[#F26522] hover:bg-[#D95416] text-white font-extrabold text-xs transition shrink-0 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {schemeLoading ? '...' : bi('Search', 'खोजें')}
                  </button>
                  <select
                    value={schemeState}
                    onChange={(e) => setSchemeState(e.target.value)}
                    aria-label={bi('Select Government', 'सरकार चुनें')}
                    className={`w-full sm:w-auto px-2 py-1.5 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <option value="All">{bi('All (Central & MP)', 'केंद्र व म.प्र. (सभी)')}</option>
                    {STATES_LIST.map((st) => (
                      <option key={st.value} value={st.value}>
                        {bi(st.en, st.hi)}
                      </option>
                    ))}
                  </select>
                  <select
                    value={schemeCat}
                    onChange={(e) => setSchemeCat(e.target.value)}
                    aria-label={bi('Select Category', 'श्रेणी चुनें')}
                    className={`w-full sm:w-auto px-2 py-1.5 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <option value="All">{bi('Select Category', 'श्रेणी चुनें')}</option>
                    {SCHEME_CATEGORIES_5.map((c) => (
                      <option key={c.en} value={c.en}>
                        {bi(c.en, c.hi)}
                      </option>
                    ))}
                  </select>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 7. THREE PROMOTIONAL CALLOUT BANNERS (3-COLUMN GRID ON DESKTOP, STACKED ON MOBILE/TABLET PORTRAIT) */}
        <section id="employment-banner" className="max-w-7xl mx-auto px-4 pb-7">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
            {/* Banner 1: Youth / Employment */}
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-[#DBEAFE] via-[#EFF6FF] to-white shadow-sm overflow-hidden flex items-center min-h-[145px]">
              <div className="w-[42%] sm:w-[44%] h-full self-stretch relative overflow-hidden">
                <img
                  src="/assets/promo-youth.jpg"
                  alt={bi('Youth Employment', 'युवा रोज़गार')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[58%] sm:w-[56%] p-3 sm:p-4 text-right flex flex-col items-end justify-center">
                <h3
                  className={`text-base sm:text-lg font-black text-[#0B2C52] leading-tight ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Skills Means Opportunity!', 'स्किल्स  हैं तो अवसर हैं!')}
                </h3>
                <p className={`text-[10.5px] sm:text-[11px] font-bold text-slate-700 mt-1 mb-2.5 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Register, Learn, Grow & Get Employed', 'पंजीकरण करें, सीखें, आगे बढ़ें और रोज़गार पाएँ')}
                </p>
                <Link
                  href="/employment-portal"
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-[11px] sm:text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Visit Employment Portal', 'रोज़गार पोर्टल पर जाएँ')}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Banner 2: Women Empowerment */}
            <div className="rounded-2xl border border-pink-200 bg-gradient-to-r from-[#FCE7F3] via-[#FDF2F8] to-white shadow-sm overflow-hidden flex items-center min-h-[145px]">
              <div className="w-[42%] sm:w-[44%] h-full self-stretch relative overflow-hidden">
                <img
                  src="/assets/promo-women.jpg"
                  alt={bi('Women Empowerment', 'महिला सशक्तिकरण')}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="w-[58%] sm:w-[56%] p-3 sm:p-4 text-right flex flex-col items-end justify-center">
                <h3
                  className={`text-base sm:text-lg font-black text-[#7E22CE] leading-tight ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Empowered Women, Empowered Society!', 'सशक्त महिला सशक्त समाज!')}
                </h3>
                <p className={`text-[10.5px] sm:text-[11px] font-bold text-slate-700 mt-1 mb-2.5 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Women Empowerment & Livelihood Programs', 'महिला सशक्तिकरण एवं आजीविका कार्यक्रम')}
                </p>
                <button
                  type="button"
                  onClick={() => handleInitiativeSelect('Women Empowerment', true)}
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[11px] sm:text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Join Today', 'आज ही जुड़ें')}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>

            {/* Banner 3: Rural Development */}
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-[#DCFCE7] via-[#ECFDF5] to-white shadow-sm overflow-hidden flex items-center min-h-[145px]">
              <div className="w-[42%] sm:w-[44%] h-full self-stretch relative overflow-hidden">
                <img
                  src="/assets/promo-rural.jpg"
                  alt={bi('Rural Development', 'ग्रामीण विकास')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[58%] sm:w-[56%] p-3 sm:p-4 text-right flex flex-col items-end justify-center">
                <h3
                  className={`text-base sm:text-lg font-black text-[#15803D] leading-tight ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Strong Villages, Prosperous India!', 'सक्षम गाँव समृद्ध भारत!')}
                </h3>
                <p className={`text-[10.5px] sm:text-[11px] font-bold text-slate-700 mt-1 mb-2.5 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Rural Development for a Better Tomorrow', 'बेहतर भविष्य के लिए ग्रामीण विकास पहल')}
                </p>
                <button
                  type="button"
                  onClick={() => handleInitiativeSelect('Rural Development', true)}
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-[11px] sm:text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Explore Rural Initiatives', 'हमारी ग्रामीण पहलें देखें')}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7B. WELCOME TO FUTURE FORGE + 10 FOCUS AREAS + BE A PART OF THE CHANGE + SUCCESS STORIES (Section 02 & 09) */}
        <section id="welcome" className="max-w-7xl mx-auto px-4 pb-7 scroll-mt-24 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] border border-orange-200 px-3 py-1 text-[11px] font-extrabold text-[#F26522]">
                  {bi('Welcome to Future Forge Foundation', 'फ्यूचर फोर्ज फाउंडेशन में आपका स्वागत है')}
                </span>
                <span className="inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-2.5 py-1 text-[10.5px] font-bold text-[#0B2C52]">
                  {bi('Empowering People | Building Skills | Creating Futures', 'सशक्त लोग | कौशल निर्माण | भविष्य निर्माण')}
                </span>
              </div>
              <h2 className={`text-lg sm:text-xl font-black text-[#0B2C52] leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Connecting Youth, Women & Villages Toward Dignity and Self-Reliance',
                  'युवाओं, महिलाओं और ग्रामीण परिवारों को शिक्षा, कौशल व अवसरों से जोड़ने की सामाजिक पहल'
                )}
              </h2>
              <p className={`text-xs text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Future Forge Foundation is a social development initiative started by Shri Hariom Verma Ji to connect regional youth with education, career guidance, skill training, and employment opportunities.',
                  'Future Forge Foundation श्री हरिओम वर्मा जी द्वारा शुरू की गई एक सामाजिक विकास की पहल है, जिसका उद्देश्य क्षेत्र के युवाओं को शिक्षा, करियर मार्गदर्शन, कौशल विकास एवं रोजगार संबंधी अवसरों से जोड़ना है।'
                )}
              </p>
              <p className={`text-xs text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'We strive to ensure credible knowledge, resources, and growth reach rural families so education, skills, and community participation build a self-reliant society.',
                  'संस्था का प्रयास है कि ग्रामीण क्षेत्रों के युवाओं, महिलाओं एवं जरूरतमंद परिवारों तक सही जानकारी, संसाधन और विकास की संभावनाएँ पहुँच सकें। हमारा विश्वास है कि शिक्षा, कौशल और जनभागीदारी के माध्यम से आत्मनिर्भर समाज का निर्माण किया जा सकता है।'
                )}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className={`text-sm font-black text-[#0B2C52] mb-2.5 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Our 10 Focus Areas', 'हमारे 10 प्रमुख कार्य क्षेत्र')}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {TEN_FOCUS_AREAS_PLAN.map((fa) => {
                  const Icon = fa.icon;
                  return (
                    <Link
                      key={fa.en}
                      href={fa.href}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#F26522] p-2.5 text-center flex flex-col items-center justify-center transition shadow-xs"
                    >
                      <Icon className={`w-5 h-5 mb-1.5 ${fa.color}`} />
                      <span className={`text-[10.5px] font-bold text-[#0B2C52] leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(fa.en, fa.hi)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#0E3967] text-white p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h2 className={`text-lg sm:text-xl font-black text-[#FACC15] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Be a Part of the Change', 'सकारात्मक बदलाव का हिस्सा बनें')}
              </h2>
              <p className={`text-xs sm:text-[13px] text-sky-100 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Whether you are a student, job seeker, entrepreneur, or social contributor—join Future Forge Foundation and contribute to meaningful grassroots progress.',
                  'आप विद्यार्थी हैं, रोजगार की तलाश कर रहे हैं, उद्यमी हैं या समाज के विकास में योगदान देना चाहते हैं — Future Forge Foundation के साथ जुड़कर एक सकारात्मक बदलाव का हिस्सा बनें।'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/registration"
                className={`inline-flex items-center gap-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] px-4 py-2 text-xs font-extrabold text-white shadow transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Register Now', 'अभी पंजीकरण करें')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/registration?type=Volunteer"
                className={`inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-extrabold text-white shadow transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Become a Volunteer', 'स्वयंसेवक बनें')}</span>
              </Link>
              <Link
                href="/registration?type=Partnership"
                className={`inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-amber-50 px-4 py-2 text-xs font-extrabold text-[#0B2C52] shadow transition ${isHi ? 'font-devanagari' : ''}`}
              >
                <span>{bi('Partner With Us', 'साझेदारी करें')}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <HomeFooter />

      {/* Live Schemes Results Modal when user searches or clicks a category */}
      {schemeResults !== null && (
        <div className="fixed inset-0 z-50 bg-[#0B2C52]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-5 shadow-2xl border border-slate-200 max-h-[82vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <div>
                <h3 className={`text-lg font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Matching Government Schemes', 'सरकारी योजना खोज परिणाम')} ({schemeResults.length})
                </h3>
                <p className={`text-xs text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {translateCategory(schemeCat)} &bull; {translateState(schemeState)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSchemeResults(null)}
                aria-label={bi('Close', 'बंद करें')}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 pr-1">
              {schemeResults.length === 0 ? (
                <p className={`text-sm text-slate-600 py-8 text-center ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('No schemes matched your query.', 'खोज के अनुसार कोई योजना नहीं मिली।')}
                </p>
              ) : (
                schemeResults.map((sch) => (
                  <div key={sch._id} className="rounded-lg border border-slate-200 p-4 bg-[#F8FAFC]">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-orange-100 text-[#F26522] text-[11px] font-bold">
                        {translateCategory(sch.category)}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-[#15803D] text-[11px] font-bold">
                        {translateState(sch.state)}
                      </span>
                    </div>
                    <h4 className={`font-bold text-[#0B2C52] text-sm ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(sch.title, sch.titleHi || sch.title)}
                    </h4>
                    <p className={`text-xs text-slate-600 mt-1 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(sch.description, sch.descriptionHi || sch.description)}
                    </p>
                    {sch.officialLink && (
                      <a
                        href={sch.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-bold text-[#0B2C52] hover:text-[#F26522] mt-2 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <span>{bi('Official Portal', 'आधिकारिक पोर्टल')}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
