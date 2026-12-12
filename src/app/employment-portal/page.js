'use client';

import React, { useState, useMemo, useRef } from 'react';
import {
  Briefcase,
  Search,
  MapPin,
  GraduationCap,
  BarChart3,
  LayoutGrid,
  Laptop,
  Settings,
  HeartPulse,
  Calculator,
  Megaphone,
  Factory,
  Sprout,
  Users,
  MoreHorizontal,
  Star,
  Flame,
  Clock,
  CheckCircle2,
  Building2,
  FileText,
  LayoutTemplate,
  UserCheck,
  Lightbulb,
  PlaySquare,
  ShieldCheck,
  ArrowRight,
  X,
  User,
  Phone,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const JOB_CATEGORIES = [
  { key: 'IT / Software', en: 'IT / Software', hi: 'आईटी / सॉफ्टवेयर', icon: Laptop, color: 'text-[#2563EB]' },
  { key: 'Engineering', en: 'Engineering', hi: 'इंजीनियरिंग', icon: Settings, color: 'text-[#EA580C]' },
  { key: 'Healthcare', en: 'Healthcare', hi: 'स्वास्थ्य सेवा', icon: HeartPulse, color: 'text-[#E11D48]' },
  { key: 'Education', en: 'Education', hi: 'शिक्षा', icon: GraduationCap, color: 'text-[#3730A3]' },
  { key: 'Accounts & Finance', en: 'Accounts & Finance', hi: 'लेखा एवं वित्त', icon: Calculator, color: 'text-[#DC2626]' },
  { key: 'Sales & Marketing', en: 'Sales & Marketing', hi: 'बिक्री एवं विपणन', icon: Megaphone, color: 'text-[#F26522]' },
  { key: 'Manufacturing', en: 'Manufacturing', hi: 'विनिर्माण', icon: Factory, color: 'text-[#7C3AED]' },
  { key: 'Agriculture', en: 'Agriculture', hi: 'कृषि', icon: Sprout, color: 'text-[#16A34A]' },
  { key: 'Development / NGO', en: 'Development / NGO', hi: 'विकास / एनजीओ', icon: Users, color: 'text-[#6D28D9]' },
  { key: 'More', en: 'More', hi: 'अन्य श्रेणियाँ', icon: MoreHorizontal, color: 'text-[#0B2C52]' },
];

const JOB_LISTINGS = [
  {
    id: 'job-1',
    titleEn: 'Computer Operator',
    titleHi: 'कंप्यूटर ऑपरेटर',
    companyEn: 'Growth Solutions Pvt. Ltd.',
    companyHi: 'ग्रोथ सॉल्यूशंस प्रा. लि.',
    category: 'IT / Software',
    location: 'Lucknow, UP',
    locationHi: 'लखनऊ, उ.प्र.',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: '12th Pass / Graduate',
    qualificationHi: '12वीं पास / स्नातक',
    experience: '0 – 2 Years',
    experienceHi: '0 – 2 वर्ष',
    salaryEn: '₹18,000 – ₹25,000 / month',
    salaryHi: '₹18,000 – ₹25,000 / महीने',
    badge: 'New',
    icon: Laptop,
    iconColor: 'text-[#2563EB]',
    descEn:
      'Manage daily office data entry, MS Office documentation, reporting sheets, and digital record maintenance for client operations.',
    descHi:
      'दैनिक कार्यालय डेटा एंट्री, एमएस ऑफिस दस्तावेज़ प्रबंधन, रिपोर्ट तैयार करना और डिजिटल रिकॉर्ड संभालना।',
  },
  {
    id: 'job-2',
    titleEn: 'Field Executive',
    titleHi: 'फील्ड एग्जीक्यूटिव',
    companyEn: 'ARC Rural Services',
    companyHi: 'एआरसी रूरल सर्विसेज',
    category: 'Sales & Marketing',
    location: 'Varanasi, UP',
    locationHi: 'वाराणसी, उ.प्र.',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: 'Graduate',
    qualificationHi: 'स्नातक',
    experience: '1 – 3 Years',
    experienceHi: '1 – 3 वर्ष',
    salaryEn: '₹20,000 – ₹30,000 / month',
    salaryHi: '₹20,000 – ₹30,000 / महीने',
    badge: 'New',
    icon: Settings,
    iconColor: 'text-[#D97706]',
    descEn:
      'Coordinate local rural distribution partners, onboard community merchants, and conduct field awareness drives across designated blocks.',
    descHi:
      'ग्रामीण भागीदारों के साथ समन्वय, स्थानीय व्यापारियों को जोड़ना और निर्धारित ब्लॉक क्षेत्रों में फील्ड अभियान चलाना।',
  },
  {
    id: 'job-3',
    titleEn: 'Skill Trainer',
    titleHi: 'कौशल प्रशिक्षक',
    companyEn: 'Future Skills Academy',
    companyHi: 'फ्यूचर स्किल्स अकादमी',
    category: 'Education',
    location: 'Regional (UP/Bihar)',
    locationHi: 'क्षेत्रीय (उ.प्र./बिहार)',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: 'Diploma / Graduate',
    qualificationHi: 'डिप्लोमा / स्नातक',
    experience: '2 – 5 Years',
    experienceHi: '2 – 5 वर्ष',
    salaryEn: '₹25,000 – ₹45,000 / month',
    salaryHi: '₹25,000 – ₹45,000 / महीने',
    badge: 'Hot',
    icon: Users,
    iconColor: 'text-[#15803D]',
    descEn:
      'Deliver practical classroom and lab training for youth in employability skills, computer applications, and vocational tracks.',
    descHi:
      'युवाओं को रोजगारपरक कौशल, कंप्यूटर अनुप्रयोग और व्यावसायिक ट्रेड का व्यावहारिक कक्षा एवं लैब प्रशिक्षण प्रदान करना।',
  },
  {
    id: 'job-4',
    titleEn: 'Community Health Worker',
    titleHi: 'सामुदायिक स्वास्थ्य कार्यकर्ता',
    companyEn: 'Swasthya Seva Initiative',
    companyHi: 'स्वास्थ्य सेवा पहल',
    category: 'Healthcare',
    location: 'Lucknow, UP',
    locationHi: 'लखनऊ, उ.प्र.',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: '12th Pass / ANM / GNM',
    qualificationHi: '12वीं पास / ANM / GNM',
    experience: '1 – 3 Years',
    experienceHi: '1 – 3 वर्ष',
    salaryEn: '₹15,000 – ₹22,000 / month',
    salaryHi: '₹15,000 – ₹22,000 / महीने',
    badge: 'New',
    icon: HeartPulse,
    iconColor: 'text-[#DB2777]',
    descEn:
      'Assist doctors at rural preventive health camps, maintain patient wellness registers, and guide families on maternal healthcare.',
    descHi:
      'ग्रामीण स्वास्थ्य शिविरों में चिकित्सकों की सहायता, रोगी रजिस्टर प्रबंधन और परिवारों को स्वास्थ्य परामर्श देना।',
  },
  {
    id: 'job-5',
    titleEn: 'Junior Solar Technician',
    titleHi: 'जूनियर सोलर तकनीशियन',
    companyEn: 'GreenGrid Energy Pvt. Ltd.',
    companyHi: 'ग्रीनग्रिड एनर्जी प्रा. लि.',
    category: 'Engineering',
    location: 'Kanpur, UP',
    locationHi: 'कानपुर, उ.प्र.',
    jobType: 'Apprenticeship',
    jobTypeHi: 'अप्रेंटिसशिप',
    qualification: 'Diploma / Graduate',
    qualificationHi: 'डिप्लोमा / आईटीआई',
    experience: '0 – 2 Years',
    experienceHi: '0 – 2 वर्ष',
    salaryEn: '₹14,000 – ₹20,000 / month',
    salaryHi: '₹14,000 – ₹20,000 / महीने',
    badge: 'New',
    icon: Factory,
    iconColor: 'text-[#7C3AED]',
    descEn:
      'On-the-job apprenticeship training covering rooftop solar panel installation, inverter testing, and rural microgrid upkeep.',
    descHi:
      'सोलर पैनल इंस्टॉलेशन, इन्वर्टर परीक्षण और ग्रामीण माइक्रोग्रिड रखरखाव का व्यावहारिक अप्रेंटिसशिप प्रशिक्षण।',
  },
  {
    id: 'job-6',
    titleEn: 'Accounts & MIS Assistant',
    titleHi: 'लेखा एवं एमआईएस सहायक',
    companyEn: 'Kisan Samriddhi FPO',
    companyHi: 'किसान समृद्धि एफपीओ',
    category: 'Accounts & Finance',
    location: 'Lucknow, UP',
    locationHi: 'लखनऊ, उ.प्र.',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: 'Graduate',
    qualificationHi: 'स्नातक (कॉमर्स)',
    experience: '1 – 3 Years',
    experienceHi: '1 – 3 वर्ष',
    salaryEn: '₹18,000 – ₹24,000 / month',
    salaryHi: '₹18,000 – ₹24,000 / महीने',
    badge: 'New',
    icon: Calculator,
    iconColor: 'text-[#DC2626]',
    descEn:
      'Maintain Tally vouchers, monthly farmer payout reconciliation, GST filings, and transparent project accounting records.',
    descHi:
      'टैली वाउचर, किसान भुगतान मिलान, जीएसटी विवरण और पारदर्शी परियोजना लेखा रिकॉर्ड का संचालन।',
  },
  {
    id: 'job-7',
    titleEn: 'Education & Program Intern',
    titleHi: 'शिक्षा एवं कार्यक्रम इंटर्न',
    companyEn: 'Future Forge Learning Hub',
    companyHi: 'फ्यूचर फोर्ज लर्निंग हब',
    category: 'Development / NGO',
    location: 'Lucknow, UP',
    locationHi: 'लखनऊ, उ.प्र.',
    jobType: 'Internship',
    jobTypeHi: 'इंटर्नशिप',
    qualification: 'Graduate',
    qualificationHi: 'स्नातक / अध्ययनरत',
    experience: '0 – 2 Years',
    experienceHi: 'फ्रेशर / 0 – 2 वर्ष',
    salaryEn: '₹10,000 – ₹12,000 Stipend',
    salaryHi: '₹10,000 – ₹12,000 स्टाइपेंड',
    badge: 'Hot',
    icon: GraduationCap,
    iconColor: 'text-[#3730A3]',
    descEn:
      'Hands-on internship coordinating scholarship workshops, digital literacy drives, and community mobilization in Lucknow clusters.',
    descHi:
      'लखनऊ क्षेत्र में छात्रवृत्ति कार्यशालाओं, डिजिटल साक्षरता और सामुदायिक समन्वय में व्यावहारिक इंटर्नशिप।',
  },
  {
    id: 'job-8',
    titleEn: 'Agri-Input Field Advisor',
    titleHi: 'कृषि सेवा फील्ड सलाहकार',
    companyEn: 'Harit Kranti Agro Co-op',
    companyHi: 'हरित क्रांति एग्रो को-ऑप',
    category: 'Agriculture',
    location: 'Varanasi, UP',
    locationHi: 'वाराणसी, उ.प्र.',
    jobType: 'Full Time',
    jobTypeHi: 'पूर्णकालिक',
    qualification: '12th Pass / Graduate',
    qualificationHi: '12वीं पास / कृषि स्नातक',
    experience: '0 – 2 Years',
    experienceHi: '0 – 2 वर्ष',
    salaryEn: '₹16,000 – ₹22,000 / month',
    salaryHi: '₹16,000 – ₹22,000 / महीने',
    badge: 'New',
    icon: Sprout,
    iconColor: 'text-[#16A34A]',
    descEn:
      'Guide smallholder farmers on soil testing, seed selection, seasonal crop advisory, and organic kitchen gardening.',
    descHi:
      'छोटे किसानों को मिट्टी जांच, उन्नत बीज चयन, फसल परामर्श और जैविक खेती के तरीकों पर मार्गदर्शन।',
  },
];

const CAREER_RESOURCES = [
  {
    id: 'builder',
    titleEn: 'Resume Builder',
    titleHi: 'रिज्यूमे बनाने का टूल',
    subEn: 'Step-by-step',
    subHi: 'चरणबद्ध मार्गदर्शन',
    icon: FileText,
    color: 'text-[#0284C7]',
    bg: 'bg-sky-50 border-sky-200',
    tipsEn: [
      'Start with accurate contact details, city/district, and a clean professional email.',
      'Highlight practical skills, IT familiarity, vocational certificates, and languages known.',
      'List recent education or internship/project experience clearly using crisp bullet points.',
      'Keep your resume focused to 1 page for freshers and save it cleanly as a PDF.',
    ],
    tipsHi: [
      'शीर्ष पर सही नाम, मोबाइल नंबर, जिला/शहर और स्पष्ट ईमेल लिखें।',
      'अपने व्यावहारिक कौशल, कंप्यूटर ज्ञान, प्रमाणपत्र और भाषाओं का उल्लेख करें।',
      'शिक्षा, प्रशिक्षण या इंटर्नशिप अनुभव को छोटे और स्पष्ट बिंदुओं में लिखें।',
      'फ्रेशर्स के लिए रिज्यूमे को 1 पेज में रखें और पीडीएफ के रूप में सेव करें।',
    ],
  },
  {
    id: 'templates',
    titleEn: 'Resume Templates',
    titleHi: 'रिज्यूमे टेम्पलेट्स',
    subEn: 'Professional Formats',
    subHi: 'प्रोफेशनल फॉर्मेट',
    icon: LayoutTemplate,
    color: 'text-[#16A34A]',
    bg: 'bg-emerald-50 border-emerald-200',
    tipsEn: [
      'Chronological Format: Best for candidates with prior 1–5 years of job experience.',
      'Skills-First Functional Format: Ideal for 12th Pass, ITI, Diploma, and first-time job seekers.',
      'Use clean fonts (Inter / Arial / Mangal), consistent margins, and clear section headings.',
    ],
    tipsHi: [
      'क्रोनोलॉजिकल फॉर्मेट: 1–5 वर्ष के कार्य अनुभव वाले अभ्यर्थियों के लिए सर्वोत्तम।',
      'स्किल-आधारित फॉर्मेट: 12वीं पास, आईटीआई, डिप्लोमा और फ्रेशर्स के लिए उपयुक्त।',
      'हमेशा साफ फॉन्ट, स्पष्ट हेडिंग और सरल लेआउट का प्रयोग करें।',
    ],
  },
  {
    id: 'interview',
    titleEn: 'Interview Preparation',
    titleHi: 'इंटरव्यू की तैयारी',
    subEn: 'Common Questions & Tips',
    subHi: 'प्रमुख प्रश्न एवं सुझाव',
    icon: UserCheck,
    color: 'text-[#7E22CE]',
    bg: 'bg-purple-50 border-purple-200',
    tipsEn: [
      'Prepare a confident 60-second introduction covering your background, training, and strengths.',
      'Research the company’s sector and read the job responsibilities carefully beforehand.',
      'Carry neat photocopies of your resume, ID proof, educational certificates, and passport photos.',
    ],
    tipsHi: [
      'अपनी शिक्षा, कौशल और रुचियों पर 60 सेकंड का आत्मविश्वासपूर्ण परिचय तैयार रखें।',
      'आवेदन किए गए पद की जिम्मेदारियों और संस्था के बारे में पहले से जानकारी पढ़ें।',
      'इंटरव्यू में रिज्यूमे, पहचान पत्र और प्रमाणपत्रों की प्रतियां व्यवस्थित रखें।',
    ],
  },
  {
    id: 'guidance',
    titleEn: 'Career Guidance',
    titleHi: 'करियर मार्गदर्शन',
    subEn: 'Choose the Right Path',
    subHi: 'सही राह चुनें',
    icon: Lightbulb,
    color: 'text-[#D97706]',
    bg: 'bg-amber-50 border-amber-200',
    tipsEn: [
      'Combine classroom degrees with short certification courses in digital or technical skills.',
      'Explore structured Apprenticeships and Internships to gain real workplace confidence.',
      'Register on Future Forge Employment Portal to receive timely local job alerts.',
    ],
    tipsHi: [
      'सामान्य पढ़ाई के साथ-साथ डिजिटल या तकनीकी कौशल का सर्टिफिकेट कोर्स अवश्य करें।',
      'व्यावहारिक अनुभव पाने के लिए इंटर्नशिप और अप्रेंटिसशिप अवसरों का लाभ उठाएं।',
      'स्थानीय अवसरों की त्वरित जानकारी के लिए रोजगार पोर्टल पर पंजीकरण करें।',
    ],
  },
  {
    id: 'videos',
    titleEn: 'Video Resources',
    titleHi: 'वीडियो संसाधन',
    subEn: 'All-in-One Learning',
    subHi: 'संपूर्ण लर्निंग गाइड',
    icon: PlaySquare,
    color: 'text-[#DB2777]',
    bg: 'bg-pink-50 border-pink-200',
    tipsEn: [
      'Bilingual orientation modules covering Workplace Communication, MS Office, and Field Sales.',
      'Mock Interview walkthroughs in Hindi & English conducted by HR mentors.',
      'Join our upcoming Skill Development batches to unlock full guided training workshops.',
    ],
    tipsHi: [
      'कार्यस्थल संवाद, कंप्यूटर संचालन और फील्ड सेल्स पर द्विभाषी ओरिएंटेशन मॉड्यूल।',
      'एचआर विशेषज्ञों द्वारा हिंदी और अंग्रेजी में मॉक इंटरव्यू अभ्यास सत्र।',
      'निःशुल्क मार्गदर्शन कार्यशालाओं के लिए आगामी कौशल विकास बैच में पंजीकरण करें।',
    ],
  },
];

export default function EmploymentPortalPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const jobsSectionRef = useRef(null);

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedQualification, setSelectedQualification] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [showAllJobs, setShowAllJobs] = useState(false);

  // Modals State
  const [detailJob, setDetailJob] = useState(null);
  const [applyModal, setApplyModal] = useState(null); // { title, categoryValue }
  const [resourceModal, setResourceModal] = useState(null);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [regId, setRegId] = useState('');
  const [regError, setRegError] = useState('');

  const filteredJobs = useMemo(() => {
    return JOB_LISTINGS.filter((job) => {
      if (selectedCat !== 'All' && selectedCat !== 'More' && job.category !== selectedCat) {
        return false;
      }
      if (jobTypeFilter !== 'All' && job.jobType !== jobTypeFilter) {
        return false;
      }
      if (selectedLocation !== 'All' && job.location !== selectedLocation) {
        return false;
      }
      if (selectedQualification !== 'All' && job.qualification !== selectedQualification) {
        return false;
      }
      if (selectedExperience !== 'All' && job.experience !== selectedExperience) {
        return false;
      }
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const haystack = [
          job.titleEn,
          job.titleHi,
          job.companyEn,
          job.companyHi,
          job.category,
          job.location,
          job.descEn,
          job.descHi,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    searchTerm,
    selectedCat,
    selectedLocation,
    selectedQualification,
    selectedExperience,
    jobTypeFilter,
  ]);

  const displayedJobs = showAllJobs ? filteredJobs : filteredJobs.slice(0, 4);

  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedCat('All');
    setSelectedLocation('All');
    setSelectedQualification('All');
    setSelectedExperience('All');
    setJobTypeFilter('All');
    setShowAllJobs(true);
  };

  const openApplyForm = (title, categoryValue) => {
    setRegId('');
    setRegError('');
    setApplyModal({ title, categoryValue });
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!applyModal) return;
    setSubmitting(true);
    setRegError('');
    try {
      const res = await fetch(`${API_BASE}/api/quick-registration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: applyModal.categoryValue,
          fullName: fullName.trim(),
          mobile: mobile.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || bi('Submission failed', 'सबमिट विफल रहा'));
      setRegId(data.registrationId);
      setFullName('');
      setMobile('');
    } catch (err) {
      setRegError(err.message || bi('Unable to submit right now.', 'अभी सबमिट संभव नहीं है।'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleFilterScroll = () => {
    jobsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* 1. EMPLOYMENT PORTAL HERO BANNER */}
        <section className="relative pb-2">
          <div className="max-w-[1380px] mx-auto relative">
            <div className="relative lg:h-[305px] xl:h-[330px] bg-[#0B2C52] overflow-hidden shadow-md flex items-center">
              {/* Soft Blurred Left Landscape */}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-[36%] pointer-events-none"
                style={{
                  maskImage: 'linear-gradient(90deg, #000000 0%, #000000 62%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, #000000 0%, #000000 62%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/hero-field-blur.jpg"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover scale-105"
                />
              </div>

              {/* Crisp Right Rural Landscape Behind Right Emblem Patch */}
              <img
                src="/assets/hero-field-crisp.jpg"
                alt=""
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 left-[73%] right-0 w-[27%] h-full object-cover object-[left_14%]"
              />

              {/* Center Crisp Youth (Formal Coat, White Shirt & Tie) + Technician + Woman Photograph */}
              <div
                className="absolute inset-0 lg:left-[31.5%] lg:right-[15%] xl:left-[33%] xl:right-[16.5%]"
                style={{
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.48) 7%, #000000 18%, #000000 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.48) 7%, #000000 18%, #000000 100%)',
                }}
              >
                <img
                  src="/assets/hero-employment.png"
                  alt={bi('Job Seekers and Youth', 'रोजगार के अवसर एवं युवा')}
                  className="w-full h-full object-cover object-[center_14%]"
                />
              </div>

              {/* Smooth Deep Navy Left Gradient Wash */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(9, 36, 72, 0.95) 0%, rgba(12, 46, 92, 0.88) 25%, rgba(16, 56, 108, 0.36) 36%, rgba(16, 56, 108, 0) 45%)',
                }}
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(9, 36, 72, 0.92) 0%, rgba(12, 46, 92, 0.7) 65%, rgba(16, 56, 108, 0.25) 100%)',
                }}
              />

              {/* Left Title + Saffron Slogan Ribbon */}
              <div className="relative z-10 max-w-[445px] px-5 sm:px-8 lg:pl-10 py-8 lg:pb-12">
                <h1
                  className={`text-2xl sm:text-3xl xl:text-[36px] font-black text-white leading-tight drop-shadow ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Employment Portal', 'रोज़गार अवसर मंच')}
                </h1>

                <p
                  className={`mt-2 text-xs sm:text-[13px] text-sky-100 leading-relaxed max-w-[390px] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Discover verified jobs, internships, and apprenticeship opportunities to give your career a new direction.',
                    'खोजें नौकरी, इंटर्नशिप और अप्रेंटिसशिप के विश्वसनीय अवसर और बनाएं अपने करियर को नई दिशा।'
                  )}
                </p>

                {/* Saffron Paint Brush Ribbon */}
                <div className="relative inline-block mt-3.5 px-6 py-2 drop-shadow-xl">
                  <svg
                    viewBox="0 0 460 72"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="empBrush" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#EA580C" />
                        <stop offset="55%" stopColor="#F26522" />
                        <stop offset="100%" stopColor="#FB923C" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M14,8 L444,4 C456,16 448,28 458,40 C446,52 454,62 440,68 L6,66 C14,50 2,36 12,24 C4,16 8,10 14,8 Z"
                      fill="url(#empBrush)"
                    />
                  </svg>
                  <span
                    className={`relative z-10 text-white font-black block text-center leading-snug sm:whitespace-nowrap ${
                      isHi
                        ? 'font-devanagari text-sm sm:text-base xl:text-[17.5px]'
                        : 'text-xs sm:text-sm xl:text-[15.5px]'
                    }`}
                  >
                    {bi(
                      'From Skills to Career, Career to Empowered Future',
                      'कौशल से करियर, करियर से सशक्त भविष्य'
                    )}
                  </span>
                </div>
              </div>

              {/* Right Brush-Painted White Foundation Identity Plaque */}
              <div className="hidden lg:flex absolute right-4 xl:right-6 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-[285px] xl:w-[310px] h-[252px] xl:h-[268px]">
                <svg
                  viewBox="0 0 280 200"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full drop-shadow-lg pointer-events-none"
                >
                  <path
                    d="M36,16 C85,6 195,8 250,22 C268,45 272,82 260,115 C270,145 256,174 236,184 C170,192 92,190 34,176 C16,154 8,120 18,92 C6,64 14,32 36,16 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.96"
                  />
                </svg>

                <div className="relative z-10 text-center px-4 py-1.5">
                  <img
                    src="/assets/logo.png"
                    alt={bi('Future Forge', 'फ्यूचर फोर्ज')}
                    className="h-28 xl:h-[132px] w-auto mx-auto mb-1 object-contain"
                  />
                  <p
                    className={`text-xs xl:text-[13px] font-black text-[#0B2C52] ${
                      isHi ? 'font-devanagari leading-[1.35] pt-0.5 tracking-normal' : 'leading-tight tracking-tight'
                    }`}
                  >
                    {bi('FUTURE FORGE', 'फ्यूचर फोर्ज')} 
                  </p>
                  <div className="mt-1.5 pt-1 border-t border-slate-200">
                    <p
                      className={`text-[10px] font-extrabold text-[#15803D] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Education • Skills • Employment', 'शिक्षा • कौशल • रोजगार')}
                    </p>
                    <p
                      className={`text-[10px] font-extrabold text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Empowered Youth • Prosperous Society', 'सशक्त युवा • समृद्ध समाज')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. OVERLAPPING FIND JOBS SEARCH & FILTERS CARD */}
          <div className="-mt-6 relative z-20 max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 sm:p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleFilterScroll();
                }}
                className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pb-3 border-b border-slate-100"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <Briefcase className="w-5 h-5 text-[#F26522]" />
                  <h2
                    className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Find Jobs', 'नौकरी खोजें')}
                  </h2>
                </div>

                <div className="flex-1 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={bi(
                      'Search jobs by Title, Skills, Company or Keywords...',
                      'नौकरी, कौशल, कंपनी या कीवर्ड द्वारा खोजें...'
                    )}
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-[#F26522] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className={`px-6 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs sm:text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow transition shrink-0 ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Search className="w-4 h-4" />
                  <span>{bi('Search', 'खोजें')}</span>
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3">
                {/* Filter 1: Category */}
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#0F3D6E] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label
                      className={`block text-[10.5px] font-bold text-[#0B2C52] leading-tight mb-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Job Category', 'नौकरी श्रेणी')}
                    </label>
                    <select
                      value={selectedCat}
                      onChange={(e) => {
                        setSelectedCat(e.target.value);
                        setJobTypeFilter('All');
                      }}
                      className={`w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <option value="All">{bi('All Categories', 'सभी श्रेणियाँ')}</option>
                      {JOB_CATEGORIES.filter((c) => c.key !== 'More').map((cat) => (
                        <option key={cat.key} value={cat.key}>
                          {bi(cat.en, cat.hi)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Filter 2: Location */}
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0F3D6E] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label
                      className={`block text-[10.5px] font-bold text-[#0B2C52] leading-tight mb-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Location', 'स्थान')}
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className={`w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <option value="All">{bi('All Locations', 'सभी स्थान')}</option>
                      <option value="Lucknow, UP">{bi('Lucknow, UP', 'लखनऊ, उ.प्र.')}</option>
                      <option value="Varanasi, UP">{bi('Varanasi, UP', 'वाराणसी, उ.प्र.')}</option>
                      <option value="Kanpur, UP">{bi('Kanpur, UP', 'कानपुर, उ.प्र.')}</option>
                      <option value="Regional (UP/Bihar)">
                        {bi('Regional (UP/Bihar)', 'क्षेत्रीय (उ.प्र./बिहार)')}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Filter 3: Qualification */}
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#0F3D6E] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label
                      className={`block text-[10.5px] font-bold text-[#0B2C52] leading-tight mb-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Qualification', 'शैक्षिक योग्यता')}
                    </label>
                    <select
                      value={selectedQualification}
                      onChange={(e) => setSelectedQualification(e.target.value)}
                      className={`w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <option value="All">{bi('All Qualifications', 'सभी योग्यता')}</option>
                      <option value="12th Pass / Graduate">
                        {bi('12th Pass / Graduate', '12वीं पास / स्नातक')}
                      </option>
                      <option value="Graduate">{bi('Graduate', 'स्नातक')}</option>
                      <option value="Diploma / Graduate">
                        {bi('Diploma / Graduate', 'डिप्लोमा / स्नातक')}
                      </option>
                      <option value="12th Pass / ANM / GNM">
                        {bi('12th Pass / ANM / GNM', '12वीं पास / ANM / GNM')}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Filter 4: Experience */}
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#0F3D6E] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label
                      className={`block text-[10.5px] font-bold text-[#0B2C52] leading-tight mb-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Experience', 'अनुभव')}
                    </label>
                    <select
                      value={selectedExperience}
                      onChange={(e) => setSelectedExperience(e.target.value)}
                      className={`w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-semibold text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <option value="All">{bi('All Experience', 'सभी अनुभव')}</option>
                      <option value="0 – 2 Years">{bi('0 – 2 Years', '0 – 2 वर्ष')}</option>
                      <option value="1 – 3 Years">{bi('1 – 3 Years', '1 – 3 वर्ष')}</option>
                      <option value="2 – 5 Years">{bi('2 – 5 Years', '2 – 5 वर्ष')}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPLORE JOB CATEGORIES (10 HORIZONTAL CARDS) */}
        <section className="max-w-7xl mx-auto px-4 pt-3 pb-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-[#F26522]" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Explore Job Categories', 'नौकरी श्रेणियाँ')}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                resetAllFilters();
                handleFilterScroll();
              }}
              className={`text-xs font-bold text-[#0B2C52] hover:text-[#F26522] transition ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('View All Categories', 'सभी श्रेणियाँ देखें')} &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-10 gap-2.5">
            {JOB_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCat === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    if (cat.key === 'More') {
                      resetAllFilters();
                    } else {
                      setSelectedCat(isSelected ? 'All' : cat.key);
                      setJobTypeFilter('All');
                      setShowAllJobs(true);
                    }
                    handleFilterScroll();
                  }}
                  className={`rounded-xl border p-2.5 text-center shadow-sm transition flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-orange-50 border-[#F26522] ring-2 ring-[#F26522]/30'
                      : 'bg-white border-slate-200 hover:border-[#F26522]'
                  }`}
                >
                  <Icon className={`w-7 h-7 mb-1.5 ${cat.color}`} />
                  <span
                    className={`text-[10.5px] font-bold text-[#0B2C52] leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi(cat.en, cat.hi)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. FEATURED JOB OPPORTUNITIES */}
        <section ref={jobsSectionRef} className="max-w-7xl mx-auto px-4 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Featured Job Opportunities', 'प्रमुख नौकरी के अवसर')}
              </h2>
              {(selectedCat !== 'All' ||
                jobTypeFilter !== 'All' ||
                searchTerm.trim() !== '' ||
                selectedLocation !== 'All' ||
                selectedQualification !== 'All' ||
                selectedExperience !== 'All') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="ml-2 px-2.5 py-0.5 rounded-full bg-orange-100 text-[#EA580C] text-[10.5px] font-bold hover:bg-orange-200"
                >
                  {bi('Clear Filters', 'फ़िल्टर हटाएँ')} &times;
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAllJobs((prev) => !prev)}
              className={`text-xs font-bold text-[#0B2C52] hover:text-[#F26522] transition ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {showAllJobs
                ? bi('Show Featured (4)', 'प्रमुख 4 देखें')
                : bi('View All Jobs', 'सभी नौकरियाँ देखें')}{' '}
              &rarr;
            </button>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-2">
              <p className={`text-sm font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('No matching job opportunities found.', 'खोज के अनुसार कोई नौकरी नहीं मिली।')}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-1.5 rounded-lg bg-[#F26522] text-white text-xs font-bold"
              >
                {bi('Show All Opportunities', 'सभी अवसर देखें')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {displayedJobs.map((job) => {
                const Icon = job.icon;
                return (
                  <article
                    key={job.id}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition p-3.5 flex flex-col justify-between relative"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                            <Icon className={`w-5 h-5 ${job.iconColor}`} />
                          </div>
                          <div className="min-w-0">
                            <h3
                              className={`text-[13px] font-extrabold text-[#0B2C52] leading-snug ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(job.titleEn, job.titleHi)}
                            </h3>
                            <p
                              className={`text-[10.5px] font-semibold text-slate-600 truncate ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(job.companyEn, job.companyHi)}
                            </p>
                          </div>
                        </div>

                        {job.badge === 'Hot' ? (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#EA580C] text-white text-[10px] font-extrabold shrink-0">
                            <Flame className="w-3 h-3" />
                            <span>{bi('Hot', 'हॉट')}</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-[#16A34A] text-white text-[10px] font-extrabold shrink-0">
                            {bi('New', 'नया')}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-12 gap-2 items-center mb-3">
                        <div className="col-span-12 sm:col-span-7 space-y-1 text-[10.5px] text-slate-700 font-medium">
                          <p className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                            <span className="truncate">{bi(job.location, job.locationHi)}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-[#0F3D6E] shrink-0" />
                            <span className="truncate">{bi(job.jobType, job.jobTypeHi)}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                            <span className="truncate">{bi(job.qualification, job.qualificationHi)}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                            <span className="truncate">{bi(job.experience, job.experienceHi)}</span>
                          </p>
                        </div>

                        <div className="col-span-12 sm:col-span-5">
                          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-center">
                            <p
                              className={`text-[10.5px] font-black text-[#15803D] leading-snug ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(job.salaryEn, job.salaryHi)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setDetailJob(job)}
                        className={`py-1.5 px-2 rounded-lg border border-slate-300 hover:border-[#0B2C52] text-[10.5px] font-bold text-[#0B2C52] transition ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('View Details', 'विवरण देखें')}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openApplyForm(
                            `${bi('Apply for', 'आवेदन करें:')} ${bi(job.titleEn, job.titleHi)}`,
                            `Job Application: ${job.titleEn}`
                          )
                        }
                        className={`py-1.5 px-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-[10.5px] font-extrabold shadow-sm transition ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Apply Now', 'अभी आवेदन करें')}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 5. INTERNSHIP & APPRENTICESHIP SPLIT OPPORTUNITIES */}
        <section className="max-w-7xl mx-auto px-4 pb-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: Internship Opportunities */}
            <div className="relative rounded-2xl border border-sky-200 bg-gradient-to-r from-[#EFF6FF] via-[#F8FBFF] to-white shadow-sm overflow-hidden p-4 sm:p-5 flex items-center min-h-[190px]">
              <div className="relative z-10 w-full sm:w-[66%] space-y-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-[#0B2C52] shrink-0" />
                  <h2
                    className={`text-base sm:text-lg font-black text-[#0B2C52] leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Internship Opportunities', 'इंटर्नशिप के अवसर')}
                  </h2>
                </div>
                <p className={`text-xs text-slate-600 leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Gain real work experience, build practical skills, and kick-start a strong career foundation.',
                    'वास्तविक कार्य अनुभव पाएँ, कौशल विकसित करें और अपने करियर की मजबूत शुरुआत करें।'
                  )}
                </p>
                <ul className={`space-y-1 text-xs font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('Industry Exposure', 'उद्योग का वास्तविक अनुभव')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('Skill Development', 'कौशल विकास')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('Certificate of Completion', 'पूर्णता प्रमाणपत्र')}</span>
                  </li>
                </ul>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setJobTypeFilter('Internship');
                      setSelectedCat('All');
                      setShowAllJobs(true);
                      handleFilterScroll();
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold shadow transition ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span>{bi('Explore Internships', 'इंटर्नशिप देखें')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="hidden sm:block absolute right-0 inset-y-0 w-[38%] pointer-events-none">
                <img
                  src="/assets/student-girl.jpg"
                  alt={bi('Internship Student', 'इंटर्नशिप छात्र')}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F9FCFF] to-transparent" />
              </div>
            </div>

            {/* Right: Apprenticeship Opportunities */}
            <div className="relative rounded-2xl border border-emerald-200 bg-gradient-to-r from-[#F0FDF4] via-[#F6FEF9] to-white shadow-sm overflow-hidden p-4 sm:p-5 flex items-center min-h-[190px]">
              <div className="relative z-10 w-full sm:w-[66%] space-y-2">
                <div className="flex items-center gap-2">
                  <Settings className="w-6 h-6 text-[#16A34A] shrink-0" />
                  <h2
                    className={`text-base sm:text-lg font-black text-[#0B2C52] leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Apprenticeship Opportunities', 'अप्रेंटिसशिप के अवसर')}
                  </h2>
                </div>
                <p className={`text-xs text-slate-600 leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Learn while earning with structured workplace mentoring and hands-on technical mastery.',
                    'सीखते हुए काम करें, व्यावहारिक अनुभव प्राप्त करें और रोज़गार के बेहतर अवसरों के लिए तैयार बनें।'
                  )}
                </p>
                <ul className={`space-y-1 text-xs font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('On-the-Job Training', 'कार्यस्थल पर प्रशिक्षण')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('Stipend (as per scheme)', 'स्टाइपेंड (योजना अनुसार)')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{bi('National Recognition', 'राष्ट्रीय मान्यता')}</span>
                  </li>
                </ul>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setJobTypeFilter('Apprenticeship');
                      setSelectedCat('All');
                      setShowAllJobs(true);
                      handleFilterScroll();
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold shadow transition ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span>{bi('Explore Apprenticeships', 'अप्रेंटिसशिप देखें')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="hidden sm:block absolute right-0 inset-y-0 w-[38%] pointer-events-none">
                <img
                  src="/assets/campaign-skill.jpg"
                  alt={bi('Apprentice Trainee', 'अप्रेंटिस प्रशिक्षु')}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F6FEF9] to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* 6. JOB SEEKER & EMPLOYER DUAL REGISTRATION CALLOUTS */}
        <section className="max-w-7xl mx-auto px-4 pb-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left Navy: Job Seeker Registration */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#1D4ED8] text-white p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3
                    className={`text-base sm:text-lg font-extrabold leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Register as a Job Seeker', 'जॉब सीकर के रूप में पंजीकरण करें')}
                  </h3>
                  <p className={`text-[11.5px] text-sky-100 mt-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(
                      'Create your profile, share your resume, and get matched with verified local opportunities.',
                      'अपनी प्रोफाइल बनाएं, रिज्यूमे साझा करें और उपयुक्त नौकरी के अवसर प्राप्त करें।'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden sm:flex w-14 h-16 rounded-lg bg-white text-[#0B2C52] p-1.5 flex-col justify-between shadow-md rotate-3">
                  <span className="text-[7px] font-black text-center tracking-wider">RESUME</span>
                  <div className="space-y-1">
                    <span className="block h-1 bg-[#16A34A] rounded" />
                    <span className="block h-1 bg-slate-300 rounded w-3/4" />
                    <span className="block h-1 bg-[#F26522] rounded w-4/5" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openApplyForm(
                      bi('Job Seeker Registration', 'जॉब सीकर पंजीकरण'),
                      'Job Seeker Registration'
                    )
                  }
                  className={`px-4 py-2.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition whitespace-nowrap ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Register Now', 'अभी पंजीकरण करें')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Forest Green: Employer Registration */}
            <div className="rounded-2xl bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] text-white p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3
                    className={`text-base sm:text-lg font-extrabold leading-tight ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Register as an Employer', 'नियोक्ता के रूप में पंजीकरण करें')}
                  </h3>
                  <p className={`text-[11.5px] text-emerald-50 mt-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(
                      'Connect with qualified, skilled, and motivated youth talent for your organization.',
                      'अपने संगठन के लिए योग्य, प्रशिक्षित और प्रेरित युवा प्रतिभाओं से जुड़ें।'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden sm:flex w-14 h-16 rounded-lg bg-white/15 border border-white/25 items-center justify-center">
                  <Building2 className="w-8 h-8 text-white" />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openApplyForm(
                      bi('Employer Registration', 'नियोक्ता पंजीकरण'),
                      'Employer Registration'
                    )
                  }
                  className={`px-4 py-2.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition whitespace-nowrap ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Register Now', 'अभी पंजीकरण करें')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. RESUME & INTERVIEW RESOURCES (5 HORIZONTAL CARDS) */}
        <section className="max-w-7xl mx-auto px-4 pb-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#F26522]" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Resume & Interview Resources', 'रिज्यूमे एवं इंटरव्यू संसाधन')}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setResourceModal(CAREER_RESOURCES[0])}
              className={`text-xs font-bold text-[#0B2C52] hover:text-[#F26522] transition ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('View All Resources', 'सभी संसाधन देखें')} &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CAREER_RESOURCES.map((res) => {
              const Icon = res.icon;
              return (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => setResourceModal(res)}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm hover:border-[#F26522] hover:shadow-md transition p-3.5 flex items-center gap-3 text-left"
                >
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${res.bg}`}
                  >
                    <Icon className={`w-5 h-5 ${res.color}`} />
                  </div>
                  <div className="min-w-0">
                    <h3
                      className={`text-xs font-extrabold text-[#0B2C52] leading-snug ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(res.titleEn, res.titleHi)}
                    </h3>
                    <p
                      className={`text-[10.5px] font-semibold text-slate-500 mt-0.5 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(res.subEn, res.subHi)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 8. IMPORTANT INFORMATION / FACILITATION DISCLAIMER BOX */}
        <section className="max-w-7xl mx-auto px-4 pb-6">
          <div className="rounded-xl border border-amber-200/90 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-center gap-2.5 md:w-64 shrink-0">
              <ShieldCheck className="w-8 h-8 text-[#F26522] shrink-0" />
              <h2
                className={`text-sm sm:text-base font-black text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Important Information', 'महत्वपूर्ण सूचना')}
              </h2>
            </div>

            <p
              className={`text-xs text-slate-700 leading-relaxed flex-1 ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi(
                'Future Forge is a not-for-profit organisation that shares verified information about job, internship, and apprenticeship opportunities from partner employers and organisations. We only facilitate access to these opportunities and do not guarantee employment or selection. The final decision regarding hiring or selection rests solely with the respective employer.',
                'फ्यूचर फोर्ज एक गैर-लाभकारी (NGO) संस्था है, जो विभिन्न संगठनों एवं साझेदारों की नौकरी, इंटर्नशिप और अप्रेंटिसशिप के अवसरों की जानकारी साझा करती है। हम केवल इन अवसरों तक पहुँच (facilitation) उपलब्ध कराते हैं और किसी भी प्रकार से नौकरी या चयन की गारंटी नहीं देते हैं। चयन/नियुक्ति का अंतिम निर्णय संबंधित नियोक्ता (employer) का होता है।'
              )}
            </p>
          </div>
        </section>
      </main>

      <HomeFooter />

      {/* JOB DETAILS MODAL */}
      {detailJob && (
        <div className="fixed inset-0 z-50 bg-[#0B2C52]/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200">
              <div>
                <h3 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(detailJob.titleEn, detailJob.titleHi)}
                </h3>
                <p className={`text-xs font-bold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(detailJob.companyEn, detailJob.companyHi)} &bull;{' '}
                  {bi(detailJob.location, detailJob.locationHi)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailJob(null)}
                aria-label={bi('Close', 'बंद करें')}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
              <div>
                <span className="font-bold text-[#0B2C52]">{bi('Type:', 'प्रकार:')} </span>
                <span>{bi(detailJob.jobType, detailJob.jobTypeHi)}</span>
              </div>
              <div>
                <span className="font-bold text-[#0B2C52]">{bi('Qualification:', 'योग्यता:')} </span>
                <span>{bi(detailJob.qualification, detailJob.qualificationHi)}</span>
              </div>
              <div>
                <span className="font-bold text-[#0B2C52]">{bi('Experience:', 'अनुभव:')} </span>
                <span>{bi(detailJob.experience, detailJob.experienceHi)}</span>
              </div>
              <div className="font-extrabold text-[#15803D]">
                {bi(detailJob.salaryEn, detailJob.salaryHi)}
              </div>
            </div>

            <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
              {bi(detailJob.descEn, detailJob.descHi)}
            </p>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDetailJob(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700"
              >
                {bi('Close', 'बंद करें')}
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = detailJob;
                  setDetailJob(null);
                  openApplyForm(
                    `${bi('Apply for', 'आवेदन करें:')} ${bi(chosen.titleEn, chosen.titleHi)}`,
                    `Job Application: ${chosen.titleEn}`
                  );
                }}
                className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold"
              >
                {bi('Apply Now', 'अभी आवेदन करें')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* APPLY / REGISTER MODAL (SAVES TO REAL MONGODB BACKEND VIA /api/quick-registration) */}
      {applyModal && (
        <div className="fixed inset-0 z-50 bg-[#0B2C52]/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <h3 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {applyModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setApplyModal(null)}
                aria-label={bi('Close', 'बंद करें')}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {regId ? (
              <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4 text-center space-y-2">
                <CheckCircle2 className="w-9 h-9 text-[#16A34A] mx-auto" />
                <p className={`text-xs font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Application & Registration Submitted!', 'आवेदन सफलतापूर्वक सबमिट हो गया!')}
                </p>
                <p className="text-sm font-black text-[#F26522] bg-white border border-emerald-200 rounded py-1 px-3 inline-block">
                  {regId}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setApplyModal(null)}
                    className="px-4 py-1.5 rounded-lg bg-[#0B2C52] text-white text-xs font-bold mt-1"
                  >
                    {bi('Done', 'ठीक है')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-3">
                <div className="relative">
                  <User className="w-4 h-4 text-[#0B2C52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={bi('Your Full Name', 'आपका पूरा नाम')}
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#F26522] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-[#0B2C52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    pattern="[0-9+\s-]{8,15}"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={bi('Mobile Number', 'मोबाइल नंबर')}
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#F26522] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>

                {regError && <p className="text-xs font-bold text-rose-600">{regError}</p>}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setApplyModal(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700"
                  >
                    {bi('Cancel', 'रद्द करें')}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold disabled:opacity-60"
                  >
                    {submitting
                      ? bi('Submitting...', 'सबमिट हो रहा है...')
                      : bi('Submit Application', 'आवेदन सबमिट करें')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CAREER RESOURCE GUIDE MODAL */}
      {resourceModal && (
        <div className="fixed inset-0 z-50 bg-[#0B2C52]/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div className="flex items-center gap-2">
                <resourceModal.icon className={`w-6 h-6 ${resourceModal.color}`} />
                <h3 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(resourceModal.titleEn, resourceModal.titleHi)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setResourceModal(null)}
                aria-label={bi('Close', 'बंद करें')}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className={`space-y-2 text-xs sm:text-sm text-slate-700 ${isHi ? 'font-devanagari' : ''}`}>
              {(isHi ? resourceModal.tipsHi : resourceModal.tipsEn).map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setResourceModal(null)}
                className="px-4 py-2 rounded-lg bg-[#0B2C52] text-white text-xs font-bold"
              >
                {bi('Got it', 'समझ गया')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
