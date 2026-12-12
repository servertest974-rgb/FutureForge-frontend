'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Feather,
  Flame,
  GraduationCap,
  Home as HomeIcon,
  Landmark,
  Lightbulb,
  Mail,
  PenLine,
  Search,
  Send,
  Settings,
  Star,
  Tag,
  User,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const CATEGORIES = [
  {
    id: 'education',
    en: 'Education',
    hi: 'शिक्षा',
    icon: GraduationCap,
    color: '#6D28D9',
    bg: '#F5F3FF',
    badgeBg: 'bg-[#6D28D9]',
  },
  {
    id: 'employment',
    en: 'Employment',
    hi: 'रोजगार',
    icon: Briefcase,
    color: '#D97706',
    bg: '#FFFBEB',
    badgeBg: 'bg-[#EA580C]',
  },
  {
    id: 'skills',
    en: 'Skills',
    hi: 'कौशल',
    icon: Settings,
    color: '#16A34A',
    bg: '#F0FDF4',
    badgeBg: 'bg-[#16A34A]',
  },
  {
    id: 'women',
    en: 'Women Empowerment',
    hi: 'महिला सशक्तिकरण',
    icon: Users,
    color: '#DB2777',
    bg: '#FDF2F8',
    badgeBg: 'bg-[#DB2777]',
  },
  {
    id: 'schemes',
    en: 'Government Schemes',
    hi: 'सरकारी योजनाएं',
    icon: Landmark,
    color: '#2563EB',
    bg: '#EFF6FF',
    badgeBg: 'bg-[#1D4ED8]',
  },
  {
    id: 'rural',
    en: 'Rural Development',
    hi: 'ग्रामीण विकास',
    icon: HomeIcon,
    color: '#15803D',
    bg: '#F0FDF4',
    badgeBg: 'bg-[#15803D]',
  },
  {
    id: 'entrepreneurship',
    en: 'Entrepreneurship',
    hi: 'उद्यमिता',
    icon: Lightbulb,
    color: '#EA580C',
    bg: '#FFF7ED',
    badgeBg: 'bg-[#D97706]',
  },
  {
    id: 'founder',
    en: "Founder's Desk",
    hi: 'संस्थापक की कलम',
    icon: Feather,
    color: '#7C3AED',
    bg: '#F5F3FF',
    badgeBg: 'bg-[#0B2C52]',
  },
];

const BLOG_ASSETS = {
  featured: '/assets/student-girl.jpg',
  employment: '/assets/blog-employment.jpg',
  skills: '/assets/init-skills.jpg',
  women: '/assets/blog-3.jpg',
  schemes: '/assets/village-scene.jpg',
  rural: '/assets/blog-rural-road.jpg',
  entrepreneurship: '/assets/blog-entrepreneur.jpg',
  founder: '/assets/founder-hariom.png',
  popular1: '/assets/blog-2.jpg',
  popular2: '/assets/promo-women.jpg',
  popular3: '/assets/blog-sprout.jpg',
};

const FEATURED_ARTICLE = {
  id: 'featured-rural-digital-education',
  categoryId: 'education',
  image: BLOG_ASSETS.featured,
  dateEn: '12 Jan 2025',
  dateHi: '12 जन 2025',
  authorEn: 'F.F. Editorial',
  authorHi: 'एफ.एफ. संपादकीय',
  readEn: '8 min read',
  readHi: '8 मिनट पढ़ें',
  topicKey: 'rural-education',
  titleEn: 'Digital Transformation in Rural Education: Opportunities, Impact and the Way Forward',
  titleHi: 'ग्रामीण शिक्षा में डिजिटल बदलाव: अवसर, प्रभाव और आगे की राह',
  excerptEn:
    'Learn how digital learning tools, smart classrooms, and community efforts are rapidly expanding education quality, access, and career readiness in rural schools.',
  excerptHi:
    'कैसे डिजिटल साधन और सामुदायिक प्रयास ग्रामीण क्षेत्रों में शिक्षा की गुणवत्ता, पहुँच और सीखने के अवसरों को तेज़ी से बढ़ा रहे हैं—जानें प्रमुख पहल, चुनौतियाँ और समाधान।',
  contentEn: [
    'Across rural blocks and semi-urban towns, access to bilingual digital classrooms, guided mentorship, and foundational computer literacy is bridging decades-old educational divides.',
    'Through Future Forge Gyan Kendras, students prepare not only for board examinations and scholarships, but also gain practical digital skills required in modern workplaces.',
    'The next phase combines solar-powered learning hubs, parent awareness workshops, and district-level career counselling so no talented student is left behind due to geography.',
  ],
  contentHi: [
    'ग्रामीण ब्लॉकों और अर्ध-शहरी कस्बों में द्विभाषी डिजिटल कक्षाएँ, मार्गदर्शन और कंप्यूटर साक्षरता दशकों पुरानी शैक्षणिक खाई को तेज़ी से पाट रही हैं।',
    'फ्यूचर फोर्ज के ज्ञान केंद्रों के माध्यम से विद्यार्थी न केवल बोर्ड परीक्षाओं और छात्रवृत्तियों की तैयारी कर रहे हैं, बल्कि आधुनिक कार्यस्थलों के लिए व्यावहारिक डिजिटल कौशल भी सीख रहे हैं।',
    'आगे की राह में सौर ऊर्जा संचालित अध्ययन केंद्र, अभिभावक जागरूकता कार्यशालाएँ और जिला-स्तरीय करियर काउंसलिंग शामिल हैं ताकि कोई भी प्रतिभावान छात्र संसाधनों के अभाव में पीछे न रहे।',
  ],
};

const BLOG_POSTS = [
  {
    id: 'post-employment-portal',
    categoryId: 'employment',
    image: BLOG_ASSETS.employment,
    dateEn: '10 Jan 2025',
    dateHi: '10 जन 2025',
    authorEn: 'Career Desk',
    authorHi: 'करियर डेस्क',
    readEn: '6 min read',
    readHi: '6 मिनट पढ़ें',
    topicKey: 'youth-employment',
    titleEn: 'New Employment Opportunities for Rural Youth: How Employment Portal Helps',
    titleHi: 'ग्रामीण युवाओं के लिए रोजगार के नए अवसर: रोजगार पोर्टल कैसे मदद करता है?',
    excerptEn:
      "Learn how Future Forge's Employment Portal connects youth with verified jobs, apprenticeships, and personalized career guidance.",
    excerptHi:
      'जानें कैसे फ्यूचर फोर्ज का रोजगार पोर्टल युवाओं को उपयुक्त नौकरियों, प्रशिक्षण और करियर मार्गदर्शन से जोड़ रहा है।',
    contentEn: [
      'First-time job seekers in districts and tehsils often face misinformation and unverified middlemen while searching for formal jobs.',
      'The Future Forge Employment Portal solves this by connecting verified regional employers with skilled youth across IT support, logistics, healthcare assistance, and manufacturing.',
      'Candidates also receive resume building support, interview readiness coaching, and direct matching with nearby skill training centres.',
    ],
    contentHi: [
      'जिलों और तहसीलों में पहली बार नौकरी खोजने वाले युवाओं को अक्सर सटीक जानकारी के अभाव और बिचौलियों की समस्याओं का सामना करना पड़ता है।',
      'फ्यूचर फोर्ज रोजगार पोर्टल प्रमाणित क्षेत्रीय नियोक्ताओं को प्रशिक्षित युवाओं से सीधे जोड़कर आईटी सहायता, लॉजिस्टिक्स, स्वास्थ्य सेवा और विनिर्माण में अवसर उपलब्ध कराता है।',
      'अभ्यर्थियों को बायोडाटा निर्माण, साक्षात्कार तैयारी और निकटतम कौशल केंद्रों से जुड़ने में भी सक्रिय सहयोग मिलता है।',
    ],
  },
  {
    id: 'post-skill-development',
    categoryId: 'skills',
    image: BLOG_ASSETS.skills,
    dateEn: '08 Jan 2025',
    dateHi: '08 जन 2025',
    authorEn: 'Skill Mission Desk',
    authorHi: 'कौशल मिशन टीम',
    readEn: '7 min read',
    readHi: '7 मिनट पढ़ें',
    topicKey: 'skill-development',
    titleEn: 'Skill Development: The Strong Foundation of Self-Reliant India',
    titleHi: 'कौशल विकास: आत्मनिर्भर भारत की मजबूत नींव',
    excerptEn:
      'How industry-aligned practical training empowers young men and women toward dignified jobs, entrepreneurship, and financial freedom.',
    excerptHi:
      'उद्योग की जरूरतों के अनुरूप कौशल प्रशिक्षण कैसे युवाओं को बेहतर रोजगार, उद्यमिता और आर्थिक स्वतंत्रता की ओर ले जा रहा है।',
    contentEn: [
      'Degrees alone cannot guarantee employability unless paired with hands-on technical proficiency and workplace readiness.',
      'Our industry-linked batches cover solar technician maintenance, computer accounting, electrical servicing, and apparel fabrication with 70% practical workshop hours.',
      'Certified trainees quickly transition into salaried roles or launch profitable local service micro-enterprises.',
    ],
    contentHi: [
      'आधुनिक समय में केवल डिग्री पर्याप्त नहीं है, जब तक उसके साथ व्यावहारिक तकनीकी दक्षता और कार्यस्थल अनुभव न जुड़ा हो।',
      'हमारे उद्योग-आधारित प्रशिक्षण कार्यक्रमों में सोलर तकनीशियन, कंप्यूटर अकाउंटिंग, इलेक्ट्रिकल सेवा और परिधान निर्माण में 70% व्यावहारिक अभ्यास कराया जाता है।',
      'प्रमाणित प्रशिक्षु शीघ्र ही सम्मानजनक रोजगार प्राप्त करते हैं या अपने स्थानीय सेवा उद्यम शुरू करते हैं।',
    ],
  },
  {
    id: 'post-women-empowerment',
    categoryId: 'women',
    image: BLOG_ASSETS.women,
    dateEn: '06 Jan 2025',
    dateHi: '06 जन 2025',
    authorEn: 'Community Desk',
    authorHi: 'समुदाय डेस्क',
    readEn: '5 min read',
    readHi: '5 मिनट पढ़ें',
    topicKey: 'women-empowerment',
    titleEn: 'Inspiring Stories of Women Empowerment: Lives Changing from Villages',
    titleHi: 'महिला सशक्तिकरण की प्रेरक कहानियाँ: गाँव से बदलती हुई ज़िंदगी',
    excerptEn:
      'Inspiring field stories showcasing how Self-Help Groups, vocational skills, and community solidarity transform households.',
    excerptHi:
      'स्वयं सहायता समूह, कौशल प्रशिक्षण और सामुदायिक सहयोग से कैसे महिलाएँ अपने परिवार और समाज में बदलाव ला रही हैं—कुछ प्रेरक उदाहरण।',
    contentEn: [
      'When rural women receive financial literacy, tailoring or craft enterprise kits, and reliable market linkages, entire village economies strengthen.',
      'Women-led Self-Help Groups across partner gram panchayats now produce eco-friendly packaging, stitched school uniforms, and artisanal food products.',
      'With regular household income, children stay in school longer and women assume active leadership roles in community decision-making.',
    ],
    contentHi: [
      'जब ग्रामीण महिलाओं को वित्तीय साक्षरता, सिलाई या हस्तशिल्प प्रशिक्षण और बाज़ार से जुड़ाव मिलता है, तो पूरे गाँव की अर्थव्यवस्था सशक्त होती है।',
      'सहयोगी ग्राम पंचायतों के महिला स्वयं सहायता समूह अब पर्यावरण-अनुकूल पैकेजिंग, स्कूल यूनिफॉर्म और घरेलू खाद्य उत्पादों का सफल निर्माण कर रहे हैं।',
      'नियमित आय से बच्चों की शिक्षा निरंतर जारी रहती है और महिलाएँ सामुदायिक निर्णयों में अग्रणी भूमिका निभा रही हैं।',
    ],
  },
  {
    id: 'post-govt-schemes',
    categoryId: 'schemes',
    image: BLOG_ASSETS.schemes,
    dateEn: '03 Jan 2025',
    dateHi: '03 जन 2025',
    authorEn: 'Welfare Guide Team',
    authorHi: 'योजना सहायता डेस्क',
    readEn: '8 min read',
    readHi: '8 मिनट पढ़ें',
    topicKey: 'govt-schemes',
    titleEn: 'PMAY, PMEGP & Other Schemes: An Easy Guide for Everyday Citizens',
    titleHi: 'PMAY, PMEGP और अन्य योजनाएँ: आम लोगों के लिए आसान गाइड',
    excerptEn:
      'Eligibility rules, direct benefits, online application flow, and document checklists for flagship welfare schemes—in simple words.',
    excerptHi:
      'प्रमुख सरकारी योजनाओं की पात्रता, लाभ, आवेदन प्रक्रिया और जरूरी दस्तावेज़—सब कुछ एक ही जगह, सरल भाषा में।',
    contentEn: [
      'Millions of eligible citizens miss critical housing, credit-linked entrepreneurship, and scholarship benefits simply due to complex paperwork.',
      'Our scheme helpdesks demystify Pradhan Mantri Awas Yojana (PMAY), PMEGP micro-enterprise subsidies, and state student scholarship portals.',
      'Always keep Aadhaar, bank passbook linkage, income/domicile certificates, and passport photos ready before submitting through authorized CSCs.',
    ],
    contentHi: [
      'लाखों पात्र परिवार और युवा केवल जटिल कागज़ी प्रक्रिया की जानकारी न होने के कारण आवास, स्वरोजगार ऋण और छात्रवृत्ति योजनाओं के लाभ से वंचित रह जाते हैं।',
      'हमारी योजना सहायता मार्गदर्शिका प्रधानमंत्री आवास योजना (PMAY), PMEGP उद्यम सब्सिडी और राज्य छात्रवृत्ति पोर्टल की प्रक्रिया को सरल भाषा में समझाती है।',
      'आवेदन से पहले आधार कार्ड, बैंक पासबुक, आय व निवास प्रमाणपत्र और पासपोर्ट फ़ोटो तैयार रखना आवेदन को तेज़ और त्रुटिरहित बनाता है।',
    ],
  },
  {
    id: 'post-rural-development',
    categoryId: 'rural',
    image: BLOG_ASSETS.rural,
    dateEn: '30 Dec 2024',
    dateHi: '30 दिसं 2024',
    authorEn: 'Field Impact Desk',
    authorHi: 'ग्रामीण विकास टीम',
    readEn: '8 min read',
    readHi: '8 मिनट पढ़ें',
    topicKey: 'social-impact',
    titleEn: 'Sustainable Rural Development: Changing Rural Life with Basic Facilities',
    titleHi: 'सतत ग्रामीण विकास: बुनियादी सुविधाओं से बदलती ग्रामीण ज़िंदगी',
    excerptEn:
      'How all-weather connectivity, solar street lighting, clean energy, and local enterprise build inclusive, thriving villages.',
    excerptHi:
      'सड़क, बिजली, डिजिटल कनेक्टिविटी और स्थानीय रोजगार जैसे प्रयास कैसे गाँवों को अधिक समावेशी, समृद्ध और आत्मनिर्भर बना रहे हैं।',
    contentEn: [
      'Vibrant rural communities require strong physical and digital infrastructure alongside reliable livelihood avenues close to home.',
      'Solar-powered community centers, paved approach roads, rainwater harvesting pits, and digital citizen kiosks lower distress migration sharply.',
      'Village Representatives trained under Future Forge coordinate local priorities cleanly with block administration and CSR partners.',
    ],
    contentHi: [
      'सशक्त ग्रामीण समुदायों के लिए मजबूत बुनियादी ढाँचे के साथ-साथ गाँव के भीतर ही आजीविका के विश्वसनीय साधन आवश्यक हैं।',
      'सौर ऊर्जा केंद्र, पक्की संपर्क सड़कें, जल संचयन और डिजिटल सेवा केंद्र ग्रामीण पलायन को कम करने में महत्वपूर्ण भूमिका निभा रहे हैं।',
      'फ्यूचर फोर्ज के प्रशिक्षित ग्राम प्रतिनिधि स्थानीय आवश्यकताओं को ब्लॉक प्रशासन और साझेदार संस्थाओं के साथ मिलकर पूरा कर रहे हैं।',
    ],
  },
  {
    id: 'post-entrepreneurship',
    categoryId: 'entrepreneurship',
    image: BLOG_ASSETS.entrepreneurship,
    dateEn: '27 Dec 2024',
    dateHi: '27 दिसं 2024',
    authorEn: 'Enterprise Cell',
    authorHi: 'उद्यमिता प्रकोष्ठ',
    readEn: '6 min read',
    readHi: '6 मिनट पढ़ें',
    topicKey: 'social-impact',
    titleEn: 'Small Enterprises, Big Dreams: Rising Possibilities of Rural Entrepreneurship',
    titleHi: 'छोटे उद्यम, बड़े सपने: ग्रामीण उद्यमिता की बढ़ती संभावनाएँ',
    excerptEn:
      'How local craft resources, business mentoring, and seed support help first-generation entrepreneurs scale locally and create jobs.',
    excerptHi:
      'कैसे स्थानीय संसाधनों, प्रशिक्षण और वित्तीय सहयोग से ग्रामीण क्षेत्रों में स्वरोजगार और छोटे व्यवसाय नई ऊँचाइयाँ छू रहे हैं।',
    contentEn: [
      'From agro-processing units to community retail hubs and handmade craft cooperatives, small rural businesses create multiplier jobs.',
      'Future Forge Enterprise Clinics train budding founders in pricing, GST compliance, digital payments, and packaging quality.',
      'Even modest seed loans backed by structured mentorship turn household crafts into thriving regional brands.',
    ],
    contentHi: [
      'कृषि प्रसंस्करण इकाइयों से लेकर ग्रामीण खुदरा केंद्रों और हस्तशिल्प सहकारी समितियों तक, छोटे व्यवसाय स्थानीय रोजगार के प्रमुख स्रोत बन रहे हैं।',
      'फ्यूचर फोर्ज उद्यमिता क्लिनिक नए उद्यमियों को मूल्य निर्धारण, जीएसटी, डिजिटल भुगतान और पैकेजिंग गुणवत्ता का व्यावहारिक प्रशिक्षण देते हैं।',
      'सुनिश्चित मार्गदर्शन के साथ छोटा प्रारंभिक ऋण भी पारंपरिक हस्तशिल्प को मजबूत क्षेत्रीय ब्रांड में बदल सकता है।',
    ],
  },
  {
    id: 'post-founders-desk',
    categoryId: 'founder',
    image: BLOG_ASSETS.founder,
    dateEn: '18 Dec 2024',
    dateHi: '18 दिसं 2024',
    authorEn: 'Shri Hariom Varma',
    authorHi: 'श्री हरिओम वर्मा',
    readEn: '5 min read',
    readHi: '5 मिनट पढ़ें',
    topicKey: 'social-impact',
    titleEn: "From the Founder's Desk: Building Self-Reliant Communities Together",
    titleHi: 'संस्थापक की कलम से: साथ मिलकर आत्मनिर्भर समाज का निर्माण',
    excerptEn:
      'Reflections by Founder Hariom Varma on youth leadership, equal opportunity, and grassroots nation-building.',
    excerptHi:
      'संस्थापक श्री हरिओम वर्मा के विचार—युवा नेतृत्व, समान अवसर और ज़मीनी स्तर पर राष्ट्र निर्माण की यात्रा पर।',
    contentEn: [
      'Every young mind holds extraordinary potential when given timely education, relevant skill mentorship, and fair opportunity.',
      'Future Forge began with a straightforward conviction: lasting social progress must reach every village, household, and first-generation learner.',
      'I invite educators, employers, volunteers, and public-spirited citizens to collaborate with us in building a confident and self-reliant India.',
    ],
    contentHi: [
      'यदि समय पर सही शिक्षा, व्यावहारिक कौशल मार्गदर्शन और निष्पक्ष अवसर मिलें, तो हर युवा के भीतर असाधारण संभावनाएँ छिपी होती हैं।',
      'फ्यूचर फोर्ज की शुरुआत इस स्पष्ट संकल्प के साथ हुई कि वास्तविक विकास हर गाँव, हर परिवार और पहली पीढ़ी के हर विद्यार्थी तक पहुँचना चाहिए।',
      'मैं शिक्षकों, नियोक्ताओं, स्वयंसेवकों और सभी संवेदनशील नागरिकों को आत्मनिर्भर समाज के निर्माण की इस साझा पहल में जुड़ने के लिए आमंत्रित करता हूँ।',
    ],
  },
];

const POPULAR_POSTS = [
  {
    id: 'pop-skill-jobs',
    targetPostId: 'post-skill-development',
    image: BLOG_ASSETS.popular1,
    dateEn: '05 Jan 2025',
    dateHi: '05 जन 2025',
    readEn: '6 min read',
    readHi: '6 मिनट पढ़ें',
    titleEn: 'From Skill Training to Jobs: Opportunities for Youth',
    titleHi: 'कौशल विकास से रोजगार तक: युवाओं के लिए अवसर',
  },
  {
    id: 'pop-shg-women',
    targetPostId: 'post-women-empowerment',
    image: BLOG_ASSETS.popular2,
    dateEn: '28 Dec 2024',
    dateHi: '28 दिसं 2024',
    readEn: '5 min read',
    readHi: '5 मिनट पढ़ें',
    titleEn: 'Women Self-Help Groups: Strong Path to Self-Reliance',
    titleHi: 'महिला स्वयं सहायता समूह: आत्मनिर्भरता की मजबूत राह',
  },
  {
    id: 'pop-govt-rural',
    targetPostId: 'post-govt-schemes',
    image: BLOG_ASSETS.popular3,
    dateEn: '20 Dec 2024',
    dateHi: '20 दिसं 2024',
    readEn: '7 min read',
    readHi: '7 मिनट पढ़ें',
    titleEn: 'Government Schemes Transforming Rural India',
    titleHi: 'सरकारी योजनाएँ जो बदल रही हैं ग्रामीण भारत की तस्वीर',
  },
];

const TOPIC_TAGS = [
  { id: 'rural-education', en: '#Rural Education', hi: '#ग्रामीण शिक्षा' },
  { id: 'youth-employment', en: '#Youth Employment', hi: '#युवा रोजगार' },
  { id: 'skill-development', en: '#Skill Development', hi: '#कौशल विकास' },
  { id: 'women-empowerment', en: '#Women Empowerment', hi: '#महिला सशक्तिकरण' },
  { id: 'govt-schemes', en: '#Govt Schemes', hi: '#सरकारी योजनाएँ' },
  { id: 'social-impact', en: '#Social Impact', hi: '#सामाजिक प्रभाव' },
];

export default function BlogPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  // Guest article modal state
  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestTopic, setGuestTopic] = useState('');
  const [guestPitch, setGuestPitch] = useState('');
  const [guestSent, setGuestSent] = useState(false);

  // Sidebar newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState('idle');
  const [newsMsg, setNewsMsg] = useState('');

  const getCategoryMeta = (catId) => CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim().toLowerCase());
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedTopic('');
    setSearchInput('');
    setActiveQuery('');
  };

  const filteredPosts = useMemo(() => {
    const q = activeQuery || searchInput.trim().toLowerCase();
    const list = BLOG_POSTS.filter((post) => {
      if (selectedCategory !== 'all' && post.categoryId !== selectedCategory) return false;
      if (selectedTopic && post.topicKey !== selectedTopic) return false;
      if (q) {
        const hay = `${post.titleEn} ${post.titleHi} ${post.excerptEn} ${post.excerptHi}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // Default unfiltered view displays the exact 6 core blog cards shown in the 3x2 grid
    if (selectedCategory === 'all' && !selectedTopic && !q) {
      return list.slice(0, 6);
    }
    return list;
  }, [selectedCategory, selectedTopic, activeQuery, searchInput]);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsStatus('loading');
    setNewsMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed');
      setNewsStatus('success');
      setNewsMsg(bi('Thank you for subscribing!', 'सदस्यता लेने के लिए धन्यवाद!'));
      setNewsEmail('');
    } catch {
      setNewsStatus('error');
      setNewsMsg(bi('Please enter a valid email address.', 'कृपया मान्य ईमेल पता दर्ज करें।'));
    }
  };

  const handleGuestSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim() || !guestTopic.trim()) return;
    setGuestSent(true);
    setTimeout(() => {
      setGuestName('');
      setGuestEmail('');
      setGuestTopic('');
      setGuestPitch('');
    }, 300);
  };

  const openPostById = (postId) => {
    if (postId === FEATURED_ARTICLE.id) {
      setActiveArticle(FEATURED_ARTICLE);
      return;
    }
    const found = BLOG_POSTS.find((p) => p.id === postId);
    if (found) setActiveArticle(found);
  };

  const featuredCat = getCategoryMeta(FEATURED_ARTICLE.categoryId);
  const FeaturedCatIcon = featuredCat.icon;

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <HomeNavbar />

      <main>
        {/* 1. BLOG HERO BANNER */}
        <section className="relative mx-auto max-w-[1360px] overflow-hidden bg-[#0A2B52] text-white">
          <div
            className="absolute inset-0 lg:left-[35%]"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
            }}
          >
            <img
              src="/assets/hero-youth.png"
              alt={bi('Future Forge Community Youth', 'फ्यूचर फोर्ज समुदाय के युवा')}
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

          {/* Bottom-Right Diagonal Saffron & Green Corner Accent Strips */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -bottom-10 -right-10 h-28 w-44 -rotate-[22deg] bg-[#49A045]/90"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -bottom-4 -right-6 h-16 w-48 -rotate-[22deg] bg-[#F26522]"
          />

          <div className="relative z-10 px-5 py-7 sm:px-8 lg:px-10 min-h-[250px] flex items-center">
            <div className="max-w-[540px]">
              {/* Orange Brush Ribbon Badge */}
              <div className="inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-1.5 shadow-md -rotate-[1deg] mb-3">
                <span className={`text-sm font-black text-white tracking-wide ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Future Forge Blog', 'फ्यूचर फोर्ज ब्लॉग')}
                </span>
              </div>

              <h1
                className={`text-2xl sm:text-3xl lg:text-[36px] font-black leading-[1.2] text-[#FACC15] drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Inspiring Stories of Development, Opportunity & Change',
                  'विकास, अवसर और बदलाव की प्रेरक कहानियाँ'
                )}
              </h1>

              <p
                className={`mt-2.5 text-xs sm:text-sm font-extrabold tracking-wide text-sky-200 ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Insights • Stories • Ground Updates • Opportunities',
                  'दृष्टिकोण • कहानियाँ • ज़मीनी अपडेट • अवसर'
                )}
              </p>

              <p
                className={`mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-100 max-w-[490px] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Trusted information, analysis, and real stories of communities connected with education, employment, skills, women empowerment, government schemes and rural development.',
                  'शिक्षा, रोजगार, कौशल, महिला सशक्तिकरण, सरकारी योजनाओं और ग्रामीण विकास से जुड़ी विश्वसनीय जानकारी, विश्लेषण और समुदाय की वास्तविक कहानियाँ।'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* 2. BLOG CATEGORIES FILTER BAR (8 Category Cards) */}
        <section className="mx-auto max-w-[1360px] px-4 pt-5 pb-3 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F26522]" />
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Blog Categories', 'ब्लॉग श्रेणियाँ')}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {(selectedCategory !== 'all' || selectedTopic || activeQuery) && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className={`text-xs font-extrabold text-[#F26522] hover:underline ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Show All Articles', 'सभी लेख दिखाएँ')}
                  </button>
                )}
                <span className={`text-xs italic font-semibold text-[#1D4ED8] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Explore insights by your area of interest', 'अपनी रुचि के अनुसार पढ़ें')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory((prev) => (prev === cat.id ? 'all' : cat.id))}
                    className={`ff-tint-card flex flex-col items-center justify-center rounded-xl border px-2 py-3 text-center transition hover:-translate-y-0.5 hover:shadow-md ${
                      isSelected ? 'border-[#F26522] ring-2 ring-[#F26522]/30 shadow' : 'border-slate-200'
                    }`}
                    style={{ '--ff-card-tint': cat.bg }}
                  >
                    <Icon className="w-7 h-7 mb-1.5" strokeWidth={2.2} style={{ color: cat.color }} />
                    <span
                      className={`text-[11.5px] font-extrabold leading-tight text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(cat.en, cat.hi)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. MAIN 12-COLUMN SPLIT (LEFT 8: Featured + 6 Recent Posts | RIGHT 4: Search, Popular, Write CTA, Newsletter) */}
        <section className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT 8 COLUMNS */}
            <div className="lg:col-span-8 space-y-5">
              {/* Featured Article Card */}
              <article className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 relative min-h-[220px] bg-slate-200">
                  <img
                    src={FEATURED_ARTICLE.image}
                    alt={bi(FEATURED_ARTICLE.titleEn, FEATURED_ARTICLE.titleHi)}
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F26522] px-3 py-1 text-[11px] font-extrabold text-white shadow ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-200 text-amber-200" />
                    {bi('Featured Article', 'प्रमुख लेख')}
                  </span>
                </div>

                <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-white via-white to-amber-50/40">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E40AF] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <FeaturedCatIcon className="w-4 h-4 text-[#6D28D9]" />
                        {bi(featuredCat.en, featuredCat.hi)}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 text-sky-400/70">
                        <BookOpen className="w-5 h-5" />
                      </span>
                    </div>

                    <h2
                      className={`text-lg sm:text-[21px] font-black leading-snug text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(FEATURED_ARTICLE.titleEn, FEATURED_ARTICLE.titleHi)}
                    </h2>

                    <p
                      className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(FEATURED_ARTICLE.excerptEn, FEATURED_ARTICLE.excerptHi)}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-4 text-[11.5px] font-semibold text-slate-500 mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#0B2C52]" />
                        {bi(FEATURED_ARTICLE.dateEn, FEATURED_ARTICLE.dateHi)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#0B2C52]" />
                        {bi(FEATURED_ARTICLE.authorEn, FEATURED_ARTICLE.authorHi)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0B2C52]" />
                        {bi(FEATURED_ARTICLE.readEn, FEATURED_ARTICLE.readHi)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(FEATURED_ARTICLE)}
                      className={`inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs sm:text-[13px] font-extrabold text-white shadow-sm transition ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi('Read Full Article', 'पूरा लेख पढ़ें')} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Recent Blog Posts Header */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#F26522]" />
                  <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Recent Blog Posts', 'नवीनतम लेख')}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className={`inline-flex items-center gap-1 text-xs font-extrabold text-[#F26522] hover:underline ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('View All Posts', 'सभी लेख देखें')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 3x2 Recent Posts Grid */}
              {filteredPosts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <p className={`text-sm font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('No blog articles match the selected filter.', 'चयनित फ़िल्टर के अनुसार कोई लेख नहीं मिला।')}
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className={`mt-3 rounded-lg bg-[#0B2C52] px-4 py-2 text-xs font-bold text-white hover:bg-[#14447A] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Reset Filters', 'फ़िल्टर रीसेट करें')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredPosts.map((post) => {
                    const cat = getCategoryMeta(post.categoryId);
                    const CatIcon = cat.icon;
                    return (
                      <article
                        key={post.id}
                        onClick={() => setActiveArticle(post)}
                        className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#F26522] hover:shadow-md transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-36 bg-slate-200 overflow-hidden">
                            <img
                              src={post.image}
                              alt={bi(post.titleEn, post.titleHi)}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span
                              className={`absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#0B2C52] shadow-sm ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              <CatIcon className="w-3 h-3 shrink-0" style={{ color: cat.color }} />
                              {bi(cat.en, cat.hi)}
                            </span>
                          </div>

                          <div className="p-3.5">
                            <h3
                              className={`text-[13.5px] font-black leading-snug text-[#0B2C52] group-hover:text-[#F26522] transition ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(post.titleEn, post.titleHi)}
                            </h3>
                            <p
                              className={`mt-1.5 text-[11.5px] leading-relaxed text-slate-600 line-clamp-3 ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(post.excerptEn, post.excerptHi)}
                            </p>
                          </div>
                        </div>

                        <div className="mx-3.5 mb-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#0B2C52]" />
                            {bi(post.dateEn, post.dateHi)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#0B2C52]" />
                            {bi(post.readEn, post.readHi)}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* RIGHT 4 COLUMNS SIDEBAR */}
            <aside className="lg:col-span-4 space-y-4">
              {/* 1. Search Blog Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                  <Search className="w-4 h-4 text-[#F26522]" />
                  <h3 className={`text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Search Blog', 'ब्लॉग खोजें')}
                  </h3>
                </div>
                <form onSubmit={handleSearchSubmit} className="flex items-stretch">
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      if (!e.target.value.trim()) setActiveQuery('');
                    }}
                    placeholder={bi('Search articles, topics, schemes...', 'लेख, विषय या योजना खोजें...')}
                    className={`min-w-0 flex-1 rounded-l-lg border border-r-0 border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label={bi('Search articles', 'लेख खोजें')}
                    className="rounded-r-lg bg-[#F26522] hover:bg-[#D95416] px-3.5 text-white transition"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* 2. Popular Posts Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                  <Flame className="w-4 h-4 text-[#F26522] fill-orange-400" />
                  <h3 className={`text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Popular Posts', 'लोकप्रिय लेख')}
                  </h3>
                </div>
                <div className="space-y-3">
                  {POPULAR_POSTS.map((pop) => (
                    <button
                      type="button"
                      key={pop.id}
                      onClick={() => openPostById(pop.targetPostId)}
                      className="w-full text-left flex items-start gap-3 group"
                    >
                      <img
                        src={pop.image}
                        alt={bi(pop.titleEn, pop.titleHi)}
                        className="w-16 h-12 rounded-md object-cover shrink-0 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <h4
                          className={`text-xs font-extrabold leading-snug text-[#0B2C52] group-hover:text-[#F26522] transition ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(pop.titleEn, pop.titleHi)}
                        </h4>
                        <p className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                          <span className="inline-flex items-center gap-0.5">
                            <Calendar className="w-2.5 h-2.5" />
                            {bi(pop.dateEn, pop.dateHi)}
                          </span>
                          <span>&bull;</span>
                          <span className="inline-flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5" />
                            {bi(pop.readEn, pop.readHi)}
                          </span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Write for Future Forge Card */}
              <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-[#FFF9ED] to-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-[#0B2C52] font-black text-sm">
                      <Users className="w-4 h-4 text-[#F26522]" />
                      <h3 className={isHi ? 'font-devanagari' : ''}>
                        {bi('Write for Future Forge', 'हमारे साथ लिखें')}
                      </h3>
                    </div>
                    <p
                      className={`mt-2 text-[11.5px] leading-relaxed text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(
                        'Share your thoughts and field experiences on education, skills, employment, rural development or social change on our blog.',
                        'शिक्षा, कौशल, रोजगार, ग्रामीण विकास या सामाजिक बदलाव से जुड़े अपने विचार और अनुभव हमारे ब्लॉग पर साझा करें।'
                      )}
                    </p>
                  </div>

                  {/* Mini notepad + pen SVG matching screenshot */}
                  <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                    <rect x="10" y="10" width="38" height="46" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                    <line x1="16" y1="22" x2="40" y2="22" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="16" y1="30" x2="40" y2="30" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="16" y1="38" x2="34" y2="38" stroke="#94A3B8" strokeWidth="2" />
                    <g transform="translate(46 14) rotate(26)">
                      <rect x="0" y="0" width="6" height="32" rx="2" fill="#1E3A8A" />
                      <polygon points="0,32 6,32 3,40" fill="#F26522" />
                    </g>
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setGuestSent(false);
                    setWriteModalOpen(true);
                  }}
                  className={`mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5" />
                  {bi('Write for Us', 'लेख भेजें')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 4. Subscribe to Our Newsletter Card (Live /api/newsletter) */}
              <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
                <div className="relative bg-gradient-to-r from-[#14532D] to-[#1D7A46] px-4 py-3 text-white">
                  <div className="flex items-center gap-2.5 pr-8">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#15803D] shadow-xs">
                      <Mail className="h-4 w-4" />
                    </span>
                    <h3 className={`text-xs sm:text-[13px] font-extrabold leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Subscribe to Our Newsletter', 'हमारा न्यूज़लेटर सब्सक्राइब करें')}
                    </h3>
                  </div>
                  <Mail
                    className="pointer-events-none absolute right-2 bottom-1 h-10 w-10 text-amber-300/35 -rotate-12"
                    aria-hidden="true"
                  />
                </div>

                <form onSubmit={handleNewsletterSubmit} className="p-4 space-y-2.5">
                  <p className={`text-[11.5px] leading-relaxed text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(
                      'Get new blog updates, government scheme guides, events and inspiring stories directly in your email.',
                      'नए ब्लॉग, सरकारी योजनाओं की अपडेट, इवेंट्स और प्रेरक कहानियाँ सीधे आपके ईमेल में पाएँ।'
                    )}
                  </p>
                  <div className="flex items-center rounded-lg border border-slate-300 px-3 py-2 focus-within:border-[#15803D]">
                    <Mail className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="email"
                      required
                      value={newsEmail}
                      onChange={(e) => setNewsEmail(e.target.value)}
                      placeholder={bi('Enter your email', 'अपना ईमेल दर्ज करें')}
                      className={`w-full text-xs text-slate-800 outline-none ${isHi ? 'font-devanagari' : ''}`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={newsStatus === 'loading'}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition disabled:opacity-60 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {newsStatus === 'loading'
                      ? bi('Subscribing...', 'सब्सक्राइब हो रहा है...')
                      : bi('Subscribe', 'सब्सक्राइब करें')}{' '}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {newsMsg && (
                    <p
                      className={`text-[11px] font-bold text-center ${
                        newsStatus === 'success' ? 'text-emerald-700' : 'text-rose-600'
                      } ${isHi ? 'font-devanagari' : ''}`}
                    >
                      {newsMsg}
                    </p>
                  )}
                </form>
              </div>
            </aside>
          </div>
        </section>

        {/* 4. POPULAR TOPICS TAG STRIP */}
        <section className="mx-auto max-w-[1360px] px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className={`inline-flex items-center gap-1.5 text-xs font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              <Tag className="w-4 h-4 text-[#F26522]" />
              {bi('Popular Topics:', 'लोकप्रिय विषय:')}
            </span>

            {TOPIC_TAGS.map((tag) => {
              const active = selectedTopic === tag.id;
              return (
                <button
                  type="button"
                  key={tag.id}
                  onClick={() => setSelectedTopic((prev) => (prev === tag.id ? '' : tag.id))}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#0B2C52] text-white border-[#0B2C52]'
                      : 'bg-slate-50 text-[#0B2C52] border-slate-200 hover:border-[#F26522]'
                  } ${isHi ? 'font-devanagari' : ''}`}
                >
                  {bi(tag.en, tag.hi)}
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="max-w-2xl w-full rounded-xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="relative h-52 sm:h-60 bg-slate-200">
              <img
                src={activeArticle.image}
                alt={bi(activeArticle.titleEn, activeArticle.titleHi)}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={bi('Close article', 'लेख बंद करें')}
                className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black transition"
              >
                <X className="w-4 h-4" />
              </button>
              <span
                className={`absolute bottom-3 left-3 rounded-full bg-[#F26522] px-3 py-1 text-[11px] font-extrabold text-white shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  getCategoryMeta(activeArticle.categoryId).en,
                  getCategoryMeta(activeArticle.categoryId).hi
                )}
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-2">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                  {bi(activeArticle.dateEn, activeArticle.dateHi)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#F26522]" />
                  {bi(activeArticle.authorEn, activeArticle.authorHi)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#F26522]" />
                  {bi(activeArticle.readEn, activeArticle.readHi)}
                </span>
              </div>

              <h3 className={`text-xl font-black text-[#0B2C52] leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                {bi(activeArticle.titleEn, activeArticle.titleHi)}
              </h3>

              <div className={`mt-4 space-y-3 text-sm leading-relaxed text-slate-700 ${isHi ? 'font-devanagari' : ''}`}>
                {(isHi ? activeArticle.contentHi : activeArticle.contentEn).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className={`rounded-lg bg-[#0B2C52] hover:bg-[#14447A] px-5 py-2 text-xs font-bold text-white transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Close Article', 'लेख बंद करें')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WRITE FOR US MODAL */}
      {writeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-w-lg w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Write for Future Forge Blog', 'फ्यूचर फोर्ज ब्लॉग के लिए लेख भेजें')}
              </h3>
              <button
                type="button"
                onClick={() => setWriteModalOpen(false)}
                className="p-1 text-slate-500 hover:text-slate-800"
                aria-label={bi('Close modal', 'बंद करें')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {guestSent ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <p className={`font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Thank you! Your article pitch has been received by our editorial team.',
                    'धन्यवाद! आपका लेख सुझाव हमारी संपादकीय टीम को प्राप्त हो गया है।'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setWriteModalOpen(false)}
                  className={`rounded-lg bg-[#0B2C52] px-5 py-2 text-xs font-bold text-white ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Done', 'पूर्ण')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleGuestSubmit} className="mt-4 space-y-3">
                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Your Full Name *', 'आपका पूरा नाम *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={bi('Enter your name', 'अपना नाम दर्ज करें')}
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
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder={bi('Enter your email', 'अपना ईमेल दर्ज करें')}
                    className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Article Title / Topic *', 'लेख का विषय *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={guestTopic}
                    onChange={(e) => setGuestTopic(e.target.value)}
                    placeholder={bi('e.g. Digital Literacy in Rural Schools', 'उदा. ग्रामीण स्कूलों में डिजिटल साक्षरता')}
                    className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold text-[#0B2C52] mb-1 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Short Summary', 'संक्षिप्त विवरण')}
                  </label>
                  <textarea
                    rows={3}
                    value={guestPitch}
                    onChange={(e) => setGuestPitch(e.target.value)}
                    placeholder={bi('Share key points of your article...', 'अपने लेख के मुख्य बिंदु लिखें...')}
                    className={`w-full rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setWriteModalOpen(false)}
                    className={`rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Cancel', 'रद्द करें')}
                  </button>
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-1.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs font-extrabold text-white ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    {bi('Submit Proposal', 'प्रस्ताव भेजें')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <HomeFooter />
    </div>
  );
}
