'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  Briefcase,
  Settings,
  Users,
  HeartPulse,
  Scale,
  Landmark,
  Rocket,
  Megaphone,
  BarChart3,
  Star,
  Heart,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const normalizeInitCat = (cat = '') => String(cat || '').trim().toLowerCase();

const TEN_PROGRAMS = [
  {
    id: 'education-career',
    enTitle: 'Education & Guidance',
    hiTitle: 'शिक्षा, मार्गदर्शन एवं कौशल',
    enDesc:
      'Guiding less-educated individuals, helping dropouts continue their studies, and building skills for active students.',
    hiDesc:
      'कम पढ़े-लिखे लोगों का मार्गदर्शन, पढ़ाई छोड़ चुके लोगों की शिक्षा जारी रखना और पढ़ रहे छात्रों का कौशल विकास।',
    enDetails:
      'Instead of operating like a commercial educational institute, Future Forge stands beside every underserved citizen on the ground—guiding those with limited schooling, re-connecting dropouts to complete their education, and building practical skills in active learners for a secure future.',
    hiDetails:
      'हमारी संस्था किसी पारंपरिक शिक्षण संस्थान की तरह नहीं, बल्कि समाज सेवा की भावना से कार्य करती है—समाज के कम पढ़े-लिखे लोगों को आगे बढ़ने का रास्ता दिखाती है, बीच में पढ़ाई छोड़ चुके लोगों की पढ़ाई दोबारा शुरू कराती है और जो छात्र वर्तमान में पढ़ रहे हैं उनका कौशल विकास करती है ताकि उनका भविष्य सशक्त बन सके।',
    pointsEn: [
      'Guidance for Less-Educated Citizens: Clear direction toward practical literacy, documentation support, and dignified employment avenues.',
      'Re-Starting Education for Dropouts: Supporting youth and adults who paused schooling due to circumstances to continue open/formal studies.',
      'Skill Development for Studying Students: Helping school and college learners gain practical trades, digital skills, and job readiness alongside studies.',
    ],
    pointsHi: [
      'कम पढ़े-लिखे लोगों का मार्गदर्शन: समाज के कम शिक्षित साथियों को व्यावहारिक जानकारी, सरकारी योजनाओं व सम्मानजनक आजीविका के लिए आगे का रास्ता दिखाना।',
      'छूटी पढ़ाई को दोबारा जारी रखना: आर्थिक या पारिवारिक कारणों से जिन्होंने पढ़ाई छोड़ दी है, उनकी शिक्षा को ओपन स्कूल व सामुदायिक सहयोग से आगे बढ़वाना।',
      'पढ़ रहे छात्रों का कौशल विकास: स्कूल-कॉलेज में पढ़ रहे युवाओं को वर्तमान शिक्षा के साथ व्यावहारिक एवं रोज़गारोन्मुखी कौशल देना ताकि उनका भविष्य सुरक्षित हो सके।',
    ],
    impactEn: 'Lifelong guidance, dropout re-enrollment & skill empowerment for every household',
    impactHi: 'कम शिक्षित मार्गदर्शन, छूटी पढ़ाई की वापसी एवं छात्रों का कौशल विकास',
    img: '/assets/init-education.jpg',
    icon: GraduationCap,
    iconColor: 'text-[#6D28D9]',
    cornerBorder: 'border-[#6D28D9]',
    cat: 'Student',
  },
  {
    id: 'employment-placement',
    enTitle: 'Employment & Livelihood Support',
    hiTitle: 'रोजगार एवं आजीविका सहयोग',
    enDesc:
      'Livelihood pathways for semi-literate workers, school leavers, trained youth, and regional job seekers.',
    hiDesc:
      'कम शिक्षित युवाओं, स्कूल छोड़ चुके साथियों और प्रशिक्षित अभ्यर्थियों को सम्मानजनक रोजगार से जोड़ना।',
    enDetails:
      'Our Employment Portal and community facilitation cells guide youth from every educational background toward verified employers, local self-employment, and dignified household incomes without middlemen.',
    hiDetails:
      'हमारा रोजगार पोर्टल और सामुदायिक सहायता प्रकोष्ठ हर शैक्षणिक पृष्ठभूमि के युवाओं—चाहे वे कम पढ़े-लिखे हों या प्रशिक्षित—को सत्यापित नियोक्ताओं, स्थानीय उद्योगों और सम्मानजनक आजीविका से सीधे जोड़ता है।',
    pointsEn: [
      'Opportunities Across Backgrounds: Work matching tailored for semi-literate helpers, ITI/diploma youth, and graduates alike.',
      'Career & Interview Support: Helping first-time job seekers prepare resumes, understand employer needs, and face interviews confidently.',
      'Local Regional Connect: Bringing verified district jobs closer to home so youth avoid unsafe distress migration.',
    ],
    pointsHi: [
      'हर वर्ग के लिए अवसर: कम पढ़े-लिखे कामगारों से लेकर प्रशिक्षित व स्नातक युवाओं तक सभी के लिए उपयुक्त कार्य-अवसर।',
      'साक्षात्कार एवं बायोडाटा सहायता: पहली बार नौकरी की तलाश कर रहे युवाओं को आवेदन, संवाद और आत्मविश्वास निर्माण में सहयोग।',
      'स्थानीय रोजगार संपर्क: अपने ही क्षेत्र और जिले में सत्यापित कार्य दिलाने का प्रयास ताकि पलायन की मजबूरी कम हो।',
    ],
    impactEn: '42,000+ community youth connected with livelihoods',
    impactHi: '42,000+ युवाओं को सम्मानजनक रोजगार व आजीविका सहयोग',
    img: '/assets/init-employment.jpg',
    icon: Briefcase,
    iconColor: 'text-[#EA580C]',
    cornerBorder: 'border-[#EA580C]',
    cat: 'Job Seeker',
  },
  {
    id: 'skill-development',
    enTitle: 'Skill Development',
    hiTitle: 'कौशल विकास',
    enDesc:
      'Practical hands-on skills for studying students, working youth, and dropouts to become self-reliant.',
    hiDesc:
      'पढ़ रहे छात्रों, कामकाजी युवाओं और कम शिक्षित लोगों के लिए व्यावहारिक व आजीविका कौशल।',
    enDetails:
      'Designed specifically to complement academic schooling and uplift less-educated youth, our workshops impart real-world digital, electrical, solar, tailoring, and office skills so no young person remains dependent.',
    hiDetails:
      'पढ़ाई कर रहे विद्यार्थियों को व्यावहारिक रूप से सक्षम बनाने और कम पढ़े-लिखे या पढ़ाई छोड़ चुके साथियों को आत्मनिर्भर बनाने के लिए डिजिटल, इलेक्ट्रिकल, सोलर, सिलाई और व्यावसायिक कौशल सिखाए जाते हैं।',
    pointsEn: [
      'Students Studying Today: Practical hands-on workshops so degrees lead directly to confidence and employability.',
      'Youth Who Left School: Short-term trade skills needing zero heavy academic prerequisites to start earning right away.',
      'Digital & Workplace Readiness: Everyday computer use, online services, and customer communication skills.',
    ],
    pointsHi: [
      'वर्तमान छात्रों का उन्नयन: पढ़ाई के साथ-साथ व्यावहारिक तकनीकी व डिजिटल कौशल ताकि डिग्री के बाद बेरोजगार न रहना पड़े।',
      'कम शिक्षित युवाओं हेतु ट्रेड कौशल: बिना कठिन शैक्षणिक शर्तों के तुरंत कमाई शुरू करने योग्य उपयोगी कार्य-कौशल।',
      'डिजिटल साक्षरता: दैनिक कंप्यूटर उपयोग, ऑनलाइन सेवाओं और कार्यस्थल व्यवहार का सरल प्रशिक्षण।',
    ],
    impactEn: '68,000+ youth & students equipped with practical skills',
    impactHi: '68,000+ युवाओं और छात्रों को व्यावहारिक कौशल सहयोग',
    img: '/assets/init-skills.jpg',
    icon: Settings,
    iconColor: 'text-[#16A34A]',
    cornerBorder: 'border-[#16A34A]',
    cat: 'Skill Development',
  },
  {
    id: 'women-empowerment',
    enTitle: 'Women Empowerment',
    hiTitle: 'महिला सशक्तिकरण',
    enDesc:
      'Adult literacy, home-based skills, Self-Help Groups, and financial independence for women across villages.',
    hiDesc:
      'महिलाओं के लिए शिक्षा पुनर्वापसी, कौशल, स्वयं सहायता समूह और आर्थिक स्वावलंबन।',
    enDetails:
      'Supporting women who missed early education, organizing village Self-Help Groups (SHGs), teaching tailoring and craft livelihoods, and building banking confidence so women lead self-reliant households.',
    hiDetails:
      'जिन महिलाओं की पढ़ाई अधूरी रह गई उन्हें साक्षरता व आगे की शिक्षा से जोड़ना, स्वयं सहायता समूह (SHGs) बनाना और सिलाई, हस्तशिल्प व वित्तीय साक्षरता से उन्हें आत्मनिर्भर बनाना हमारा संकल्प है।',
    pointsEn: [
      'Second-Chance Learning: Supporting mothers and sisters who had to leave school to continue literacy and skill learning.',
      'Self-Help Group Strength: Helping village women form collective savings, tailoring, and small craft production units.',
      'Financial & Digital Confidence: Hands-on help with bank accounts, UPI safety, and welfare scheme applications.',
    ],
    pointsHi: [
      'महिला शिक्षा पुनर्वापसी: पारिवारिक कारणों से पढ़ाई छोड़ चुकी महिलाओं और किशोरियों को फिर से सीखने से जोड़ना।',
      'स्वयं सहायता समूह सहयोग: सामूहिक बचत, सिलाई, हस्तशिल्प और घरेलू उद्यमों के जरिए स्थानीय आय सृजन।',
      'वित्तीय व डिजिटल समझ: बैंक खाते, डिजिटल लेन-देन सुरक्षा और सरकारी योजनाओं का लाभ लेने में मार्गदर्शन।',
    ],
    impactEn: '28,000+ women supported toward self-reliance',
    impactHi: '28,000+ महिलाओं को आर्थिक व सामाजिक स्वावलंबन सहयोग',
    img: '/assets/init-women.jpg',
    icon: Users,
    iconColor: 'text-[#DB2777]',
    cornerBorder: 'border-[#DB2777]',
    cat: 'Women Empowerment',
  },
  {
    id: 'rural-development',
    enTitle: 'Rural Development',
    hiTitle: 'ग्रामीण विकास',
    enDesc:
      'Holistic village upliftment through community learning hubs, local infrastructure, sanitation, and farming guidance.',
    hiDesc:
      'गाँवों में सामुदायिक ज्ञान केंद्र, स्वच्छता, कौशल, बुनियादी सुविधाएँ और कृषि मार्गदर्शन।',
    enDetails:
      'Village outreach centers bring guidance for less-educated farmers and families, clean energy solutions, solar community hubs, and local livelihood awareness right to every gram panchayat.',
    hiDetails:
      'ग्राम पंचायत स्तर पर सामुदायिक केंद्रों के माध्यम से किसानों, कम शिक्षित ग्रामीणों और युवाओं तक शिक्षा, स्वच्छता, सौर ऊर्जा, आधुनिक कृषि परामर्श और आजीविका सहायता पहुँचाई जाती है।',
    pointsEn: [
      'Village Knowledge Hubs: Local neighborhood points where villagers get help continuing education and accessing schemes.',
      'Clean & Sustainable Villages: Community cleanliness drives, tree plantation, and water conservation initiatives.',
      'Farmer & Artisan Advisory: Practical guidance on sustainable crops, soil health, and local value addition.',
    ],
    pointsHi: [
      'ग्राम ज्ञान केंद्र: गाँव स्तर पर ऐसे केंद्र जहाँ पढ़ाई छोड़ चुके युवाओं व ग्रामीणों को मार्गदर्शन व सहायता मिले।',
      'स्वच्छ व हरित गाँव: सामुदायिक स्वच्छता, जल संरक्षण और वृक्षारोपण में जनभागीदारी।',
      'किसान व कारीगर सहयोग: उन्नत खेती, मिट्टी स्वास्थ्य और स्थानीय उत्पादों को बेहतर बाजार दिलाने में मदद।',
    ],
    impactEn: '350+ villages engaged in grassroots development',
    impactHi: '350+ गाँवों में समग्र सामुदायिक विकास पहल',
    img: '/assets/init-rural.jpg',
    icon: Home,
    iconColor: 'text-[#15803D]',
    cornerBorder: 'border-[#15803D]',
    cat: 'Member',
  },
  {
    id: 'health-wellness',
    enTitle: 'Health & Wellness',
    hiTitle: 'स्वास्थ्य एवं स्वच्छ जीवन',
    enDesc:
      'Community health awareness, free preventive checkup camps, nutrition counseling, and maternal care.',
    hiDesc:
      'स्वास्थ्य जागरूकता, निःशुल्क स्वास्थ्य जांच शिविर, पोषण परामर्श और मातृ-शिशु देखभाल।',
    enDetails:
      'Grassroots medical outreach bringing doctors, preventive checkups, anemia awareness for girls and mothers, and clean lifestyle guidance directly to families lacking easy healthcare access.',
    hiDetails:
      'वंचित एवं ग्रामीण परिवारों तक निःशुल्क स्वास्थ्य जांच शिविर, पोषण जागरूकता, किशोरियों व माताओं में एनीमिया जांच और स्वच्छ जीवनशैली की जानकारी पहुँचाई जाती है।',
    pointsEn: [
      'Doorstep Checkup Camps: Regular primary health, vision, and blood pressure screenings at village and ward level.',
      'Maternal & Youth Nutrition: Simple household nutrition awareness tailored for rural and low-income mothers.',
      'Preventive Health Literacy: Guiding families with limited literacy on hygiene, vaccination, and timely medical help.',
    ],
    pointsHi: [
      'स्थानीय स्वास्थ्य शिविर: वार्ड और ग्राम स्तर पर नियमित सामान्य स्वास्थ्य, नेत्र और रक्तचाप जांच शिविर।',
      'मातृ एवं बाल पोषण: महिलाओं व बच्चों के संतुलित आहार और एनीमिया रोकथाम पर सरल मार्गदर्शन।',
      'स्वास्थ्य जागरूकता: कम पढ़े-लिखे परिवारों को स्वच्छता, टीकाकरण और समय पर उपचार की सही जानकारी।',
    ],
    impactEn: '500+ free medical & health awareness camps',
    impactHi: '500+ निःशुल्क स्वास्थ्य जांच एवं जागरूकता शिविर',
    img: '/assets/init-health.jpg',
    icon: HeartPulse,
    iconColor: 'text-[#DC2626]',
    cornerBorder: 'border-[#DC2626]',
    cat: 'Member',
  },
  {
    id: 'legal-awareness',
    enTitle: 'Legal Awareness',
    hiTitle: 'कानूनी एवं अधिकार जागरूकता',
    enDesc:
      'Guiding less-educated citizens on fundamental rights, basic documents, women safety laws, and free legal aid.',
    hiDesc:
      'कम शिक्षित नागरिकों को मूल अधिकारों, दस्तावेज़ों, महिला सुरक्षा और कानूनी सहायता की जानकारी।',
    enDetails:
      'Many less-educated families suffer simply because they do not know their rights or how government documents work. Our legal awareness clinics simplify rights, labor protections, and dispute resolution in plain language.',
    hiDetails:
      'अक्सर कम पढ़े-लिखे नागरिकों को अपने अधिकारों और जरूरी दस्तावेज़ों की जानकारी न होने से कठिनाइयों का सामना करना पड़ता है—हमारे शिविर सरल भाषा में नागरिक अधिकार, श्रम कानून और निःशुल्क कानूनी मदद का मार्गदर्शन देते हैं।',
    pointsEn: [
      'Plain-Language Legal Literacy: Explaining citizen rights, labor wages, and consumer protections without legal jargon.',
      'Document & Identity Help: Assisting underserved households with Aadhaar, ration, pension, and school certificate guidance.',
      'Women & Family Safety Support: Connecting families facing hardship with authorized free legal aid centers.',
    ],
    pointsHi: [
      'सरल भाषा में कानूनी समझ: श्रम अधिकार, उपभोक्ता सुरक्षा और नागरिक कानूनों की आम बोलचाल में जानकारी।',
      'दस्तावेज़ मार्गदर्शन: वंचित परिवारों को आधार, राशन, पेंशन और शिक्षा प्रमाणपत्र संबंधी प्रक्रिया समझाने में मदद।',
      'सुरक्षा व न्याय सहायता: जरूरतमंद महिलाओं और परिवारों को निःशुल्क विधिक सहायता केंद्रों से जोड़ना।',
    ],
    impactEn: '180+ citizen rights & legal literacy clinics',
    impactHi: '180+ नागरिक अधिकार एवं कानूनी जागरूकता शिविर',
    img: '/assets/init-legal.jpg',
    icon: Scale,
    iconColor: 'text-[#D97706]',
    cornerBorder: 'border-[#D97706]',
    cat: 'Member',
  },
  {
    id: 'government-schemes',
    enTitle: 'Government Schemes',
    hiTitle: 'सरकारी योजना सहायता',
    enDesc:
      'Helping less-educated and rural families understand eligibility, paperwork, and benefits of welfare schemes.',
    hiDesc:
      'कम शिक्षित व ग्रामीण परिवारों को सरकारी योजनाओं की पात्रता, आवेदन और लाभ पाने में सीधी मदद।',
    enDetails:
      'From education continuation scholarships and housing support to youth skill grants and women self-employment loans, our facilitation desks guide citizens step-by-step so no eligible family misses its rightful welfare benefit.',
    hiDetails:
      'शिक्षा सहायता, आवास योजना, कौशल विकास, पेंशन और महिला स्वरोजगार से जुड़ी सरकारी योजनाओं की जानकारी व आवेदन प्रक्रिया में हमारी टीम कम पढ़े-लिखे और ग्रामीण नागरिकों का सीधा सहयोग करती है।',
    pointsEn: [
      'Eligibility Made Simple: Helping households quickly identify which state or central schemes they qualify for.',
      'Form & Document Support: Step-by-step help preventing rejection from incomplete paperwork or middlemen.',
      'Education & Livelihood Schemes: Connecting returning students and small entrepreneurs to timely government grants.',
    ],
    pointsHi: [
      'पात्रता की सरल पहचान: ग्रामीण परिवारों को बताना कि वे किन राज्य व केंद्रीय योजनाओं के पात्र हैं।',
      'आवेदन व कागज़ी सहयोग: अधूरे दस्तावेज़ों के कारण आवेदन निरस्त होने से बचाने के लिए सही मार्गदर्शन।',
      'शिक्षा व स्वरोजगार लाभ: दोबारा पढ़ाई शुरू करने वाले छात्रों और छोटे उद्यमियों को सरकारी सहायता से जोड़ना।',
    ],
    impactEn: '45,000+ families guided on government welfare schemes',
    impactHi: '45,000+ परिवारों को सरकारी योजनाओं से जोड़ा गया',
    img: '/assets/init-schemes.jpg',
    icon: Landmark,
    iconColor: 'text-[#15803D]',
    cornerBorder: 'border-[#15803D]',
    cat: 'Member',
  },
  {
    id: 'entrepreneurship',
    enTitle: 'Entrepreneurship & Self-Employment',
    hiTitle: 'उद्यमिता एवं स्वरोजगार',
    enDesc:
      'Guiding small artisans, less-educated youth, and aspiring founders to start sustainable local work.',
    hiDesc:
      'कम शिक्षित युवाओं, कारीगरों और छोटे व्यवसायियों को आत्मनिर्भर स्वरोजगार शुरू करने में सहयोग।',
    enDetails:
      'Youth do not always need advanced degrees to build dignified enterprises. We mentor shopkeepers, local craftsmen, agri-processors, and women groups on cost planning, micro-credit, and reaching regional customers.',
    hiDetails:
      'सम्मानजनक व्यवसाय खड़ा करने के लिए हमेशा बड़ी डिग्री होना जरूरी नहीं—हम स्थानीय कारीगरों, कम पढ़े-लिखे युवाओं और छोटे दुकानदारों को व्यवसाय योजना, सरकारी ऋण और बाजार विस्तार का व्यावहारिक मार्गदर्शन देते हैं।',
    pointsEn: [
      'Low-Barrier Micro Ventures: Practical ideas tailored for youth with limited capital or formal education.',
      'Credit & Registration Guidance: Assistance navigating PMEGP, Mudra, and cooperative loan documentation.',
      'Local Market Linkages: Helping rural goods and home-made products reach nearby town markets cleanly.',
    ],
    pointsHi: [
      'कम पूँजी से स्वरोजगार: कम शिक्षित युवाओं के लिए छोटे व टिकाऊ स्थानीय व्यवसाय शुरू करने का मार्गदर्शन।',
      'ऋण व योजना मार्गदर्शन: मुद्रा और स्वरोजगार योजनाओं के आवेदन व बैंक प्रक्रिया में सहयोग।',
      'स्थानीय बाजार संपर्क: ग्रामीण हस्तशिल्प और घरेलू उत्पादों को आसपास के बाज़ारों से जोड़ना।',
    ],
    impactEn: '5,000+ community micro-enterprises guided',
    impactHi: '5,000+ नए उद्यमी एवं स्वरोजगार इकाइयाँ मार्गदर्शित',
    img: '/assets/init-enterprise.jpg',
    icon: Rocket,
    iconColor: 'text-[#F26522]',
    cornerBorder: 'border-[#F26522]',
    cat: 'Mentor',
  },
  {
    id: 'youth-leadership',
    enTitle: 'Youth & Social Service',
    hiTitle: 'युवा नेतृत्व एवं समाज सेवा',
    enDesc:
      'Community volunteers mentoring neighbors, guiding dropouts back to learning, and serving society together.',
    hiDesc:
      'समाज सेवा, पड़ोस के लोगों का मार्गदर्शन, पढ़ाई छोड़ चुके साथियों की मदद और जन-जागरूकता।',
    enDetails:
      'Energizing young volunteers across wards and villages to become beacons of support—identifying dropouts, tutoring younger learners, guiding less-educated elders on schemes, and building compassionate communities.',
    hiDetails:
      'गाँवों और वार्डों के जागरूक युवाओं को समाज सेवा से जोड़कर एक ऐसी टीम तैयार की जाती है जो पढ़ाई छोड़ चुके बच्चों की पहचान कर उन्हें वापस शिक्षा से जोड़े, कम पढ़े-लिखे लोगों को सही दिशा दे और समाज में सकारात्मक बदलाव लाए।',
    pointsEn: [
      'Neighborhood Dropout Outreach: Youth volunteers meeting families personally to encourage continuing education.',
      'Peer Guidance & Helpdesks: Helping seniors and semi-literate neighbors with digital forms and information.',
      'Grassroots Civic Action: Leading blood-donation, cleanliness, awareness, and community support drives.',
    ],
    pointsHi: [
      'ड्रॉपआउट पुनर्संपर्क: स्वयंसेवकों द्वारा परिवारों से मिलकर पढ़ाई छोड़ चुके युवाओं को फिर शिक्षा से जोड़ना।',
      'जन-सहायता सेवा: गाँव व वार्ड के कम शिक्षित नागरिकों की ऑनलाइन फॉर्म व सरकारी जानकारी में मदद।',
      'सामाजिक अभियान: स्वच्छता, वृक्षारोपण, जागरूकता और जरूरतमंद सहायता अभियानों का नेतृत्व।',
    ],
    impactEn: '12,000+ youth volunteers serving local communities',
    impactHi: '12,000+ सक्रिय युवा स्वयंसेवक समाज सेवा में जुटे',
    img: '/assets/init-youth.jpg',
    icon: Users,
    iconColor: 'text-[#1D4ED8]',
    cornerBorder: 'border-[#1D4ED8]',
    cat: 'Volunteer',
  },
];

const FEATURED_CAMPAIGNS = [
  {
    titleEn: 'Education Continuation & Guidance',
    titleHi: 'शिक्षा वापसी एवं मार्गदर्शन अभियान',
    descEn: 'Guiding less-educated youth, reconnecting dropouts with studies & skilling active students.',
    descHi: 'कम पढ़े-लिखे लोगों का मार्गदर्शन, छूटी पढ़ाई की दोबारा शुरुआत और पढ़ रहे छात्रों का कौशल विकास।',
    ctaEn: 'Join Campaign',
    ctaHi: 'अभियान से जुड़ें',
    img: '/assets/student-girl.jpg',
    wrapperClass: 'bg-gradient-to-r from-[#0B2C52] via-[#123D73] to-[#1D4F91] text-white border-[#0B2C52]',
    titleColor: 'text-[#FACC15]',
    descColor: 'text-sky-100',
    fadeClass: 'from-[#123D73]',
  },
  {
    titleEn: 'Skill to Employment',
    titleHi: 'कौशल से रोजगार',
    descEn: 'Free vocational skill workshops & placement pathways for aspiring youth.',
    descHi: 'युवाओं के लिए निःशुल्क कौशल प्रशिक्षण और प्लेसमेंट सहायता।',
    ctaEn: 'Register Now',
    ctaHi: 'अभी पंजीकरण करें',
    img: '/assets/campaign-skill.jpg',
    wrapperClass: 'bg-gradient-to-r from-[#FFFDF7] via-[#FFF7E6] to-[#FEF3C7] text-[#0B2C52] border-amber-200',
    titleColor: 'text-[#0B2C52]',
    descColor: 'text-slate-700',
    fadeClass: 'from-[#FFF8EB]',
  },
  {
    titleEn: 'Empowered Villages, Prosperous India',
    titleHi: 'सशक्त गाँव, समृद्ध भारत',
    descEn: 'Community initiatives for rural education, clean habitats, livelihoods & development.',
    descHi: 'ग्रामीण शिक्षा, आजीविका, स्वच्छता और सतत विकास के लिए पहल।',
    ctaEn: 'Support Now',
    ctaHi: 'अभियान को सहयोग दें',
    img: '/assets/init-rural.jpg',
    wrapperClass: 'bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] text-white border-[#15803D]',
    titleColor: 'text-[#FEF08A]',
    descColor: 'text-emerald-50',
    fadeClass: 'from-[#15803D]',
  },
];

const IMPACT_SIX = [
  {
    value: '1,25,000+',
    labelEn: 'Students Mentored',
    subEn: 'Education & Career Guidance',
    labelHi: 'छात्र मार्गदर्शन',
    subHi: 'शिक्षा व करियर सहयोग',
    icon: GraduationCap,
    color: 'text-[#6D28D9]',
  },
  {
    value: '42,000+',
    labelEn: 'Employment Support',
    subEn: 'Placements & Connects',
    labelHi: 'रोजगार सहयोग',
    subHi: 'नौकरी व इंडस्ट्री जुड़ाव',
    icon: Briefcase,
    color: 'text-[#EA580C]',
  },
  {
    value: '68,000+',
    labelEn: 'Youth Trained',
    subEn: 'Market-Ready Skills',
    labelHi: 'प्रशिक्षित युवा',
    subHi: 'कौशल प्रशिक्षण प्राप्त',
    icon: Settings,
    color: 'text-[#16A34A]',
  },
  {
    value: '28,000+',
    labelEn: 'Women Empowered',
    subEn: 'SHGs & Livelihoods',
    labelHi: 'महिलाएँ सशक्त',
    subHi: 'स्वयं सहायता व आजीविका',
    icon: Users,
    color: 'text-[#DB2777]',
  },
  {
    value: '350+',
    labelEn: 'Villages Covered',
    subEn: 'Rural Outreach Drive',
    labelHi: 'गाँवों में पहल',
    subHi: 'समग्र ग्रामीण विकास',
    icon: Home,
    color: 'text-[#15803D]',
  },
  {
    value: '500+',
    labelEn: 'Health Camps',
    subEn: 'Medical & Wellness Aid',
    labelHi: 'स्वास्थ्य शिविर',
    subHi: 'निःशुल्क जांच व परामर्श',
    icon: HeartPulse,
    color: 'text-[#DC2626]',
  },
];

const SUCCESS_STORIES = [
  {
    img: '/assets/story-amit.jpg',
    quoteEn: 'Skill training opened the door to a stable career',
    quoteHi: 'कौशल प्रशिक्षण से मिला रोजगार',
    personEn: 'Amit Kumar, Uttar Pradesh',
    personHi: 'अमित कुमार, उत्तर प्रदेश',
  },
  {
    img: '/assets/promo-women.jpg',
    quoteEn: 'Entrepreneurship support helped me stand on my feet',
    quoteHi: 'उद्यमिता से बनी आत्मनिर्भर',
    personEn: 'Rekha Devi, Bihar',
    personHi: 'रेखा देवी, बिहार',
  },
  {
    img: '/assets/student-girl.jpg',
    quoteEn: 'Education & mentorship transformed my future completely',
    quoteHi: 'शिक्षा से बदला मेरा भविष्य',
    personEn: 'Pooja Singh, Madhya Pradesh',
    personHi: 'पूजा सिंह, मध्य प्रदेश',
  },
  {
    img: '/assets/team-sandeep.jpg',
    quoteEn: 'Digital literacy helped our village enterprise grow rapidly',
    quoteHi: 'डिजिटल कौशल से गाँव में ही बढ़ा स्वरोजगार',
    personEn: 'Ramesh Verma, Rajasthan',
    personHi: 'रमेश वर्मा, राजस्थान',
  },
  {
    img: '/assets/team-neha.jpg',
    quoteEn: 'Our self-help group now supports twenty rural families',
    quoteHi: 'हमारे महिला समूह से 20 परिवारों को मिली आजीविका',
    personEn: 'Sunita Yadav, Uttarakhand',
    personHi: 'सुनीता यादव, उत्तराखंड',
  },
  {
    img: '/assets/team-amit.jpg',
    quoteEn: 'Career counseling helped me qualify and secure placement',
    quoteHi: 'करियर मार्गदर्शन से मिली पहली नौकरी',
    personEn: 'Deepak Nishad, Uttar Pradesh',
    personHi: 'दीपक निषाद, उत्तर प्रदेश',
  },
];

export default function InitiativesPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [selectedProgram, setSelectedProgram] = useState(null);
  const [liveInitiatives, setLiveInitiatives] = useState([]);
  const [liveImpact, setLiveImpact] = useState(null);
  const [storyStart, setStoryStart] = useState(0);
  const [showAllStories, setShowAllStories] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API_BASE}/api/initiatives`).then((r) => r.json()).catch(() => ({ initiatives: [] })),
      fetch(`${API_BASE}/api/impact`).then((r) => r.json()).catch(() => ({ impact: null })),
    ]).then(([iData, impData]) => {
      if (!active) return;
      if (Array.isArray(iData?.initiatives)) setLiveInitiatives(iData.initiatives);
      if (impData?.impact) setLiveImpact(impData.impact);
    });
    return () => {
      active = false;
    };
  }, []);

  const displayedPrograms = useMemo(() => {
    if (!liveInitiatives.length) return TEN_PROGRAMS;
    const merged = TEN_PROGRAMS.map((base) => {
      const match = liveInitiatives.find((doc) => {
        const dCat = normalizeInitCat(doc.category);
        const bId = normalizeInitCat(base.id);
        const bTitle = normalizeInitCat(base.enTitle);
        return (
          normalizeInitCat(doc.titleEn) === bTitle ||
          (dCat && (bId.includes(dCat) || bTitle.includes(dCat)))
        );
      });
      if (!match) return base;
      return {
        ...base,
        enTitle: match.titleEn || base.enTitle,
        hiTitle: match.titleHi || base.hiTitle,
        enDesc: match.descriptionEn || base.enDesc,
        hiDesc: match.descriptionHi || base.hiDesc,
        enDetails: match.descriptionEn || base.enDetails,
        hiDetails: match.descriptionHi || base.hiDetails,
        img: match.image || base.img,
        beneficiariesCount: match.beneficiariesCount,
        districtsCovered: match.districtsCovered,
        leadName: match.leadName,
        status: match.status,
      };
    });

    const extraFromAdmin = liveInitiatives
      .filter((doc) => !merged.some((m) => normalizeInitCat(m.enTitle) === normalizeInitCat(doc.titleEn)))
      .map((doc) => ({
        id: doc._id,
        enTitle: doc.titleEn,
        hiTitle: doc.titleHi || doc.titleEn,
        enDesc: doc.descriptionEn || 'Active community empowerment initiative managed by Future Forge.',
        hiDesc: doc.descriptionHi || doc.descriptionEn || 'फ्यूचर फोर्ज द्वारा संचालित सक्रिय सामाजिक पहल।',
        enDetails: doc.descriptionEn || '',
        hiDetails: doc.descriptionHi || doc.descriptionEn || '',
        pointsEn: [],
        pointsHi: [],
        impactEn: `${Number(doc.beneficiariesCount || 0).toLocaleString()}+ beneficiaries across ${doc.districtsCovered || 1} districts`,
        impactHi: `${doc.districtsCovered || 1} जिलों में ${Number(doc.beneficiariesCount || 0).toLocaleString()}+ लाभार्थी जुड़े`,
        img: doc.image || '/assets/init-education.jpg',
        icon: Settings,
        iconColor: 'text-[#0B2C52]',
        cornerBorder: 'border-[#F26522]',
        cat: doc.category || 'Member',
        beneficiariesCount: doc.beneficiariesCount,
        districtsCovered: doc.districtsCovered,
        leadName: doc.leadName,
        status: doc.status,
      }));

    return [...merged, ...extraFromAdmin];
  }, [liveInitiatives]);

  const dynamicImpactSix = useMemo(() => {
    if (!liveImpact) return IMPACT_SIX;
    const overrides = {
      'Students Mentored': liveImpact.educationAndCareerCount
        ? `${Number(liveImpact.educationAndCareerCount).toLocaleString()}+`
        : IMPACT_SIX[0].value,
      'Employment Support': liveImpact.employmentBeneficiaries
        ? `${Number(liveImpact.employmentBeneficiaries + (liveImpact.liveOpenJobs || 0)).toLocaleString()}+`
        : IMPACT_SIX[1].value,
      'Youth Trained': liveImpact.skillsBeneficiaries
        ? `${Number(liveImpact.skillsBeneficiaries).toLocaleString()}+`
        : IMPACT_SIX[2].value,
      'Women Empowered': liveImpact.womenBeneficiaries
        ? `${Number(liveImpact.womenBeneficiaries + (liveImpact.womenConnectedLive || 0)).toLocaleString()}+`
        : IMPACT_SIX[3].value,
      'Villages Covered': liveImpact.districtsCovered
        ? `${Number(liveImpact.districtsCovered + (liveImpact.villagesSurveyed || 0)).toLocaleString()}+`
        : IMPACT_SIX[4].value,
      'Health Camps': liveImpact.healthBeneficiaries
        ? `${Number(liveImpact.healthBeneficiaries).toLocaleString()}+`
        : IMPACT_SIX[5].value,
    };
    return IMPACT_SIX.map((item) => ({
      ...item,
      value: overrides[item.labelEn] || item.value,
    }));
  }, [liveImpact]);

  const visibleStories = showAllStories
    ? SUCCESS_STORIES
    : [0, 1, 2].map((offset) => SUCCESS_STORIES[(storyStart + offset) % SUCCESS_STORIES.length]);

  const prevStory = () => {
    setShowAllStories(false);
    setStoryStart((prev) => (prev - 1 + SUCCESS_STORIES.length) % SUCCESS_STORIES.length);
  };

  const nextStory = () => {
    setShowAllStories(false);
    setStoryStart((prev) => (prev + 1) % SUCCESS_STORIES.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* 1. INITIATIVES HERO BANNER */}
        <section className="relative bg-[#0B2C52]">
          <div className="max-w-[1380px] mx-auto relative">
            <div className="relative lg:h-[315px] xl:h-[345px] bg-[#0B2C52] overflow-hidden flex items-center">
              {/* Left Soft Blurred Rural Wash Under Deep Navy Overlay */}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-[35%] pointer-events-none"
                style={{
                  maskImage: 'linear-gradient(90deg, #000000 0%, #000000 60%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, #000000 0%, #000000 60%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/hero-field-blur.jpg"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover scale-105"
                />
              </div>

              {/* Center Crisp 5-Person Hero Photograph */}
              <div
                className="absolute inset-0 lg:left-[21.5%] lg:right-[24%] xl:left-[22.5%] xl:right-[24.5%]"
                style={{
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 8%, #000000 18%, #000000 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 8%, #000000 18%, #000000 100%)',
                }}
              >
                <img
                  src="/assets/hero-youth.png"
                  alt={bi('Community Youth and Farmers', 'युवा, महिलाएं और किसान')}
                  className="w-full h-full object-cover object-[center_14%]"
                />
              </div>

              {/* Smooth Dark Navy Left Readability Gradient */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(10, 38, 76, 0.96) 0%, rgba(12, 46, 92, 0.88) 23%, rgba(16, 56, 108, 0.35) 33%, rgba(16, 56, 108, 0) 42%)',
                }}
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(10, 38, 76, 0.92) 0%, rgba(12, 46, 92, 0.68) 65%, rgba(16, 56, 108, 0.28) 100%)',
                }}
              />

              {/* Left Copy: Title + Saffron Paint Brush Ribbon */}
              <div className="relative z-10 max-w-[430px] px-5 sm:px-8 lg:pl-10 py-8">
                <h1
                  className={`text-2xl sm:text-3xl xl:text-[38px] font-black text-white leading-tight drop-shadow ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Our Initiatives', 'हमारे प्रमुख कार्यक्रम')}
                </h1>

                <div className="relative inline-block mt-3.5 px-6 py-2.5 drop-shadow-xl">
                  <svg
                    viewBox="0 0 460 76"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="initBrush" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#EA580C" />
                        <stop offset="55%" stopColor="#F26522" />
                        <stop offset="100%" stopColor="#FB923C" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M14,8 L444,4 C456,16 448,28 458,42 C446,54 454,66 440,72 L6,68 C14,52 2,38 12,24 C4,16 8,10 14,8 Z"
                      fill="url(#initBrush)"
                    />
                  </svg>
                  <span
                    className={`relative z-10 text-white font-black block leading-snug ${
                      isHi
                        ? 'font-devanagari text-sm sm:text-base xl:text-[18px]'
                        : 'text-xs sm:text-sm xl:text-[16px]'
                    }`}
                  >
                    {bi(
                      'Concrete steps for education, skills, jobs & an empowered society',
                      'शिक्षा, कौशल, रोजगार और सशक्त समाज की दिशा में ठोस पहल'
                    )}
                  </span>
                </div>
              </div>

              {/* Right Curved White Mission Banner with Green/Orange Swoosh Ribbon (Desktop) */}
              <div className="hidden lg:flex absolute inset-y-0 right-0 w-[30%] xl:w-[28.5%] z-10 items-center justify-end pointer-events-none">
                <svg
                  viewBox="0 0 400 340"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Sweeping Outer Saffron & Green Arc */}
                  <path
                    d="M115,0 C35,90 25,220 90,340 L400,340 L400,0 Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M35,340 C175,336 295,305 400,232 L400,270 C305,326 195,340 65,340 Z"
                    fill="#16A34A"
                  />
                  <path
                    d="M110,0 C45,82 32,205 95,335 C135,330 245,295 400,220 L400,235 C255,308 145,338 82,340 C18,225 32,88 106,0 Z"
                    fill="#F26522"
                    fillOpacity="0.9"
                  />
                </svg>

                <div className="relative z-10 pl-16 pr-6 pb-12 text-center">
                  <p
                    className={`font-extrabold text-[#0B2C52] leading-snug ${
                      isHi
                        ? 'font-devanagari text-[15px] xl:text-[17px]'
                        : 'text-[13.5px] xl:text-[15px]'
                    }`}
                  >
                    <span className="inline-block font-serif text-3xl text-[#0B2C52] leading-[0] align-[-6px] mr-1">
                      &ldquo;
                    </span>
                    {bi(
                      'Opportunity for every person, empowerment for every family, and progress for every village',
                      'हर व्यक्ति को अवसर, हर परिवार को सशक्तिकरण, और हर गाँव को विकास'
                    )}
                  </p>
                  <p
                    className={`mt-2 text-xs xl:text-[13px] font-black text-[#0F3D6E] text-right ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    &mdash; {bi('Our Mission in Action', 'हमारा मिशन — कार्य रूप में')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Crisp White Breadcrumb Bar */}
          <div className="bg-white border-b border-slate-200">
            <div className="max-w-[1380px] mx-auto px-4 py-2 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Link
                href="/"
                className={`inline-flex items-center gap-1 hover:text-[#F26522] transition ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                <Home className="w-3.5 h-3.5 text-[#0B2C52]" />
                <span>{bi('Home', 'मुखपृष्ठ')}</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className={`font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Our Initiatives', 'हमारे प्रमुख कार्यक्रम')}
              </span>
            </div>
          </div>
        </section>

        {/* 2. OUR KEY INITIATIVES — 10 FLAGSHIP PROGRAM CARDS (5 x 2 GRID) */}
        <section className="max-w-7xl mx-auto px-4 pt-5 pb-6">
          <div className="text-center mb-5">
            <div className="flex items-center justify-center gap-4">
              <div className="hidden sm:block h-[2px] w-24 md:w-44 bg-gradient-to-r from-transparent via-[#16A34A] to-[#F26522]" />
              <h2
                className={`text-xl sm:text-2xl font-black text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Our Key Initiatives', 'हमारे प्रमुख कार्यक्रम')}
              </h2>
              <div className="hidden sm:block h-[2px] w-24 md:w-44 bg-gradient-to-l from-transparent via-[#16A34A] to-[#F26522]" />
            </div>
            <p
              className={`mt-1.5 text-xs sm:text-sm font-semibold text-slate-600 max-w-3xl mx-auto ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi(
                'Our 10 flagship program areas driving education, skills, livelihoods and community empowerment across India.',
                'समावेशी विकास, समान अवसर और आत्मनिर्भर भारत के लिए हमारे 10 प्रमुख कार्यक्रम।'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {displayedPrograms.map((prog) => {
              const Icon = prog.icon;
              return (
                <article
                  key={prog.id}
                  className="relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition p-3.5 flex flex-col justify-between overflow-hidden"
                >
                  {/* Signature Colored Top-Left Corner Accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 w-10 h-10 border-t-[3px] border-l-[3px] rounded-tl-2xl pointer-events-none ${prog.cornerBorder}`}
                  />

                  <div>
                    <div className="flex items-center gap-2.5 mb-2 pl-1">
                      <Icon className={`w-8 h-8 shrink-0 ${prog.iconColor}`} />
                      <h3
                        className={`text-xs xl:text-[13.5px] font-extrabold text-[#0B2C52] leading-snug ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(prog.enTitle, prog.hiTitle)}
                      </h3>
                    </div>

                    <p
                      className={`text-[11px] text-slate-600 leading-relaxed mb-3 min-h-[48px] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(prog.enDesc, prog.hiDesc)}
                    </p>
                  </div>

                  <div>
                    <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 mb-3">
                      <img
                        src={prog.img}
                        alt={bi(prog.enTitle, prog.hiTitle)}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(prog)}
                        className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0F3D6E] hover:bg-[#F26522] text-white text-[11px] font-bold shadow-sm transition ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <span>{bi('Know More', 'जानें अधिक')}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. FEATURED CAMPAIGNS */}
        <section className="max-w-7xl mx-auto px-4 pb-5">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-[#F26522] shrink-0" />
              <h2
                className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Featured Campaigns', 'विशेष अभियान')}
              </h2>
            </div>

            <Link
              href="/#quick-registration"
              className={`px-3.5 py-1 rounded-full bg-white border border-slate-300 hover:border-[#F26522] text-[11px] font-bold text-[#0B2C52] transition whitespace-nowrap ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('View All Campaigns', 'सभी अभियान देखें')} &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {FEATURED_CAMPAIGNS.map((camp) => (
              <div
                key={camp.titleEn}
                className={`relative rounded-2xl border shadow-sm overflow-hidden min-h-[152px] flex items-center ${camp.wrapperClass}`}
              >
                <div className="relative z-10 w-[64%] p-4 flex flex-col justify-between gap-2">
                  <div>
                    <h3
                      className={`text-sm sm:text-[15px] font-black leading-snug ${camp.titleColor} ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(camp.titleEn, camp.titleHi)}
                    </h3>
                    <p
                      className={`text-[11px] mt-1.5 leading-snug ${camp.descColor} ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(camp.descEn, camp.descHi)}
                    </p>
                  </div>

                  <div>
                    <Link
                      href="/#quick-registration"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] text-white text-[11px] font-extrabold shadow transition ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <span>{bi(camp.ctaEn, camp.ctaHi)}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                <div className="absolute right-0 inset-y-0 w-[44%] overflow-hidden pointer-events-none">
                  <img
                    src={camp.img}
                    alt={bi(camp.titleEn, camp.titleHi)}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className={`absolute inset-y-0 left-0 w-16 bg-gradient-to-r ${camp.fadeClass} to-transparent`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. OUR IMPACT 6-COLUMN STRIP */}
        <section className="max-w-7xl mx-auto px-4 pb-5">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:flex-row items-stretch">
            <div className="bg-gradient-to-r from-[#ECFDF5] to-white px-5 py-3.5 lg:w-48 flex items-center gap-2.5 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="w-9 h-9 rounded-lg bg-[#16A34A]/15 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5 text-[#15803D]" />
              </div>
              <h2
                className={`text-base font-black text-[#0B2C52] leading-tight ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Our Impact', 'हमारा प्रभाव')}
              </h2>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-2.5">
              {dynamicImpactSix.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.labelEn} className="px-3 py-1.5 flex items-center gap-2.5 justify-center">
                    <Icon className={`w-6 h-6 shrink-0 ${stat.color}`} />
                    <div className="leading-tight">
                      <p className="text-base font-black text-[#B91C1C]">{stat.value}</p>
                      <p
                        className={`text-[11px] font-extrabold text-[#0B2C52] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(stat.labelEn, stat.labelHi)}
                      </p>
                      <p
                        className={`text-[9.5px] font-medium text-slate-500 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(stat.subEn, stat.subHi)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. SUCCESS STORIES CAROUSEL */}
        <section className="max-w-7xl mx-auto px-4 pb-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-start gap-2">
              <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B] shrink-0 mt-0.5" />
              <div>
                <h2
                  className={`text-base sm:text-lg font-extrabold text-[#0B2C52] leading-tight ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Success Stories', 'प्रेरक कहानियाँ')}
                </h2>
                <p className={`text-[11px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'Real stories of transformation through education, skills, livelihood and empowerment.',
                    'देखें कैसे हमारे कार्यक्रम लोगों के जीवन में सकारात्मक बदलाव ला रहे हैं।'
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAllStories((prev) => !prev)}
              className={`px-3.5 py-1 rounded-full bg-white border border-slate-300 hover:border-[#F26522] text-[11px] font-bold text-[#0B2C52] transition whitespace-nowrap ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {showAllStories
                ? bi('Show Carousel', 'कम कहानियाँ देखें')
                : bi('View All Stories', 'सभी कहानियाँ देखें')}{' '}
              &rarr;
            </button>
          </div>

          <div className="relative flex items-center gap-2">
            {!showAllStories && (
              <button
                type="button"
                onClick={prevStory}
                aria-label={bi('Previous story', 'पिछली कहानी')}
                className="hidden sm:flex w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#F26522] items-center justify-center text-[#0B2C52] shadow-sm shrink-0 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
              {visibleStories.map((story) => (
                <article
                  key={story.personEn}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm p-3 flex items-center gap-3.5"
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                    <img
                      src={story.img}
                      alt={bi(story.personEn, story.personHi)}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#F59E0B] font-serif font-black text-2xl leading-none block">
                      &ldquo;
                    </span>
                    <h3
                      className={`text-xs sm:text-[13px] font-extrabold text-[#0B2C52] leading-snug -mt-1 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(story.quoteEn, story.quoteHi)}
                    </h3>
                    <p
                      className={`text-[11px] font-semibold text-slate-500 mt-1.5 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      &ndash; {bi(story.personEn, story.personHi)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {!showAllStories && (
              <button
                type="button"
                onClick={nextStory}
                aria-label={bi('Next story', 'अगली कहानी')}
                className="hidden sm:flex w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#F26522] items-center justify-center text-[#0B2C52] shadow-sm shrink-0 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* 6. BOTTOM DARK NAVY + SUNRISE SILHOUETTE CTA STRIP */}
        <section className="bg-[#0B2C52] border-t border-sky-900">
          <div className="max-w-[1380px] mx-auto relative overflow-hidden">
            {/* Warm Sunrise Silhouette on Right Edge matching Screenshot */}
            <img
              src="/assets/cta-sunset.jpg"
              alt=""
              aria-hidden="true"
              className="hidden lg:block absolute right-0 inset-y-0 w-[34%] h-full object-cover object-center opacity-85 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, #0B2C52 0%, #0B2C52 64%, rgba(11, 44, 82, 0.72) 76%, rgba(11, 44, 82, 0.20) 92%, rgba(11, 44, 82, 0.35) 100%)',
              }}
            />

            <div className="relative z-10 px-4 sm:px-8 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
                <h2
                  className={`text-lg sm:text-xl font-black text-white leading-snug max-w-sm ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Together, let us build an ', 'आइए, मिलकर अवसरों से भरा, ')}
                  <span className="text-[#FACC15]">
                    {bi('Inclusive & Self-Reliant India!', 'समावेशी और आत्मनिर्भर भारत बनाएं!')}
                  </span>
                </h2>
                <p
                  className={`text-xs sm:text-sm font-semibold text-sky-100 max-w-xs ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Join Us in Building an Inclusive, Skilled and Self-Reliant India!',
                    'कौशल, शिक्षा और सशक्त समाज निर्माण में आज ही सहभागी बनें!'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{bi('Become a Volunteer', 'स्वयंसेवक बनें')}</span>
                </Link>

                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <Heart className="w-4 h-4 shrink-0" />
                  <span>{bi('Donate Now', 'सहयोग दें')}</span>
                </Link>

                <Link
                  href="/#quick-registration"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#0B2C52] text-xs font-extrabold shadow transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 shrink-0 text-[#0B2C52]" />
                  <span>{bi('Partner With Us', 'हमसे जुड़ें')}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />

      {/* Initiative Know More Detail Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-[100] bg-[#0B2C52]/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProgram(null);
          }}
        >
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 my-auto">
            <div className="relative h-44 sm:h-48 bg-slate-100 shrink-0">
              <img
                src={selectedProgram.img}
                alt={bi(selectedProgram.enTitle, selectedProgram.hiTitle)}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute bottom-3 left-3 rounded-full bg-[#0B2C52]/90 px-3 py-1 text-[10.5px] font-bold text-white shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Future Forge Social Initiative', 'फ्यूचर फोर्ज सामाजिक पहल')}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label={bi('Close', 'बंद करें')}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0B2C52] flex items-center justify-center shadow"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5">
              <div className="flex items-center gap-2.5">
                <selectedProgram.icon className={`w-7 h-7 shrink-0 ${selectedProgram.iconColor}`} />
                <h3
                  className={`text-lg font-black text-[#0B2C52] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(selectedProgram.enTitle, selectedProgram.hiTitle)}
                </h3>
              </div>

              <p
                className={`text-xs sm:text-[13px] text-slate-700 leading-relaxed ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(selectedProgram.enDetails, selectedProgram.hiDetails)}
              </p>

              {/* Key Pillars Box */}
              {(isHi ? selectedProgram.pointsHi : selectedProgram.pointsEn)?.length > 0 && (
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5 space-y-2">
                  <p
                    className={`text-[11.5px] font-extrabold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('How We Help Under This Initiative:', 'इस पहल के माध्यम से हम कैसे सहायता करते हैं:')}
                  </p>
                  <ul className="space-y-1.5">
                    {(isHi ? selectedProgram.pointsHi : selectedProgram.pointsEn).map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2 text-[11.5px] text-slate-700 leading-snug ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span
                  className={`text-xs font-bold text-[#15803D] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(selectedProgram.impactEn, selectedProgram.impactHi)}
                </span>
              </div>

              <div className="pt-1 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className={`px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('Close', 'बंद करें')}
                </button>
                <Link
                  href={`/registration?type=${encodeURIComponent(selectedProgram.cat || 'Member')}`}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold shadow ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <span>{bi('Register / Join Program', 'पंजीकरण करें / जुड़ें')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
