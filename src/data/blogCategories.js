import {
  Briefcase,
  Compass,
  Feather,
  Flame,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  Landmark,
  Lightbulb,
  Megaphone,
  Scale,
  Settings,
  Trophy,
  Users,
} from 'lucide-react';

export const BLOG_CATEGORIES_13 = [
  {
    id: 'education',
    value: 'Education & Career',
    aliases: ['education', 'education & career', 'student', 'career'],
    en: 'Education & Career',
    hi: 'शिक्षा एवं करियर',
    icon: GraduationCap,
    color: '#6D28D9',
    bg: '#F5F3FF',
    badgeBg: 'bg-[#6D28D9]',
    regType: 'Student',
    regLabelEn: 'Register for Education & Career Counselling',
    regLabelHi: 'शिक्षा एवं करियर मार्गदर्शन हेतु पंजीकरण करें',
  },
  {
    id: 'employment',
    value: 'Employment Updates',
    aliases: ['employment', 'employment updates', 'jobs', 'job'],
    en: 'Employment Updates',
    hi: 'रोज़गार अपडेट्स',
    icon: Briefcase,
    color: '#D97706',
    bg: '#FFFBEB',
    badgeBg: 'bg-[#EA580C]',
    regType: 'Job Seeker',
    regLabelEn: 'Register on Employment Portal (Form 03)',
    regLabelHi: 'रोज़गार पोर्टल पर पंजीकरण करें',
  },
  {
    id: 'skills',
    value: 'Skill Development',
    aliases: ['skills', 'skill development', 'digital skills'],
    en: 'Skill Development',
    hi: 'कौशल विकास',
    icon: Settings,
    color: '#16A34A',
    bg: '#F0FDF4',
    badgeBg: 'bg-[#16A34A]',
    regType: 'Skill Development',
    regLabelEn: 'Join Skill Development Batches',
    regLabelHi: 'कौशल विकास प्रशिक्षण से जुड़ें',
  },
  {
    id: 'schemes',
    value: 'Government Schemes',
    aliases: ['government schemes', 'schemes', 'yojana'],
    en: 'Government Schemes',
    hi: 'सरकारी योजनाएँ',
    icon: Landmark,
    color: '#2563EB',
    bg: '#EFF6FF',
    badgeBg: 'bg-[#1D4ED8]',
    regType: 'Government Scheme',
    regLabelEn: 'Request Govt Scheme Guidance',
    regLabelHi: 'सरकारी योजना सहायता प्राप्त करें',
  },
  {
    id: 'women',
    value: 'Women Empowerment',
    aliases: ['women', 'women empowerment'],
    en: 'Women Empowerment',
    hi: 'महिला सशक्तिकरण',
    icon: Users,
    color: '#DB2777',
    bg: '#FDF2F8',
    badgeBg: 'bg-[#DB2777]',
    regType: 'Women Empowerment',
    regLabelEn: 'Join Women Empowerment Mission',
    regLabelHi: 'आत्मनिर्भर महिला अभियान से जुड़ें',
  },
  {
    id: 'entrepreneurship',
    value: 'Business & Entrepreneurship',
    aliases: ['entrepreneurship', 'business & entrepreneurship', 'business', 'startup'],
    en: 'Business & Entrepreneurship',
    hi: 'व्यापार एवं उद्यमिता',
    icon: Lightbulb,
    color: '#EA580C',
    bg: '#FFF7ED',
    badgeBg: 'bg-[#D97706]',
    regType: 'Entrepreneurship',
    regLabelEn: 'Register Your Business / MSME Interest',
    regLabelHi: 'उद्यमिता एवं स्वरोजगार मार्गदर्शन लें',
  },
  {
    id: 'rural',
    value: 'Rural Development',
    aliases: ['rural', 'rural development'],
    en: 'Rural Development',
    hi: 'ग्रामीण विकास',
    icon: HomeIcon,
    color: '#15803D',
    bg: '#F0FDF4',
    badgeBg: 'bg-[#15803D]',
    regType: 'Village Representative',
    regLabelEn: 'Apply as Village Representative',
    regLabelHi: 'ग्राम संपर्क प्रतिनिधि बनें',
  },
  {
    id: 'health',
    value: 'Health & Social Awareness',
    aliases: ['health', 'health & social awareness', 'health awareness'],
    en: 'Health & Social Awareness',
    hi: 'स्वास्थ्य एवं सामाजिक जागरूकता',
    icon: HeartPulse,
    color: '#DC2626',
    bg: '#FEF2F2',
    badgeBg: 'bg-[#DC2626]',
    regType: 'Health Awareness',
    regLabelEn: 'Join Health & Awareness Camps',
    regLabelHi: 'स्वास्थ्य जागरूकता शिविर से जुड़ें',
  },
  {
    id: 'legal',
    value: 'Legal Awareness',
    aliases: ['legal', 'legal awareness', 'citizen rights'],
    en: 'Legal Awareness',
    hi: 'कानूनी जागरूकता',
    icon: Scale,
    color: '#0F766E',
    bg: '#F0FDFA',
    badgeBg: 'bg-[#0F766E]',
    regType: 'Legal Awareness',
    regLabelEn: 'Register for Legal Literacy Session',
    regLabelHi: 'कानूनी जागरूकता सत्र में पंजीकरण करें',
  },
  {
    id: 'founder',
    value: "Founder's Desk",
    aliases: ["founder's desk", 'founders desk', 'founder'],
    en: "Founder's Desk",
    hi: 'संस्थापक की कलम से',
    icon: Feather,
    color: '#7C3AED',
    bg: '#F5F3FF',
    badgeBg: 'bg-[#0B2C52]',
    regType: 'Member',
    regLabelEn: 'Become a Future Forge Member',
    regLabelHi: 'फ्यूचर फोर्ज सदस्य बनें',
  },
  {
    id: 'updates',
    value: 'Foundation Updates',
    aliases: ['foundation updates', 'updates', 'events'],
    en: 'Foundation Updates',
    hi: 'फाउंडेशन अपडेट्स',
    icon: Megaphone,
    color: '#0284C7',
    bg: '#F0F9FF',
    badgeBg: 'bg-[#0284C7]',
    regType: 'Volunteer',
    regLabelEn: 'Become a Future Forge Volunteer',
    regLabelHi: 'फ्यूचर फोर्ज स्वयंसेवक बनें',
  },
  {
    id: 'stories',
    value: 'Success Stories',
    aliases: ['success stories', 'stories', 'local talent'],
    en: 'Success Stories',
    hi: 'सफलता की कहानियाँ',
    icon: Trophy,
    color: '#CA8A04',
    bg: '#FEFCE8',
    badgeBg: 'bg-[#CA8A04]',
    regType: 'Local Talent',
    regLabelEn: 'Showcase Your Local Talent',
    regLabelHi: 'अपनी स्थानीय प्रतिभा पंजीकृत करें',
  },
  {
    id: 'vision2047',
    value: 'Vision 2047',
    aliases: ['vision 2047', 'viksit bharat', 'youth leadership'],
    en: 'Vision 2047',
    hi: 'विज़न 2047',
    icon: Compass,
    color: '#4F46E5',
    bg: '#EEF2FF',
    badgeBg: 'bg-[#4F46E5]',
    regType: 'Volunteer',
    regLabelEn: 'Join Viksit Bharat Youth Leadership',
    regLabelHi: 'विकसित भारत युवा नेतृत्व से जुड़ें',
  },
];

export const ADMIN_BLOG_CATEGORY_OPTIONS = BLOG_CATEGORIES_13.map((c) => c.value);

export function getBlogCategoryMeta(rawCategory = '') {
  const normalized = String(rawCategory || '').trim().toLowerCase();
  return (
    BLOG_CATEGORIES_13.find(
      (c) =>
        c.id === normalized ||
        c.value.toLowerCase() === normalized ||
        c.aliases.includes(normalized)
    ) || BLOG_CATEGORIES_13[0]
  );
}

export function splitArticleParagraphs(textOrArr) {
  if (Array.isArray(textOrArr)) return textOrArr.filter(Boolean);
  return String(textOrArr || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function formatBlogDate(isoOrString, isHi = true) {
  if (!isoOrString) return '';
  const d = new Date(isoOrString);
  if (Number.isNaN(d.getTime())) return String(isoOrString);
  return d.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const HOT_BADGE_ICON = Flame;
