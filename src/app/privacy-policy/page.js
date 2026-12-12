'use client';

import React from 'react';
import { Lock } from 'lucide-react';
import LegalDocumentView from '@/components/LegalDocumentView';

const PRIVACY_SECTIONS = [
  {
    id: 'scope',
    titleEn: 'Our Commitment to Privacy',
    titleHi: 'गोपनीयता के प्रति हमारी प्रतिबद्धता',
    paragraphsEn: [
      'Future Forge Foundation ("Future Forge", an initiative led by Shri Hariom Verma) respects the personal privacy of every student, job seeker, employer, volunteer, donor, and visitor using our website.',
      'This Privacy Policy explains what limited details we collect across our registration forms, portals, and newsletters, how we store them responsibly, and how citizens can request updates or deletion.',
    ],
    paragraphsHi: [
      'फ्यूचर फोर्ज फाउंडेशन (श्री हरिओम वर्मा जी द्वारा संचालित पहल) वेबसाइट के सभी विद्यार्थियों, नौकरी-इच्छुक युवाओं, नियोक्ताओं, स्वयंसेवकों, सहयोगियों और आगंतुकों की निजता का पूर्ण सम्मान करता है।',
      'यह गोपनीयता नीति स्पष्ट करती है कि हमारे पंजीकरण फॉर्म, रोजगार पोर्टल व न्यूज़लेटर में कौन-सी आवश्यक जानकारी ली जाती है और उसका सुरक्षित उपयोग कैसे किया जाता है।',
    ],
  },
  {
    id: 'data-collected',
    titleEn: 'Information We Collect (Strict Data Minimization)',
    titleHi: 'एकत्र की जाने वाली जानकारी (सीमित व आवश्यक डेटा)',
    paragraphsEn: [
      'Depending on the chosen form (Forms 01–20), we only collect relevant contact details (name, mobile number, email), demographic/regional info (state, district, block/village), educational/skill profile, and optional user-uploaded files such as resumes or work samples (max 2 MB).',
      'We NEVER request Aadhaar numbers, PAN cards, bank account numbers, OTPs, or sensitive financial credentials through public registration forms.',
    ],
    paragraphsHi: [
      'चयनित फॉर्म (फॉर्म 01–20) के अनुसार केवल नाम, मोबाइल/ईमेल, राज्य-जिला-ग्राम विवरण, शैक्षणिक व कौशल जानकारी तथा वैकल्पिक रूप से अपलोड किया गया रिज्यूमे या कार्य-नमूना (अधिकतम 2 MB) सहेजा जाता है।',
      'संस्था किसी भी सार्वजनिक फॉर्म के माध्यम से आधार कार्ड नंबर, पैन कार्ड, बैंक खाता विवरण या ओटीपी जैसी संवेदनशील व्यक्तिगत जानकारी कभी नहीं माँगती।',
    ],
  },
  {
    id: 'minor-consent',
    titleEn: 'Minors & Guardian Consent Policy',
    titleHi: 'नाबालिग विद्यार्थियों एवं अभिभावक सहमति नीति',
    paragraphsEn: [
      'Students under 18 years of age registering under Student Education & Career Registration (Form 02) are required to provide Parent/Guardian contact reference and must submit details with parental/guardian awareness and consent.',
    ],
    paragraphsHi: [
      '18 वर्ष से कम आयु के विद्यार्थियों को विद्यार्थी पंजीकरण (फॉर्म 02) में अभिभावक का नाम दर्ज करना तथा माता-पिता/अभिभावक की जानकारी व सहमति से ही विवरण भेजना आवश्यक है।',
    ],
  },
  {
    id: 'usage-sharing',
    titleEn: 'How Data Is Used & Access Controls',
    titleHi: 'डेटा का उपयोग एवं सुरक्षा नियंत्रण',
    paragraphsEn: [
      'Submitted registrations, contact enquiries, support pledges, and uploaded resumes are stored securely in access-controlled MongoDB databases. Private attachments (resumes, KYC proposals, contact attachments) are accessible strictly to verified Future Forge administrators.',
      'We never sell or rent citizen contact databases to third-party telemarketers or commercial brokers. Employer sharing occurs solely for active job matching requested by job seekers.',
    ],
    paragraphsHi: [
      'सभी पंजीकरण, पूछताछ एवं अपलोड दस्तावेज़ सुरक्षित डेटाबेस में संरक्षित रहते हैं। निजी फाइलें (जैसे रिज्यूमे व प्रस्ताव दस्तावेज़) केवल अधिकृत एडमिन समीक्षा के लिए उपलब्ध होती हैं।',
      'संस्था नागरिकों का डेटा किसी तीसरे व्यावसायिक दलाल को न तो बेचती है और न ही किराये पर देती है।',
    ],
  },
  {
    id: 'rights',
    titleEn: 'Your Rights: Correction, Withdrawal & Deletion',
    titleHi: 'आपके अधिकार: संशोधन एवं डेटा हटाने का अनुरोध',
    paragraphsEn: [
      'You may request viewing, correcting, or permanently deleting your registration entry, uploaded file, or newsletter subscription at any time by writing to hariom@futureforge.in or contacting +91 62669 09267 with your Registration ID.',
    ],
    paragraphsHi: [
      'आप किसी भी समय अपना पंजीकरण विवरण, अपलोड फाइल या न्यूज़लेटर सदस्यता संशोधित करने अथवा स्थायी रूप से हटाने के लिए अपनी Registration ID के साथ hariom@futureforge.in पर ईमेल या +91 62669 09267 पर संपर्क कर सकते हैं।',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentView
      icon={Lock}
      titleEn="Privacy Policy"
      titleHi="गोपनीयता नीति"
      subtitleEn="How Future Forge Foundation collects, safeguards, and respects personal information shared by students, youth, families, and volunteers."
      subtitleHi="विद्यार्थियों, युवाओं, परिवारों एवं स्वयंसेवकों द्वारा साझा की गई जानकारी के सुरक्षित संरक्षण एवं उपयोग संबंधी नीति।"
      effectiveDateEn="Effective Date: December 2026 | Applies to www.futureforge.in"
      effectiveDateHi="प्रभावी तिथि: दिसंबर 2026 | www.futureforge.in पर लागू"
      sections={PRIVACY_SECTIONS}
    />
  );
}
