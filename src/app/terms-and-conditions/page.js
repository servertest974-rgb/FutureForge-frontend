'use client';

import React from 'react';
import { FileCheck2 } from 'lucide-react';
import LegalDocumentView from '@/components/LegalDocumentView';

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    titleEn: 'Acceptance of Terms',
    titleHi: 'नियमों एवं शर्तों की स्वीकृति',
    paragraphsEn: [
      'By accessing or submitting forms on Future Forge Foundation ("www.futureforge.in"), you agree to follow these Terms & Conditions honestly and lawfully.',
      'All public citizen services—including Career Counselling, Registration Forms, Government Scheme Awareness, and Community Blog access—are provided purely as non-commercial social development support.',
    ],
    paragraphsHi: [
      'फ्यूचर फोर्ज फाउंडेशन (www.futureforge.in) का उपयोग करने या फॉर्म जमा करने पर आप इन नियमों एवं शर्तों का ईमानदारी से पालन करने के लिए सहमत होते हैं।',
      'शिक्षा मार्गदर्शन, करियर सहायता, सरकारी योजना जानकारी व ब्लॉग जैसी सभी सार्वजनिक सेवाएँ पूर्णतः गैर-व्यावसायिक समाज सेवा की भावना से उपलब्ध हैं।',
    ],
  },
  {
    id: 'registrations',
    titleEn: 'Authentic Registration & Volunteer Conduct',
    titleHi: 'प्रामाणिक पंजीकरण एवं स्वयंसेवक आचरण',
    paragraphsEn: [
      'Users must provide accurate contact information during Member, Student, Job Seeker, Employer, or Volunteer registrations. Volunteer Portal logins become active strictly after Admin verification.',
      'Volunteers collecting village-family survey entries must respect household consent, record truthful field data, and avoid representing Future Forge for unauthorized financial solicitation.',
    ],
    paragraphsHi: [
      'पंजीकरण के समय सही व सत्यापित जानकारी दर्ज करना आवश्यक है। स्वयंसेवक (Volunteer) लॉगिन केवल एडमिन अनुमोदन के बाद ही सक्रिय होता है।',
      'ग्राम-परिवार सर्वेक्षण करने वाले स्वयंसेवकों को परिवारों की सहमति, गोपनीयता और निष्पक्ष आचरण का पालन करना अनिवार्य है।',
    ],
  },
  {
    id: 'employment',
    titleEn: 'Employment Portal & Employer Verification',
    titleHi: 'रोज़गार पोर्टल एवं नियोक्ता सत्यापन',
    paragraphsEn: [
      'Job vacancies submitted under Form 05 appear publicly only after Admin review. Neither Future Forge nor any representative charges registration fees for job applications—any request for payment must be reported immediately.',
    ],
    paragraphsHi: [
      'फॉर्म 05 के अंतर्गत नियोक्ताओं द्वारा भेजी गई रिक्तियाँ एडमिन समीक्षा के बाद ही पोर्टल पर प्रकाशित होती हैं। संस्था रोजगार के नाम पर कोई शुल्क नहीं लेती; ऐसी किसी भी मांग की सूचना तुरंत दें।',
    ],
  },
  {
    id: 'guest-content',
    titleEn: 'Guest Blog Submissions & Reader Comments',
    titleHi: 'अतिथि लेख एवं पाठक टिप्पणी नीति',
    paragraphsEn: [
      'Articles sent via Write for Future Forge and reader comments posted on blog articles undergo Editorial Review before publishing. Plagiarized, defamatory, hateful, or misleading submissions will be rejected.',
      'By submitting original articles, contributors grant Future Forge Foundation a non-exclusive license to publish and display the educational article with attribution.',
    ],
    paragraphsHi: [
      'अतिथि लेख एवं ब्लॉग टिप्पणियाँ संपादकीय समीक्षा के बाद ही प्रकाशित होती हैं। भ्रामक, आपत्तिजनक या नकल की गई सामग्री अस्वीकार कर दी जाएगी।',
    ],
  },
  {
    id: 'jurisdiction',
    titleEn: 'Updates & Governing Jurisdiction',
    titleHi: 'संशोधन एवं न्याय क्षेत्र',
    paragraphsEn: [
      'Future Forge Foundation reserves the right to refine platform features and policies as community initiatives expand. Any dispute arising out of website use shall be subject to courts having jurisdiction in Chhindwara, Madhya Pradesh.',
    ],
    paragraphsHi: [
      'संस्था समय-समय पर पोर्टल सुविधाओं व नियमों को अद्यतन कर सकती है। किसी भी विवाद की स्थिति में न्याय क्षेत्र छिंदवाड़ा, मध्य प्रदेश होगा।',
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalDocumentView
      icon={FileCheck2}
      titleEn="Terms & Conditions"
      titleHi="नियम एवं शर्तें"
      subtitleEn="Guidelines governing responsible use of Future Forge registration portals, volunteer survey tools, employment listings, and community blogs."
      subtitleHi="पंजीकरण पोर्टल, स्वयंसेवक सर्वेक्षण प्रणाली, रोजगार सूचनाओं और सामुदायिक ब्लॉग के उत्तरदायी उपयोग से संबंधित नियम।"
      effectiveDateEn="Effective Date: December 2026 | Future Forge Foundation"
      effectiveDateHi="प्रभावी तिथि: दिसंबर 2026 | फ्यूचर फोर्ज फाउंडेशन"
      sections={TERMS_SECTIONS}
    />
  );
}
