'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import LegalDocumentView from '@/components/LegalDocumentView';

const DISCLAIMER_SECTIONS = [
  {
    id: 'general-info',
    titleEn: 'Informational & Social Guidance Nature',
    titleHi: 'सूचनात्मक एवं सामाजिक मार्गदर्शन स्वरूप',
    paragraphsEn: [
      'Content published on Future Forge Foundation (including blog articles, career pathways, health tips, and legal literacy summaries) is prepared for public education and community awareness. It does not substitute licensed medical diagnosis or formal legal representation in court.',
    ],
    paragraphsHi: [
      'फ्यूचर फोर्ज की वेबसाइट पर प्रकाशित लेख, करियर मार्गदर्शन, स्वास्थ्य व कानूनी जागरूकता सामग्री केवल जन-जागरूकता के उद्देश्य से है। यह किसी पंजीकृत चिकित्सक की सलाह या न्यायालयीन विधिक प्रतिनिधित्व का विकल्प नहीं है।',
    ],
  },
  {
    id: 'employment-disclaimer',
    titleEn: 'Employment Portal Disclaimer (No Job Guarantee)',
    titleHi: 'रोज़गार पोर्टल अस्वीकरण (नौकरी की गारंटी नहीं)',
    paragraphsEn: [
      'Future Forge acts strictly as a facilitator connecting job seekers with employers and training centers. Final shortlisting, interview assessment, compensation, and employment terms remain the independent decision of participating employers based on candidate eligibility. Future Forge does not guarantee placement.',
    ],
    paragraphsHi: [
      'फ्यूचर फोर्ज केवल नौकरी खोजने वाले युवाओं और नियोक्ताओं के बीच संपर्क सेतु का कार्य करता है। अंतिम चयन, साक्षात्कार मूल्यांकन, वेतन व सेवा शर्तें संबंधित नियोक्ता की पात्रता व निर्णय पर निर्भर होती हैं। संस्था किसी नौकरी की गारंटी नहीं देती है।',
    ],
  },
  {
    id: 'schemes-disclaimer',
    titleEn: 'Government Schemes & External Links',
    titleHi: 'सरकारी योजनाओं एवं बाहरी लिंक संबंधी स्पष्टीकरण',
    paragraphsEn: [
      'Future Forge summarizes Central and State Government welfare programs purely to simplify citizen awareness. We are a non-governmental social initiative and NOT an official government department. Visitors should always verify latest eligibility criteria, application deadlines, and forms on respective official .gov.in portals.',
    ],
    paragraphsHi: [
      'केंद्र एवं राज्य सरकार की योजनाओं का विवरण यहाँ केवल नागरिकों की सुविधा और जागरूकता के लिए प्रस्तुत किया गया है। फ्यूचर फोर्ज कोई सरकारी विभाग नहीं है; आवेदन से पूर्व संबंधित आधिकारिक .gov.in पोर्टल पर अंतिम नियम अवश्य जाँच लें।',
    ],
  },
  {
    id: 'donations',
    titleEn: 'Support Pledges & Financial Contributions Notice',
    titleHi: 'सहयोग एवं आर्थिक योगदान संबंधी सूचना',
    paragraphsEn: [
      'Support enquiries submitted on the website indicate voluntary intent to assist foundation activities. Any formal contribution or institutional CSR partnership is coordinated directly with verified official channels accompanied by valid documentation and receipts.',
    ],
    paragraphsHi: [
      'वेबसाइट पर प्राप्त सहयोग अनुरोध केवल संवाद एवं समन्वय हेतु हैं। किसी भी संस्थागत या आर्थिक सहयोग की प्रक्रिया पूर्ण होने पर आधिकारिक चैनल व विधिवत रसीद के माध्यम से ही कार्य किया जाता है।',
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalDocumentView
      icon={AlertTriangle}
      titleEn="Disclaimer"
      titleHi="अस्वीकरण (Disclaimer)"
      subtitleEn="Important clarifications regarding employment facilitation, government scheme awareness summaries, external links, and community support pledges."
      subtitleHi="रोज़गार सहायता, सरकारी योजनाओं की जानकारी, स्वास्थ्य/कानूनी जागरूकता और सहयोग अनुरोधों से संबंधित महत्वपूर्ण स्पष्टीकरण।"
      effectiveDateEn="Effective Date: December 2026 | Future Forge Foundation"
      effectiveDateHi="प्रभावी तिथि: दिसंबर 2026 | फ्यूचर फोर्ज फाउंडेशन"
      sections={DISCLAIMER_SECTIONS}
    />
  );
}
