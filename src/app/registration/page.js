'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Headphones,
  Info,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  User,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';
import DynamicFormSections from '@/components/DynamicFormSections';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import RegistrationPasswordFields from '@/components/RegistrationPasswordFields';
import { REGISTRATION_FORMS_CONFIG, findFormConfig } from '@/data/registrationFormsConfig';
import { PORTAL_REGISTRATION_CATEGORIES } from '@/data/portalRegistrationCategories';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const INTERESTS = [
  { en: 'Education', hi: 'शिक्षा' },
  { en: 'Employment', hi: 'रोजगार' },
  { en: 'Skill Development', hi: 'कौशल विकास' },
  { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण' },
  { en: 'Entrepreneurship', hi: 'उद्यमिता' },
  { en: 'Volunteering', hi: 'स्वयंसेवा' },
  { en: 'Rural Development', hi: 'ग्रामीण विकास' },
  { en: 'Health Awareness', hi: 'स्वास्थ्य जागरूकता' },
  { en: 'Legal Awareness', hi: 'कानूनी जागरूकता' },
  { en: 'Government Schemes', hi: 'सरकारी योजनाएँ' },
  { en: 'Local Talent', hi: 'स्थानीय प्रतिभा' },
  { en: 'Youth Leadership', hi: 'युवा नेतृत्व' },
  { en: 'Other', hi: 'अन्य' },
];

const QUALIFICATIONS = [
  { value: 'Below 10th', en: 'Below 10th', hi: '10वीं से कम' },
  { value: '10th Pass', en: '10th Pass', hi: '10वीं उत्तीर्ण' },
  { value: '12th Pass', en: '12th Pass', hi: '12वीं उत्तीर्ण' },
  { value: 'ITI / Diploma', en: 'ITI / Diploma', hi: 'आईटीआई / डिप्लोमा' },
  { value: 'Graduate', en: 'Graduate', hi: 'स्नातक' },
  { value: 'Postgraduate', en: 'Postgraduate', hi: 'परास्नातक' },
  { value: 'Other', en: 'Other', hi: 'अन्य' },
];

const STATES = [
  { value: 'Andhra Pradesh', en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश' },
  { value: 'Arunachal Pradesh', en: 'Arunachal Pradesh', hi: 'अरुणाचल प्रदेश' },
  { value: 'Assam', en: 'Assam', hi: 'असम' },
  { value: 'Bihar', en: 'Bihar', hi: 'बिहार' },
  { value: 'Chhattisgarh', en: 'Chhattisgarh', hi: 'छत्तीसगढ़' },
  { value: 'Delhi', en: 'Delhi', hi: 'दिल्ली' },
  { value: 'Goa', en: 'Goa', hi: 'गोवा' },
  { value: 'Gujarat', en: 'Gujarat', hi: 'गुजरात' },
  { value: 'Haryana', en: 'Haryana', hi: 'हरियाणा' },
  { value: 'Himachal Pradesh', en: 'Himachal Pradesh', hi: 'हिमाचल प्रदेश' },
  { value: 'Jammu and Kashmir', en: 'Jammu and Kashmir', hi: 'जम्मू और कश्मीर' },
  { value: 'Jharkhand', en: 'Jharkhand', hi: 'झारखंड' },
  { value: 'Karnataka', en: 'Karnataka', hi: 'कर्नाटक' },
  { value: 'Kerala', en: 'Kerala', hi: 'केरल' },
  { value: 'Ladakh', en: 'Ladakh', hi: 'लद्दाख' },
  { value: 'Madhya Pradesh', en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
  { value: 'Maharashtra', en: 'Maharashtra', hi: 'महाराष्ट्र' },
  { value: 'Manipur', en: 'Manipur', hi: 'मणिपुर' },
  { value: 'Meghalaya', en: 'Meghalaya', hi: 'मेघालय' },
  { value: 'Mizoram', en: 'Mizoram', hi: 'मिज़ोरम' },
  { value: 'Nagaland', en: 'Nagaland', hi: 'नागालैंड' },
  { value: 'Odisha', en: 'Odisha', hi: 'ओडिशा' },
  { value: 'Puducherry', en: 'Puducherry', hi: 'पुदुचेरी' },
  { value: 'Punjab', en: 'Punjab', hi: 'पंजाब' },
  { value: 'Rajasthan', en: 'Rajasthan', hi: 'राजस्थान' },
  { value: 'Sikkim', en: 'Sikkim', hi: 'सिक्किम' },
  { value: 'Tamil Nadu', en: 'Tamil Nadu', hi: 'तमिलनाडु' },
  { value: 'Telangana', en: 'Telangana', hi: 'तेलंगाना' },
  { value: 'Tripura', en: 'Tripura', hi: 'त्रिपुरा' },
  { value: 'Uttar Pradesh', en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
  { value: 'Uttarakhand', en: 'Uttarakhand', hi: 'उत्तराखंड' },
  { value: 'West Bengal', en: 'West Bengal', hi: 'पश्चिम बंगाल' },
];

const INITIAL_FORM = {
  category: 'Volunteer Registration',
  fullName: '',
  gender: '',
  dateOfBirth: '',
  age: '',
  mobile: '',
  whatsappNumber: '',
  email: '',
  state: '',
  district: '',
  cityBlock: '',
  qualification: '',
  areasOfInterest: [],
  agreedToTerms: false,
};

const INITIAL_CUSTOM_FORM = {
  job: { numberOfVacancies: '1', employmentType: 'Full Time', experienceRequired: '0 - 2 Years' },
  support: { supporterType: 'Individual', preferredInitiative: 'Education & Learning Support', supportMode: 'Financial' },
  newsletter: { areaOfInterest: 'All Future Forge Updates' },
  contact: {},
};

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

const controlClass =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';

function ClipboardIllustration() {
  return (
    <svg
      viewBox="0 0 130 96"
      className="h-20 w-28 shrink-0 hidden sm:block"
      aria-hidden="true"
    >
      {/* Orange watercolor brush stroke behind clipboard */}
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
      {/* Tilted clipboard */}
      <g transform="translate(36 8) rotate(-8)">
        <rect x="0" y="6" width="54" height="70" rx="6" fill="#0B2C52" />
        <rect x="4" y="11" width="46" height="60" rx="3" fill="#FFFFFF" />
        <rect x="17" y="1" width="20" height="10" rx="3" fill="#64748B" />
        <circle cx="27" cy="4.5" r="2" fill="#E2E8F0" />
        {/* Checklist lines & green ticks */}
        <path d="M10,24 L13,27 L18,21" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="22.5" width="22" height="3" rx="1.5" fill="#94A3B8" />
        <path d="M10,37 L13,40 L18,34" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="35.5" width="22" height="3" rx="1.5" fill="#94A3B8" />
        <path d="M10,50 L13,53 L18,47" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="48.5" width="18" height="3" rx="1.5" fill="#94A3B8" />
        <rect x="10" y="60" width="28" height="3" rx="1.5" fill="#CBD5E1" />
      </g>
      {/* Angled navy & gold pen */}
      <g transform="translate(98 16) rotate(28)">
        <rect x="0" y="0" width="9" height="48" rx="3" fill="#1E3A8A" />
        <rect x="0" y="10" width="9" height="4" fill="#FACC15" />
        <polygon points="0,48 9,48 4.5,60" fill="#E2E8F0" />
        <polygon points="3,56 6,56 4.5,60" fill="#0F172A" />
      </g>
    </svg>
  );
}

function RegistrationQuerySync({ onSync }) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type') || '';
  const eventParam = searchParams.get('event') || '';

  useEffect(() => {
    onSync(typeParam, eventParam);
  }, [typeParam, eventParam, onSync]);

  return null;
}

export default function RegistrationPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';
  const formSectionRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [emailVerification, setEmailVerification] = useState(null);
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [details, setDetails] = useState({});
  const [attachments, setAttachments] = useState({});
  const [customForm, setCustomForm] = useState(INITIAL_CUSTOM_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [registrationId, setRegistrationId] = useState('');
  const [submittedLabel, setSubmittedLabel] = useState('');
  const [registeredVolunteer, setRegisteredVolunteer] = useState(null);
  const [ackReceipt, setAckReceipt] = useState(null);
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [error, setError] = useState('');
  const [policyModal, setPolicyModal] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);

  const [lookupOpen, setLookupOpen] = useState(false);
  const [lookupId, setLookupId] = useState('');
  const [lookupMobile, setLookupMobile] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupErr, setLookupErr] = useState('');

  const activeConfig = findFormConfig(form.category) || REGISTRATION_FORMS_CONFIG[0];
  const SidebarIcon = activeConfig.icon;
  const isCustomStandalone = ['custom_job', 'custom_support', 'custom_newsletter', 'custom_contact'].includes(
    activeConfig.identityMode
  );
  const createsPortalAccount = PORTAL_REGISTRATION_CATEGORIES.includes(activeConfig.value);

  useEffect(() => {
    setPassword('');
    setPasswordConfirmation('');
  }, [form.category]);

  const setDetailField = (key, value) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
  };

  const setAttachmentField = (key, value) => {
    setAttachments((prev) => ({ ...prev, [key]: value }));
  };

  const setCustomField = (bucket, key, value) => {
    if (key === 'email' || key === 'contactEmail') setEmailVerification(null);
    setCustomForm((prev) => ({
      ...prev,
      [bucket]: { ...(prev[bucket] || {}), [key]: value },
    }));
  };

  // Sync optional ?type= & ?event= query params from Home/Navbar/Footer/Media Centre links
  const handleQuerySync = useCallback((typeParam, eventParam) => {
    if (typeParam) {
      const match = findFormConfig(typeParam);
      if (match) {
        setForm((prev) => (prev.category === match.value ? prev : { ...prev, category: match.value }));
      }
    }
    if (eventParam) {
      setDetails((prev) => (prev.eventName === eventParam ? prev : { ...prev, eventName: eventParam }));
    }
    if (typeof window !== 'undefined') {
      const { hash } = window.location;
      if (hash === '#public-registration-form') {
        window.requestAnimationFrame(() => {
          formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else if (hash === '#registration-options') {
        window.requestAnimationFrame(() => {
          document.getElementById('registration-options')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }, []);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    if (name === 'email') setEmailVerification(null);
    const nextValue =
      name === 'mobile' || name === 'whatsappNumber'
        ? String(value || '').replace(/\D/g, '').slice(0, 10)
        : type === 'checkbox'
        ? checked
        : value;
    setForm((current) => ({
      ...current,
      [name]: nextValue,
    }));
  };

  const handleSelectOption = (optionValue) => {
    setEmailVerification(null);
    setForm((current) => ({ ...current, category: optionValue }));
    setDetails({});
    setAttachments({});
    setRegistrationId('');
    setSubmittedLabel('');
    setRegisteredVolunteer(null);
    setAckReceipt(null);
    setGuardianConsent(false);
    setError('');
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleInterest = (interest) => {
    setForm((current) => ({
      ...current,
      areasOfInterest: current.areasOfInterest.includes(interest)
        ? current.areasOfInterest.filter((item) => item !== interest)
        : [...current.areasOfInterest, interest],
    }));
  };

  const resetForm = () => {
    setEmailVerification(null);
    setPassword('');
    setPasswordConfirmation('');
    setForm((prev) => ({ ...INITIAL_FORM, category: prev.category || 'Volunteer Registration' }));
    setDetails({});
    setAttachments({});
    setCustomForm(INITIAL_CUSTOM_FORM);
    setRegistrationId('');
    setSubmittedLabel('');
    setRegisteredVolunteer(null);
    setAckReceipt(null);
    setGuardianConsent(false);
    setError('');
  };

  const handlePrintAcknowledgement = () => {
    if (!ackReceipt || typeof window === 'undefined') return;
    const w = window.open('', '_blank', 'width=720,height=640');
    if (!w) {
      window.print();
      return;
    }
    const safe = (v) => String(v || '').replace(/[<>&"]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[ch]));
    w.document.write(`<!doctype html><html><head><title>Registration Acknowledgement - ${safe(ackReceipt.id)}</title><style>body{font-family:system-ui,-apple-system,sans-serif;padding:32px;color:#0B2C52;line-height:1.5} .card{border:2px solid #0B2C52;border-radius:12px;padding:24px;max-width:600px;margin:auto} .head{border-bottom:2px solid #F26522;padding-bottom:12px;margin-bottom:16px} .id{display:inline-block;background:#FFF7ED;border:1px solid #FDBA74;color:#C2410C;padding:6px 12px;border-radius:6px;font-family:monospace;font-size:18px;font-weight:800} table{width:100%;border-collapse:collapse;margin-top:14px} td{padding:7px 4px;border-bottom:1px solid #E2E8F0;font-size:14px}</style></head><body><div class="card"><div class="head"><h2 style="margin:0">FUTURE FORGE FOUNDATION</h2><p style="margin:4px 0 0;color:#475569;font-size:13px">An Initiative by Shri Hariom Verma Ji — Registration Acknowledgement Receipt</p></div><p class="id">${safe(ackReceipt.id)}</p><table><tr><td><b>Form Category</b></td><td>${safe(ackReceipt.categoryLabel)}</td></tr><tr><td><b>Applicant / Entity</b></td><td>${safe(ackReceipt.fullName)}</td></tr><tr><td><b>Mobile</b></td><td>${safe(ackReceipt.mobile)}</td></tr><tr><td><b>Location</b></td><td>${safe(ackReceipt.location)}</td></tr><tr><td><b>Submitted On</b></td><td>${safe(ackReceipt.timestamp)}</td></tr></table><p style="margin-top:16px;font-size:12.5px;color:#334155">Our program team will review your application in the Central Admin Dashboard and connect you with relevant education, skill, employment, or community outreach updates.</p><p style="font-size:11px;color:#64748B;margin-top:16px">Ward 12, Chand Road, Chourai, Dist. Chhindwara (MP) | +91 62669 09267 | www.futureforge.in</p></div><script>window.onload=function(){window.print();}</script></body></html>`);
    w.document.close();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setRegistrationId('');
    setSubmittedLabel('');
    setRegisteredVolunteer(null);
    setAckReceipt(null);

    if (!form.agreedToTerms) {
      setError(bi('Please agree to the Terms & Privacy Policy.', 'कृपया नियम एवं गोपनीयता नीति से सहमत हों।'));
      return;
    }

    const cfg = findFormConfig(form.category);
    if (!cfg) {
      setError(bi('Please select a valid form category.', 'कृपया मान्य फॉर्म श्रेणी चुनें।'));
      return;
    }
    const emailByMode = {
      custom_job: customForm.job?.contactEmail || '',
      custom_support: customForm.support?.email || '',
      custom_newsletter: customForm.newsletter?.email || '',
      custom_contact: customForm.contact?.email || '',
    };
    const submittedEmail = String(emailByMode[cfg.identityMode] ?? form.email).trim().toLowerCase();
    if (!emailVerification || emailVerification.email !== submittedEmail) {
      setError(bi('Please verify your email before registering.', 'कृपया पंजीकरण से पहले अपना ईमेल सत्यापित करें।'));
      return;
    }
    if (PORTAL_REGISTRATION_CATEGORIES.includes(cfg.value) && (password.length < 6 || password.length > 128 || password !== passwordConfirmation)) {
      setError(bi('Please enter matching passwords of 6 to 128 characters.', 'कृपया 6 से 128 अक्षरों के समान पासवर्ड दर्ज करें।'));
      return;
    }
    if (cfg.formCode === 'FORM_02' && !guardianConsent) {
      setError(
        bi(
          'Please confirm Parent/Guardian consent declaration for student registration.',
          'कृपया विद्यार्थी पंजीकरण हेतु अभिभावक सहमति की पुष्टि करें।'
        )
      );
      return;
    }

    setSubmitting(true);
    try {
      let endpoint = `${API_BASE}${cfg.endpoint}`;
      let payload;

      if (cfg.identityMode === 'custom_job') {
        const j = customForm.job || {};
        payload = {
          ...j,
          numberOfVacancies: typeof j.numberOfVacancies === 'string' ? j.numberOfVacancies.trim() : j.numberOfVacancies,
          agreedToTerms: form.agreedToTerms,
        };
      } else if (cfg.identityMode === 'custom_support') {
        const s = customForm.support || {};
        payload = {
          ...s,
          supportCategory: s.preferredInitiative || 'Support Our Mission',
          amountInr: s.amountInr === '' || s.amountInr === undefined ? 0 : s.amountInr,
          agreedToTerms: form.agreedToTerms,
        };
      } else if (cfg.identityMode === 'custom_newsletter') {
        const nl = customForm.newsletter || {};
        payload = {
          ...nl,
          areaOfInterest: nl.areaOfInterest || 'All Future Forge Updates',
          subscriptionSource: 'form19',
          consent: form.agreedToTerms,
        };
      } else if (cfg.identityMode === 'custom_contact') {
        const c = customForm.contact || {};
        payload = { ...c, agreedToTerms: form.agreedToTerms };
      } else if (cfg.value === 'Volunteer Registration') {
        if (!form.state || !form.district.trim() || !form.cityBlock.trim()) {
          throw new Error(bi('Please fill in State, District, and City / Block.', 'कृपया राज्य, जिला और शहर / ब्लॉक भरें।'));
        }
        if (!form.areasOfInterest.length) {
          throw new Error(bi('Please select at least one Area of Interest.', 'कृपया कम से कम एक रुचि क्षेत्र चुनें।'));
        }
        payload = {
          ...form,
          availability: details.availability || '',
          profession: details.profession || '',
          socialWorkExperience: details.socialWorkExperience || '',
          preferredWorkLocation: details.preferredWorkLocation || '',
          skills: details.skills || '',
          whyJoin: details.whyJoin || '',
          details,
        };
      } else {
        if (!form.state || !form.district.trim() || !form.cityBlock.trim()) {
          throw new Error(bi('Please fill in State, District, and City / Block.', 'कृपया राज्य, जिला और शहर / ब्लॉक भरें।'));
        }
        if (cfg.needsInterestGroup && !form.areasOfInterest.length) {
          throw new Error(bi('Please select at least one Area of Interest.', 'कृपया कम से कम एक रुचि क्षेत्र चुनें।'));
        }
        const packedAttachments = [];
        Object.entries(attachments).forEach(([k, val]) => {
          const attMeta = (cfg.attachmentFields || []).find((a) => a.key === k);
          const lbl = attMeta?.labelEn || k;
          if (Array.isArray(val)) {
            val.forEach((f) => f?.fileId && packedAttachments.push({ label: lbl, fileId: f.fileId, fileName: f.fileName }));
          } else if (val?.fileId) {
            packedAttachments.push({ label: lbl, fileId: val.fileId, fileName: val.fileName });
          }
        });
        payload = {
          ...form,
          formCode: cfg.formCode,
          details: guardianConsent ? { ...details, guardianConsentConfirmed: true } : details,
          attachments: packedAttachments,
        };
      }

      if (PORTAL_REGISTRATION_CATEGORIES.includes(cfg.value)) payload.password = password;
      payload.emailVerificationToken = emailVerification.token;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.code === 'EMAIL_VERIFICATION_REQUIRED') {
          setEmailVerification(null);
          throw new Error(bi('Please verify your email before registering.', 'कृपया पंजीकरण से पहले अपना ईमेल सत्यापित करें।'));
        }
        if (response.status >= 500) setEmailVerification(null);
        if (response.status === 409 && result.volunteerId) {
          setLookupId(result.volunteerId);
          setLookupMobile(form.mobile);
          throw new Error(
            bi(
              `This mobile number is already registered for Volunteer ID ${result.volunteerId} (Status: ${result.status || 'Pending'}).`,
              `यह मोबाइल नंबर पहले से स्वयंसेवक आईडी ${result.volunteerId} के लिए पंजीकृत है (स्थिति: ${result.status || 'Pending'})।`
            )
          );
        }
        throw new Error(result.message || bi('Submission could not be completed.', 'सबमिट पूरा नहीं हो सका।'));
      }

      const confirmedId =
        result.volunteerId ||
        result.registrationId ||
        result.vacancyId ||
        result.pledgeId ||
        result.inquiryId ||
        (result.alreadySubscribed ? 'SUBSCRIBED-ACTIVE' : 'SUBSCRIBED-NEW');

      const submittedName =
        form.fullName ||
        customForm.support?.organizationOrName ||
        customForm.job?.employerName ||
        customForm.newsletter?.fullName ||
        customForm.contact?.fullName ||
        'Applicant';
      const submittedPhone =
        form.mobile ||
        customForm.support?.mobile ||
        customForm.job?.contactNumber ||
        customForm.newsletter?.whatsappNumber ||
        customForm.contact?.mobile ||
        '—';
      const submittedLoc =
        [form.cityBlock, form.district, form.state].filter(Boolean).join(', ') ||
        [customForm.contact?.cityVillage, customForm.contact?.district, customForm.contact?.state].filter(Boolean).join(', ') ||
        [customForm.support?.city, customForm.support?.state].filter(Boolean).join(', ') ||
        customForm.job?.jobLocation ||
        'India';

      setRegistrationId(confirmedId);
      setSubmittedLabel(bi(cfg.en, cfg.hi));
      setRegisteredVolunteer(result.volunteer || null);
      setAckReceipt({
        id: confirmedId,
        categoryLabel: `${cfg.formCode.replace('_', ' ')} — ${bi(cfg.en, cfg.hi)}`,
        fullName: submittedName,
        mobile: submittedPhone,
        location: submittedLoc,
        timestamp: new Date().toLocaleString('en-IN'),
      });
      if (result.volunteerId) {
        setLookupId(result.volunteerId);
        setLookupMobile(form.mobile);
      }
      setEmailVerification(null);
      setPassword('');
      setPasswordConfirmation('');
      setForm((prev) => ({ ...INITIAL_FORM, category: prev.category }));
      setDetails({});
      setAttachments({});
      setCustomForm(INITIAL_CUSTOM_FORM);
      setGuardianConsent(false);
    } catch (submitError) {
      setError(
        submitError.message ||
          bi('Unable to submit right now. Please try again.', 'अभी सबमिट नहीं हो सका। कृपया फिर प्रयास करें।')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleVolunteerLookup = async (e) => {
    e.preventDefault();
    setLookupErr('');
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const params = new URLSearchParams({
        volunteerId: lookupId.trim().toUpperCase(),
        mobile: lookupMobile.replace(/\D/g, '').slice(-10),
      });
      const res = await fetch(`${API_BASE}/api/volunteers/lookup?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || bi('No matching volunteer record found.', 'कोई मिलान रिकॉर्ड नहीं मिला।'));
      }
      setLookupResult(data.volunteer);
    } catch (err) {
      setLookupErr(err.message || bi('Unable to verify status right now.', 'अभी स्थिति की जाँच संभव नहीं है।'));
    } finally {
      setLookupLoading(false);
    }
  };

  const renderOptionCard = (option) => {
    const Icon = option.icon;
    const selected = form.category === option.value;
    return (
      <button
        type="button"
        key={option.value}
        aria-pressed={selected}
        onClick={() => handleSelectOption(option.value)}
        className={`ff-tint-card group relative flex min-h-[124px] flex-col items-center justify-center rounded-xl border px-3 pt-7 pb-7 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
          selected ? 'border-[#F26522] ring-2 ring-[#F26522]/30 shadow-md' : 'border-slate-200'
        }`}
        style={{ '--ff-card-tint': option.tint }}
      >
        <span
          className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-[9px] font-extrabold shadow-xs ${
            option.value === 'Volunteer Registration'
              ? 'bg-emerald-600 text-white'
              : 'bg-white/80 text-slate-600 border border-slate-200'
          }`}
        >
          {option.formCode.replace('_', ' ')}
        </span>
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-xs"
          style={{ border: `1.5px solid ${option.color}25` }}
        >
          <Icon className="h-6 w-6" strokeWidth={2.2} style={{ color: option.color }} />
        </div>
        <span
          className={`text-[12.5px] font-extrabold leading-snug text-[#0B2C52] px-1 ${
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
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Suspense fallback={null}>
        <RegistrationQuerySync onSync={handleQuerySync} />
      </Suspense>
      <HomeNavbar />

      <main>
        {/* 1. HERO BANNER — Clean Group Photo with Left Dark Navy Wash & Right Curved Checklist Card */}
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
              alt={bi('Future Forge Community Youth and Citizens', 'फ्यूचर फोर्ज समुदाय के युवा और नागरिक')}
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
            {/* Left Heading & Saffron Brush Bar */}
            <div className="max-w-[540px] px-5 py-7 sm:px-8 lg:pl-10 lg:pr-4 z-10">
              <h1
                className={`text-3xl sm:text-4xl lg:text-[42px] font-black leading-tight text-white drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('Registration', 'पंजीकरण')}
              </h1>
              <p
                className={`mt-2.5 text-sm sm:text-[15px] font-semibold leading-relaxed text-slate-100 max-w-[470px] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Join Future Forge and become part of a transformative initiative in education, skills, employment, entrepreneurship and social development.',
                  'फ्यूचर फोर्ज के साथ जुड़ें और शिक्षा, कौशल, रोज़गार, उद्यमिता और सामाजिक विकास की परिवर्तनकारी पहल का हिस्सा बनें।'
                )}
              </p>

              {/* Ragged Saffron Brush CTA Strip */}
              <div className="mt-4 inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-2 shadow-lg -rotate-[0.7deg] border border-orange-300/40">
                <span
                  className={`text-xs sm:text-[13.5px] font-extrabold tracking-wide text-white ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(
                    'Register • Connect • Learn • Work • Serve',
                    'पंजीकरण करें • जुड़ें • सीखें • काम करें • समाज के लिए योगदान दें'
                  )}
                </span>
              </div>
            </div>

            {/* Right Curved White Checklist Card */}
            <div className="hidden lg:flex relative z-10 self-stretch items-center">
              <div className="relative bg-white/95 text-[#0B2C52] pl-9 pr-7 py-5 rounded-l-[52px] shadow-2xl border-l-4 border-t border-b border-[#53A548] min-w-[275px]">
                {/* Green decorative edge stripe */}
                <div className="ff-tricolor-stripe absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b from-[#F26522] via-white to-[#16A34A]" />
                <ul className="space-y-3">
                  {[
                    { en: 'Opportunity for All', hi: 'सभी के लिए अवसर' },
                    { en: 'Skills & Employment', hi: 'कौशल और रोजगार' },
                    { en: 'Social Empowerment', hi: 'सामाजिक सशक्तिकरण' },
                    { en: 'Volunteering & Leadership', hi: 'स्वयंसेवा और नेतृत्व' },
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

        {/* 2. REGISTRATION OPTIONS — 20 Clickable Cards */}
        <section id="registration-options" className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 scroll-mt-20 lg:scroll-mt-24">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="hidden h-px flex-1 max-w-[140px] bg-slate-300 sm:block" />
            <Users className="h-5 w-5 shrink-0 text-[#0B2C52]" />
            <h2
              className={`text-center text-lg font-black text-[#0B2C52] sm:text-xl ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {bi('Registration Options', 'पंजीकरण के विकल्प')}
            </h2>
            <span className="hidden h-px flex-1 max-w-[140px] bg-slate-300 sm:block" />
          </div>
          <p className={`mb-4 text-center text-xs text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
            {bi(
              'Select the category that best suits your purpose to pre-fill the registration form below.',
              'नीचे दिया गया पंजीकरण फॉर्म भरने के लिए अपनी उपयुक्त श्रेणी चुनें।'
            )}
          </p>

          {/* 20 Interactive Form Cards (4 balanced rows of 5 cards on desktop) */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {REGISTRATION_FORMS_CONFIG.map(renderOptionCard)}
          </div>

          {/* 3. LEFT SIDEBAR (Online Registration) + RIGHT WIDE PUBLIC REGISTRATION FORM */}
          <div
            id="public-registration-form"
            ref={formSectionRef}
            className="mt-6 grid items-stretch gap-4 lg:grid-cols-[270px_minmax(0,1fr)] scroll-mt-24 lg:scroll-mt-32"
          >
            {/* Left Sidebar Panel */}
            <aside className="flex flex-col overflow-hidden rounded-xl bg-[#07294F] text-white shadow-md">
              <div className="relative h-[220px] sm:h-[240px] w-full shrink-0 overflow-hidden">
                <img
                  src={activeConfig.sidebarImage || '/assets/support-hero.jpg'}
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
                <SidebarIcon
                  className="pointer-events-none absolute right-2 top-8 h-20 w-20 text-white/10"
                  aria-hidden="true"
                />
                <div>
                  <h2
                    className={`text-[22px] font-black leading-tight text-[#FACC15] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Online Registration', 'ऑनलाइन पंजीकरण')}
                  </h2>
                  <p
                    className={`mt-2.5 text-[13px] font-semibold leading-relaxed text-slate-100 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi(
                      'Complete your registration in just a few minutes and benefit from Future Forge programs, opportunities and support services.',
                      'कुछ ही मिनटों में अपना पंजीकरण पूरा करें और फ्यूचर फोर्ज के कार्यक्रमों, अवसरों और सहायता सेवाओं का लाभ उठाएँ।'
                    )}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-4">
                  {[
                    { en: 'Simple & Secure Process', hi: 'सरल और सुरक्षित प्रक्रिया' },
                    { en: 'Free Registration for All', hi: 'सभी के लिए निःशुल्क पंजीकरण' },
                    { en: 'Multiple Ways to Get Involved', hi: 'विभिन्न भूमिकाओं में जुड़ने का अवसर' },
                    { en: 'Regular Updates & Opportunities', hi: 'समय-समय पर अपडेट और अवसर' },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-[12px] font-semibold">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#4ADE80] text-[#052E16]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={isHi ? 'font-devanagari' : ''}>{bi(item.en, item.hi)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Public Registration Form Card */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F26522] text-white shadow-sm">
                    <ClipboardList className="h-6 w-6" />
                  </span>
                  <div>
                    <h2
                      className={`text-lg font-black leading-tight text-[#0B2C52] sm:text-xl ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(activeConfig.en, activeConfig.hi)}
                    </h2>
                    <p
                      className={`mt-0.5 text-xs leading-relaxed text-slate-600 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(activeConfig.subtitleEn, activeConfig.subtitleHi)}
                    </p>
                  </div>
                </div>
                <ClipboardIllustration />
              </div>

              {registrationId && (
                <div
                  role="status"
                  className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div className={isHi ? 'font-devanagari' : ''}>
                      <p>
                        <strong>
                          {bi(
                            `${submittedLabel || 'Registration'} submitted successfully!`,
                            `${submittedLabel || 'पंजीकरण'} सफलतापूर्वक जमा हो गया!`
                          )}
                        </strong>{' '}
                        <span>
                          {bi('Reference ID:', 'संदर्भ आईडी:')}{' '}
                          <b className="font-mono text-emerald-950">{registrationId}</b>
                        </span>
                      </p>
                      {registeredVolunteer && (
                        <p className="mt-1 text-xs text-emerald-800">
                          {registeredVolunteer.fullName} &bull; {registeredVolunteer.cityBlock}, {registeredVolunteer.district} ({registeredVolunteer.state}) &bull;{' '}
                          {bi('Login Access:', 'लॉगिन अनुमति:')}{' '}
                          <strong>
                            {registeredVolunteer.loginApproved
                              ? bi('Approved', 'अनुमोदित')
                              : bi('Pending Admin Approval', 'एडमिन अनुमोदन लंबित')}
                          </strong>
                        </p>
                      )}
                      {registeredVolunteer && (
                        <p className="mt-1 text-xs text-emerald-700 font-semibold">
                          {bi(
                            'Once the Admin approves your account in the Admin Dashboard, you can sign in via the Login button.',
                            'एडमिन डैशबोर्ड से अनुमोदन के बाद आप लॉगिन बटन से अपना खाता खोल सकेंगे।'
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {ackReceipt && (
                      <button
                        type="button"
                        onClick={handlePrintAcknowledgement}
                        className="shrink-0 rounded-md border border-[#0B2C52] bg-[#0B2C52] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#14447A] transition"
                      >
                        {bi('Print Acknowledgement', 'पंजीकरण रसीद प्रिंट करें')}
                      </button>
                    )}
                    {registeredVolunteer && (
                      <button
                        type="button"
                        onClick={() => {
                          setLookupResult(null);
                          setLookupErr('');
                          setLookupOpen(true);
                        }}
                        className="shrink-0 rounded-md border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
                      >
                        {bi('Check Status', 'स्थिति जाँचें')}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                onReset={(event) => {
                  event.preventDefault();
                  resetForm();
                }}
                className="space-y-4"
              >
                <div>
                  <FieldLabel
                    label={bi('Select Form / Registration Type', 'फॉर्म / पंजीकरण प्रकार चुनें')}
                    htmlFor="category"
                    required
                    isHi={isHi}
                  />
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={(e) => handleSelectOption(e.target.value)}
                    required
                    className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                  >
                    {REGISTRATION_FORMS_CONFIG.map((item) => (
                      <option key={item.formCode} value={item.value}>
                        {item.formCode.replace('_', ' ')} — {bi(item.en, item.hi)}
                      </option>
                    ))}
                  </select>
                </div>

                {isCustomStandalone ? (
                  <DynamicFormSections
                    config={activeConfig}
                    details={details}
                    setDetailField={setDetailField}
                    attachments={attachments}
                    setAttachmentField={setAttachmentField}
                    customForm={customForm}
                    setCustomField={setCustomField}
                    emailVerification={emailVerification}
                    onEmailVerified={setEmailVerification}
                    statesList={STATES}
                    controlClass={controlClass}
                    apiBase={API_BASE}
                    isHi={isHi}
                    bi={bi}
                  />
                ) : (
                  <>
                    <div className="grid gap-5 md:grid-cols-2">
                      {/* Left Column: Registration Details */}
                      <div className="space-y-3">
                        <div
                          className={`flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <User className="h-4 w-4 text-[#0B2C52]" />
                          <span>{bi('Registration Details', 'पंजीकरण विवरण')}</span>
                        </div>

                        <div>
                          <FieldLabel
                            label={bi(
                              activeConfig.nameLabelEn || 'Full Name',
                              activeConfig.nameLabelHi || 'पूरा नाम'
                            )}
                            htmlFor="fullName"
                            required
                            isHi={isHi}
                          />
                          <input
                            id="fullName"
                            name="fullName"
                            autoComplete="name"
                            value={form.fullName}
                            onChange={updateField}
                            required
                            maxLength={160}
                            className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                            placeholder={bi('Enter your full name', 'अपना पूरा नाम लिखें')}
                          />
                        </div>

                        {activeConfig.identityMode !== 'none' && (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(activeConfig.identityMode === 'dob_gender' ||
                              activeConfig.identityMode === 'age_gender') && (
                              <div>
                                <FieldLabel label={bi('Gender', 'लिंग')} htmlFor="gender" required isHi={isHi} />
                                <select
                                  id="gender"
                                  name="gender"
                                  value={form.gender}
                                  onChange={updateField}
                                  required
                                  className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                                >
                                  <option value="">{bi('Select', 'चयन करें')}</option>
                                  <option value="Female">{bi('Female', 'महिला')}</option>
                                  <option value="Male">{bi('Male', 'पुरुष')}</option>
                                  <option value="Other">{bi('Other', 'अन्य')}</option>
                                  <option value="Prefer not to say">
                                    {bi('Prefer not to say', 'बताना नहीं चाहते')}
                                  </option>
                                </select>
                              </div>
                            )}

                            {activeConfig.identityMode === 'dob_gender' ? (
                              <div>
                                <FieldLabel
                                  label={bi('Date of Birth', 'जन्म तिथि')}
                                  htmlFor="dateOfBirth"
                                  required
                                  isHi={isHi}
                                />
                                <input
                                  id="dateOfBirth"
                                  name="dateOfBirth"
                                  type="date"
                                  max={new Date().toISOString().slice(0, 10)}
                                  value={form.dateOfBirth}
                                  onChange={updateField}
                                  required
                                  className={controlClass}
                                />
                              </div>
                            ) : (
                              <div>
                                <FieldLabel label={bi('Age (Years)', 'आयु (वर्ष)')} htmlFor="age" isHi={isHi} />
                                <input
                                  id="age"
                                  name="age"
                                  type="number"
                                  min={1}
                                  max={120}
                                  value={form.age}
                                  onChange={updateField}
                                  placeholder="e.g. 24"
                                  className={controlClass}
                                />
                              </div>
                            )}
                          </div>
                        )}

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <FieldLabel
                              label={bi('Mobile Number', 'मोबाइल नंबर')}
                              htmlFor="mobile"
                              required
                              isHi={isHi}
                            />
                            <div className="flex overflow-hidden rounded-md border border-slate-300 focus-within:border-[#0B2C52] focus-within:ring-2 focus-within:ring-[#0B2C52]/15">
                              <span className="border-r border-slate-200 bg-slate-50 px-2.5 py-2 text-[12px] font-bold text-slate-700">
                                +91
                              </span>
                              <input
                                id="mobile"
                                name="mobile"
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                pattern="[0-9]{10}"
                                maxLength={10}
                                value={form.mobile}
                                onChange={updateField}
                                required
                                className={`min-w-0 flex-1 px-2.5 py-2 text-[13px] outline-none ${
                                  isHi ? 'font-devanagari' : ''
                                }`}
                                placeholder={bi('10-digit mobile', '10 अंकों का नंबर')}
                              />
                            </div>
                          </div>

                          <div>
                            <FieldLabel
                              label={bi('WhatsApp Number', 'व्हाट्सएप नंबर')}
                              htmlFor="whatsappNumber"
                              isHi={isHi}
                            />
                            <input
                              id="whatsappNumber"
                              name="whatsappNumber"
                              type="tel"
                              inputMode="numeric"
                              maxLength={10}
                              value={form.whatsappNumber}
                              onChange={updateField}
                              className={controlClass}
                              placeholder={bi('Optional (10-digit)', 'वैकल्पिक (10 अंक)')}
                            />
                          </div>
                        </div>

                        <div>
                          <FieldLabel
                            label={bi('Email Address', 'ईमेल')}
                            htmlFor="email"
                            required
                            isHi={isHi}
                          />
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={form.email}
                            onChange={updateField}
                            maxLength={254}
                            className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                            placeholder={bi('Enter your email address', 'अपना ईमेल लिखें')}
                          />
                          <EmailOtpVerification email={form.email} apiBase={API_BASE} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
                        </div>
                        {createsPortalAccount && <RegistrationPasswordFields idPrefix="registration" password={password} confirmation={passwordConfirmation} onPasswordChange={setPassword} onConfirmationChange={setPasswordConfirmation} bi={bi} isHi={isHi} />}
                      </div>

                      {/* Right Column: Additional Information */}
                      <div className="space-y-3">
                        <div
                          className={`flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <Info className="h-4 w-4 text-[#0B2C52]" />
                          <span>{bi('Location & Qualification', 'स्थान और शैक्षणिक जानकारी')}</span>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <FieldLabel label={bi('State', 'राज्य')} htmlFor="state" required isHi={isHi} />
                            <select
                              id="state"
                              name="state"
                              value={form.state}
                              onChange={updateField}
                              required
                              className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                            >
                              <option value="">{bi('Select State', 'राज्य चुनें')}</option>
                              {STATES.map((item) => (
                                <option key={item.value} value={item.value}>
                                  {bi(item.en, item.hi)}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <FieldLabel label={bi('District', 'जिला')} htmlFor="district" required isHi={isHi} />
                            <input
                              id="district"
                              name="district"
                              value={form.district}
                              onChange={updateField}
                              required
                              maxLength={100}
                              className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                              placeholder={bi('Enter district', 'जिला लिखें')}
                            />
                          </div>
                        </div>

                        <div>
                          <FieldLabel
                            label={bi('City / Block / Village', 'शहर / ब्लॉक / ग्राम')}
                            htmlFor="cityBlock"
                            required
                            isHi={isHi}
                          />
                          <input
                            id="cityBlock"
                            name="cityBlock"
                            value={form.cityBlock}
                            onChange={updateField}
                            required
                            maxLength={120}
                            className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                            placeholder={bi('Enter city, block, or village', 'शहर / ब्लॉक / ग्राम लिखें')}
                          />
                        </div>

                        {!activeConfig.hideQualification && (
                        <div>
                          <FieldLabel
                            label={bi('Education Qualification', 'शैक्षणिक योग्यता')}
                            htmlFor="qualification"
                            isHi={isHi}
                          />
                          <select
                            id="qualification"
                            name="qualification"
                            value={form.qualification}
                            onChange={updateField}
                            className={`${controlClass} ${isHi ? 'font-devanagari' : ''}`}
                          >
                            <option value="">{bi('Select Qualification', 'योग्यता चुनें')}</option>
                            {QUALIFICATIONS.map((item) => (
                              <option key={item.value} value={item.value}>
                                {bi(item.en, item.hi)}
                              </option>
                            ))}
                          </select>
                        </div>
                        )}

                        {activeConfig.needsInterestGroup && (
                          <fieldset>
                            <legend
                              className={`mb-2 text-[12px] font-bold leading-tight text-[#0B2C52] ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi('Area of Interest (Select one or more)', 'रुचि क्षेत्र (एक या अधिक चुनें)')}
                              <span className="ml-1 text-rose-600" aria-hidden="true">
                                *
                              </span>
                            </legend>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-2 gap-y-2.5">
                              {INTERESTS.map(({ en, hi }) => (
                                <label
                                  key={en}
                                  className={`flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium leading-tight text-slate-700 ${
                                    isHi ? 'font-devanagari' : ''
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={form.areasOfInterest.includes(en)}
                                    onChange={() => toggleInterest(en)}
                                    className="h-3.5 w-3.5 shrink-0 accent-[#0B2C52]"
                                  />
                                  <span>{bi(en, hi)}</span>
                                </label>
                              ))}
                            </div>
                          </fieldset>
                        )}
                      </div>
                    </div>

                    <DynamicFormSections
                      config={activeConfig}
                      details={details}
                      setDetailField={setDetailField}
                      attachments={attachments}
                      setAttachmentField={setAttachmentField}
                      customForm={customForm}
                      setCustomField={setCustomField}
                      statesList={STATES}
                      controlClass={controlClass}
                      apiBase={API_BASE}
                      isHi={isHi}
                      bi={bi}
                    />
                  </>
                )}

                {/* Minor Guardian Consent & No-Aadhaar/Bank Privacy Safeguard Banner (Section 17 Scope) */}
                {(activeConfig.minorGuardianNotice) && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5">
                    <label className={`flex items-start gap-2 text-xs text-amber-950 cursor-pointer ${isHi ? 'font-devanagari' : ''}`}>
                      <input
                        type="checkbox"
                        checked={guardianConsent}
                        required={activeConfig.formCode === 'FORM_02'}
                        onChange={(e) => setGuardianConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B2C52]"
                      />
                      <span>
                        <strong>
                          {bi(
                            'Parent / Guardian Consent (For Minor Applicants Under 18):',
                            'अभिभावक की सहमति (18 वर्ष से कम आयु के आवेदकों हेतु):'
                          )}
                        </strong>{' '}
                        {bi(
                          'If the applicant is below 18 years of age, parent/guardian permission has been obtained before submitting details.',
                          'यदि विद्यार्थी / आवेदक की आयु 18 वर्ष से कम है, तो विवरण माता-पिता / अभिभावक की सहमति से दर्ज किया जा रहा है।'
                        )}
                      </span>
                    </label>
                  </div>
                )}

                <div className="rounded-md bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {bi(
                      'Privacy Safeguard: We never collect Aadhaar card numbers, PAN details, or bank account credentials on public forms.',
                      'डेटा सुरक्षा सूचना: संस्था किसी भी सार्वजनिक फॉर्म में आधार कार्ड नंबर, पैन या बैंक खाता विवरण नहीं माँगती।'
                    )}
                  </span>
                </div>

                {/* Terms & Privacy Policy Row */}
                <div className="flex flex-col gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <label
                    className={`flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-slate-700 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="agreedToTerms"
                      checked={form.agreedToTerms}
                      onChange={updateField}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B2C52]"
                    />
                    <span>
                      <strong>
                        {bi(
                          'I agree to the Terms & Privacy Policy of Future Forge.',
                          'मैं फ्यूचर फोर्ज के नियम एवं गोपनीयता नीति से सहमत हूँ।'
                        )}
                      </strong>
                      <span className="ml-1 text-rose-600">*</span>
                    </span>
                  </label>

                  <div
                    className={`flex flex-wrap gap-3 text-[11.5px] font-bold text-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setPolicyModal('terms')}
                      className="inline-flex items-center gap-1 hover:text-[#F26522] transition"
                    >
                      <ClipboardList className="h-4 w-4" />
                      {bi('Terms & Conditions', 'नियम व शर्तें')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPolicyModal('privacy')}
                      className="inline-flex items-center gap-1 hover:text-[#F26522] transition"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                      {bi('Privacy Policy', 'गोपनीयता नीति')}
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className={`rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#F26522] px-5 py-3 text-sm font-extrabold text-white shadow transition hover:bg-[#D95416] disabled:cursor-not-allowed disabled:opacity-60 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <Send className="h-4 w-4" />
                    {submitting
                      ? bi('Submitting...', 'जमा हो रहा है...')
                      : bi(activeConfig.submitEn || 'Register Now', activeConfig.submitHi || 'पंजीकरण करें')}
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
            </section>
          </div>

          {/* 4. WHAT HAPPENS AFTER REGISTRATION? 4-STEP HORIZONTAL PROCESS STRIP */}
          <div className="mt-5 rounded-xl border border-amber-200 bg-[#FFFDF7] px-3 py-3.5 shadow-sm">
            <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[auto_1fr]">
              {/* Left Yellow/Amber Brush Ribbon Badge */}
              <div className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#FACC15] to-[#FBBF24] px-4 py-2.5 text-center shadow-xs -rotate-[0.6deg]">
                <span
                  className={`text-xs sm:text-[13px] font-black text-[#0B2C52] sm:whitespace-nowrap ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {bi('What Happens After Registration?', 'पंजीकरण के बाद क्या होगा?')}
                </span>
              </div>

              {/* 4 Steps with Orange Chevrons */}
              <div className="grid grid-cols-1 items-center gap-y-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-1.5">
                {[
                  {
                    en: 'Registration Confirmation',
                    hi: 'पंजीकरण की पुष्टि',
                    Icon: CheckCircle2,
                    bg: 'bg-[#16A34A]',
                  },
                  {
                    en: 'Update via Email / SMS',
                    hi: 'ईमेल / SMS द्वारा जानकारी',
                    Icon: Mail,
                    bg: 'bg-[#F26522]',
                  },
                  {
                    en: 'Connect to Relevant Programs',
                    hi: 'उपयुक्त कार्यक्रम से जुड़ाव',
                    Icon: Users,
                    bg: 'bg-[#6D28D9]',
                  },
                  {
                    en: 'Access to Opportunities, Training & Support',
                    hi: 'अवसर, प्रशिक्षण और सहायता',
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

          {/* 5. NEED HELP? CONTACT STRIP */}
          <div className="mt-3 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700 shadow-sm sm:grid-cols-2 sm:divide-y-0 sm:gap-3 lg:grid-cols-4 lg:divide-x">
            <div className="flex items-center gap-2.5 py-1 lg:justify-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <Headphones className="h-4 w-4" />
              </span>
              <span className={`font-extrabold text-[#0B2C52] text-[13px] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Need Help?', 'सहायता चाहिए?')}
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
              href="mailto:register@futureforgefoundation.org"
              className="flex items-center gap-2.5 py-1 lg:pl-4 hover:text-[#F26522] transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <Mail className="h-4 w-4" />
              </span>
              <span className="font-bold text-[#0B2C52] break-all">
                register@futureforgefoundation.org
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                setSupportOpen((prev) => !prev);
              }}
              className="flex items-center gap-2.5 py-1 text-left lg:pl-4 hover:opacity-85 transition"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F26522]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className={`font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Live Support', 'लाइव सहायता')}
                </p>
                <p className={`text-[10.5px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Check volunteer status or ask help', 'स्वयंसेवक स्थिति जाँचें या सहायता लें')}
                </p>
              </div>
            </button>
          </div>

          {supportOpen && (
            <div
              className={`mt-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs text-[#0B2C52] flex flex-wrap items-center justify-between gap-2 ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              <span>
                {bi(
                  'Our facilitation desk responds within 24 hours. Call +91 62669 09267 or email register@futureforgefoundation.org.',
                  'हमारा सहायता डेस्क 24 घंटे के भीतर जवाब देता है। +91 62669 09267 पर कॉल करें या register@futureforgefoundation.org पर ईमेल करें।'
                )}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLookupResult(null);
                    setLookupErr('');
                    setLookupOpen(true);
                  }}
                  className="rounded-md bg-[#0B2C52] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#14447A] transition"
                >
                  {bi('Check Volunteer Status', 'स्वयंसेवक स्थिति जाँचें')}
                </button>
                <button
                  type="button"
                  onClick={() => setSupportOpen(false)}
                  className="font-bold text-slate-600 hover:text-slate-900"
                  aria-label={bi('Close notice', 'सूचना बंद करें')}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Policy Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-w-lg w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {policyModal === 'terms'
                  ? bi('Terms & Conditions', 'नियम एवं शर्तें')
                  : bi('Privacy Policy', 'गोपनीयता नीति')}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="p-1 text-slate-500 hover:text-slate-800"
                aria-label={bi('Close modal', 'बंद करें')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div
              className={`mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {policyModal === 'terms' ? (
                <>
                  <p>
                    {bi(
                      'Registration with Future Forge is completely free of cost across all citizen, student, job seeker, skill, and volunteer categories.',
                      'फ्यूचर फोर्ज में नागरिक, छात्र, रोजगार अभ्यर्थी, कौशल एवं स्वयंसेवक सहित सभी श्रेणियों का पंजीकरण पूर्णतः निःशुल्क है।'
                    )}
                  </p>
                  <p>
                    {bi(
                      'Applicants are requested to enter accurate contact and district details so program coordinators can share verified updates and opportunities.',
                      'आवेदकों से अनुरोध है कि वे सही संपर्क और जिले का विवरण दर्ज करें ताकि कार्यक्रम समन्वयक प्रमाणित अपडेट और अवसर साझा कर सकें।'
                    )}
                  </p>
                </>
              ) : (
                <>
                  <p>
                    {bi(
                      'Your personal contact information, qualification, and district data are used strictly to connect you with Future Forge training, employment, and welfare initiatives.',
                      'आपकी व्यक्तिगत संपर्क जानकारी, योग्यता और जिले का विवरण केवल आपको फ्यूचर फोर्ज  के प्रशिक्षण, रोजगार और जन-कल्याण कार्यक्रमों से जोड़ने के लिए उपयोग किया जाता है।'
                    )}
                  </p>
                  <p>
                    {bi(
                      'We never sell or rent applicant records to third-party advertisers.',
                      'हम आवेदकों के डेटा को किसी भी तीसरे पक्ष को कभी बेचते या किराए पर नहीं देते।'
                    )}
                  </p>
                </>
              )}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className={`px-4 py-2 rounded-lg bg-[#0B2C52] text-white text-xs font-bold hover:bg-[#14447A] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi('I Understand', 'मैं सहमत हूँ')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Volunteer Status Lookup Modal */}
      {lookupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-w-md w-full rounded-xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Check Volunteer Registration Status', 'स्वयंसेवक पंजीकरण स्थिति जाँचें')}
              </h3>
              <button
                type="button"
                onClick={() => setLookupOpen(false)}
                className="p-1 text-slate-500 hover:text-slate-800"
                aria-label={bi('Close modal', 'बंद करें')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleVolunteerLookup} className="mt-4 space-y-3 text-xs">
              <div>
                <FieldLabel
                  label={bi('Volunteer ID', 'स्वयंसेवक आईडी')}
                  htmlFor="lookup-volunteer-id"
                  required
                  isHi={isHi}
                />
                <input
                  id="lookup-volunteer-id"
                  type="text"
                  required
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="FFF-VOL-2026-0001"
                  className={controlClass}
                />
              </div>

              <div>
                <FieldLabel
                  label={bi('Registered Mobile Number', 'पंजीकृत मोबाइल नंबर')}
                  htmlFor="lookup-mobile"
                  required
                  isHi={isHi}
                />
                <input
                  id="lookup-mobile"
                  type="tel"
                  required
                  maxLength={10}
                  value={lookupMobile}
                  onChange={(e) => setLookupMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile"
                  className={controlClass}
                />
              </div>

              {lookupErr && (
                <p className="rounded-md bg-rose-50 border border-rose-200 px-3 py-2 text-rose-700 font-semibold">
                  {lookupErr}
                </p>
              )}

              {lookupResult && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 space-y-1 text-emerald-950">
                  <p className="font-mono font-bold text-[#0B2C52]">{lookupResult.volunteerId}</p>
                  <p className="font-bold">{lookupResult.fullName}</p>
                  <p>
                    {lookupResult.cityBlock}, {lookupResult.district}, {lookupResult.state}
                  </p>
                  <p>
                    {bi('Role:', 'भूमिका:')} <strong>{lookupResult.assignedRole}</strong> &bull;{' '}
                    {bi('Status:', 'स्थिति:')} <strong>{lookupResult.status}</strong>
                  </p>
                  <p>
                    {bi('Login Access:', 'लॉगिन अनुमति:')}{' '}
                    <strong>
                      {lookupResult.loginApproved
                        ? bi('Approved by Admin', 'एडमिन द्वारा अनुमोदित')
                        : lookupResult.loginApprovalStatus === 'Rejected'
                        ? bi('Rejected / Blocked', 'अस्वीकृत')
                        : bi('Pending Admin Approval', 'एडमिन अनुमोदन लंबित')}
                    </strong>
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setLookupOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold"
                >
                  {bi('Close', 'बंद करें')}
                </button>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold"
                >
                  {lookupLoading ? bi('Checking...', 'जाँच रहे हैं...') : bi('Check Status', 'स्थिति देखें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <HomeFooter />
    </div>
  );
}
