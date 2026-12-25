'use client';

import React from 'react';
import { Briefcase, Calendar, Heart, Mail, MessageSquare, Sparkles } from 'lucide-react';
import FileUploadField from '@/components/FileUploadField';
import EmailOtpVerification from '@/components/EmailOtpVerification';

export const JOB_CATEGORIES = [
  'Teaching & Education',
  'IT & Computer',
  'Sales & Marketing',
  'Banking & Finance',
  'Healthcare',
  'Manufacturing',
  'Retail & Hospitality',
  'Technical & Skilled Workforce',
  'Internship & Apprenticeship',
  'Other Job Opportunities',
];

export const NEWSLETTER_INTERESTS = [
  'Education & Scholarships',
  'Employment & Job Fairs',
  'Skill Development',
  'Women Empowerment',
  'Government Schemes',
  'Rural Development & Events',
  'All Future Forge Updates',
];

export const ENQUIRY_CATEGORIES = [
  'Education & Scholarships',
  'Employment & Placement',
  'Skill Training',
  'Women Empowerment',
  'Rural Development',
  'Partnership / CSR',
  'General Inquiry',
];

export const SUPPORT_INITIATIVES = [
  'Education & Learning Support',
  'Skill Development & Training',
  'Women Empowerment & SHGs',
  'Rural Development & Villages',
  'Health & Community Welfare',
  'Institutional & Corporate Collaboration',
];

export default function DynamicFormSections({
  config,
  details,
  setDetailField,
  attachments,
  setAttachmentField,
  customForm,
  setCustomField,
  emailVerification,
  onEmailVerified,
  statesList,
  controlClass,
  apiBase,
  isHi,
  bi,
}) {
  if (!config) return null;

  const toggleDetailCheckboxGroup = (fieldName, optionVal) => {
    const current = Array.isArray(details[fieldName]) ? details[fieldName] : [];
    const next = current.includes(optionVal)
      ? current.filter((v) => v !== optionVal)
      : [...current, optionVal];
    setDetailField(fieldName, next);
  };

  if (config.identityMode === 'custom_job') {
    const job = customForm.job || {};
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52]">
          <Briefcase className="h-4 w-4 text-[#0B2C52]" />
          <span className={isHi ? 'font-devanagari' : ''}>
            {bi('FORM 05 — Job Vacancy Posting Details', 'फॉर्म 05 — नौकरी रिक्ति विवरण')}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Registered Employer Name *', 'नियोक्ता / कंपनी का नाम *')}
            </label>
            <input
              type="text"
              required
              value={job.employerName || ''}
              onChange={(e) => setCustomField('job', 'employerName', e.target.value)}
              className={controlClass}
              placeholder={bi('e.g. Satpura Agro Industries', 'उदा. सतपुड़ा एग्रो इंडस्ट्रीज')}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Job Title *', 'नौकरी का पद *')}
            </label>
            <input
              type="text"
              required
              value={job.jobTitle || ''}
              onChange={(e) => setCustomField('job', 'jobTitle', e.target.value)}
              className={controlClass}
              placeholder={bi('e.g. Field Coordinator / Technician', 'उदा. फील्ड कोऑर्डिनेटर / तकनीशियन')}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Job Category *', 'नौकरी श्रेणी *')}
            </label>
            <select
              required
              value={job.jobCategory || ''}
              onChange={(e) => setCustomField('job', 'jobCategory', e.target.value)}
              className={controlClass}
            >
              <option value="">{bi('Select Category', 'श्रेणी चुनें')}</option>
              {JOB_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
                {bi('Vacancies *', 'रिक्तियाँ *')}
              </label>
              <input
                type="number"
                required
                min={1}
                max={5000}
                step={1}
                value={job.numberOfVacancies ?? ''}
                onChange={(e) => setCustomField('job', 'numberOfVacancies', e.target.value)}
                className={controlClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
                {bi('Employment Type', 'रोजगार प्रकार')}
              </label>
              <select
                value={job.employmentType || 'Full Time'}
                onChange={(e) => setCustomField('job', 'employmentType', e.target.value)}
                className={controlClass}
              >
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Apprenticeship">Apprenticeship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Job Location *', 'कार्य स्थान *')}
            </label>
            <input
              type="text"
              required
              value={job.jobLocation || ''}
              onChange={(e) => setCustomField('job', 'jobLocation', e.target.value)}
              className={controlClass}
              placeholder={bi('District / City / State', 'जिला / शहर / राज्य')}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Required Qualification', 'आवश्यक योग्यता')}
            </label>
            <input
              type="text"
              value={job.requiredQualification || ''}
              onChange={(e) => setCustomField('job', 'requiredQualification', e.target.value)}
              className={controlClass}
              placeholder={bi('e.g. 12th Pass / ITI / Graduate', 'उदा. 12वीं पास / आईटीआई / स्नातक')}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Required Skills', 'आवश्यक कौशल')}
            </label>
            <input
              type="text"
              value={job.requiredSkills || ''}
              onChange={(e) => setCustomField('job', 'requiredSkills', e.target.value)}
              className={controlClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Experience Required', 'आवश्यक अनुभव')}
            </label>
            <input
              type="text"
              value={job.experienceRequired || ''}
              onChange={(e) => setCustomField('job', 'experienceRequired', e.target.value)}
              className={controlClass}
              placeholder="e.g. 0 - 2 Years"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Salary Range', 'वेतन सीमा')}
            </label>
            <input
              type="text"
              value={job.salaryRange || ''}
              onChange={(e) => setCustomField('job', 'salaryRange', e.target.value)}
              className={controlClass}
              placeholder="e.g. ₹14,000 - ₹20,000 / month"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Application Deadline', 'आवेदन अंतिम तिथि')}
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={job.applicationDeadline || ''}
                onChange={(e) => setCustomField('job', 'applicationDeadline', e.target.value)}
                className={`${controlClass} pl-8`}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Contact Number *', 'संपर्क मोबाइल नंबर *')}
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={job.contactNumber || ''}
              onChange={(e) =>
                setCustomField('job', 'contactNumber', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              className={controlClass}
              placeholder="10-digit mobile number"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Contact Email *', 'संपर्क ईमेल *')}
            </label>
            <input
              type="email"
              required
              value={job.contactEmail || ''}
              onChange={(e) => setCustomField('job', 'contactEmail', e.target.value)}
              className={controlClass}
              placeholder="hr@company.com"
            />
            <EmailOtpVerification email={job.contactEmail} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={onEmailVerified} bi={bi} isHi={isHi} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Application Process', 'आवेदन प्रक्रिया')}
            </label>
            <input
              type="text"
              value={job.applicationProcess || ''}
              onChange={(e) => setCustomField('job', 'applicationProcess', e.target.value)}
              className={controlClass}
              placeholder={bi('e.g. Apply via Future Forge Portal & Interview', 'उदा. पोर्टल आवेदन एवं साक्षात्कार')}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Job Description *', 'नौकरी का विवरण *')}
            </label>
            <textarea
              rows={3}
              required
              value={job.description || ''}
              onChange={(e) => setCustomField('job', 'description', e.target.value)}
              className={controlClass}
              placeholder={bi('Describe responsibilities and eligibility...', 'कार्य जिम्मेदारियाँ एवं पात्रता लिखें...')}
            />
          </div>
        </div>
      </div>
    );
  }

  if (config.identityMode === 'custom_support') {
    const sup = customForm.support || {};
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52]">
          <Heart className="h-4 w-4 text-[#E11D48]" />
          <span className={isHi ? 'font-devanagari' : ''}>
            {bi('FORM 17 — Support & Donation Enquiry', 'फॉर्म 17 — सहयोग एवं दान पूछताछ विवरण')}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Full Name / Organisation Name *', 'पूरा नाम / संस्था का नाम *')}
            </label>
            <input
              type="text"
              required
              value={sup.organizationOrName || ''}
              onChange={(e) => setCustomField('support', 'organizationOrName', e.target.value)}
              className={controlClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Mobile Number *', 'मोबाइल नंबर *')}
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={sup.mobile || ''}
              onChange={(e) =>
                setCustomField('support', 'mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              className={controlClass}
              placeholder="10-digit mobile number"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Email Address *', 'ईमेल पता *')}
            </label>
            <input
              type="email"
              required
              value={sup.email || ''}
              onChange={(e) => setCustomField('support', 'email', e.target.value)}
              className={controlClass}
            />
            <EmailOtpVerification email={sup.email} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={onEmailVerified} bi={bi} isHi={isHi} />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
                {bi('State', 'राज्य')}
              </label>
              <select
                value={sup.state || ''}
                onChange={(e) => setCustomField('support', 'state', e.target.value)}
                className={controlClass}
              >
                <option value="">{bi('Select State', 'राज्य चुनें')}</option>
                {statesList.map((s) => (
                  <option key={s.value} value={s.value}>{bi(s.en, s.hi)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
                {bi('City', 'शहर')}
              </label>
              <input
                type="text"
                value={sup.city || ''}
                onChange={(e) => setCustomField('support', 'city', e.target.value)}
                className={controlClass}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Individual / Corporate Support', 'व्यक्तिगत / कॉर्पोरेट सहयोग')}
            </label>
            <select
              value={sup.supporterType || 'Individual'}
              onChange={(e) => setCustomField('support', 'supporterType', e.target.value)}
              className={controlClass}
            >
              <option value="Individual">{bi('Individual', 'व्यक्तिगत')}</option>
              <option value="Corporate">{bi('Corporate / CSR', 'कॉर्पोरेट / CSR')}</option>
              <option value="Institution">{bi('Institution', 'संस्था')}</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Preferred Initiative', 'पसंदीदा अभियान')}
            </label>
            <select
              value={sup.preferredInitiative || SUPPORT_INITIATIVES[0]}
              onChange={(e) => setCustomField('support', 'preferredInitiative', e.target.value)}
              className={controlClass}
            >
              {SUPPORT_INITIATIVES.map((init) => (
                <option key={init} value={init}>{init}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Financial / Non-Financial Support', 'वित्तीय / गैर-वित्तीय सहयोग')}
            </label>
            <select
              value={sup.supportMode || 'Financial'}
              onChange={(e) => setCustomField('support', 'supportMode', e.target.value)}
              className={controlClass}
            >
              <option value="Financial">{bi('Financial Contribution', 'वित्तीय योगदान')}</option>
              <option value="Non-Financial">{bi('Non-Financial / Time & Mentorship', 'गैर-वित्तीय / समय एवं मार्गदर्शन')}</option>
              <option value="Resource / In-Kind">{bi('Resource / Equipment Support', 'संसाधन / उपकरण सहयोग')}</option>
              <option value="CSR / Institutional">{bi('CSR Partnership', 'CSR साझेदारी')}</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Proposed Amount (INR) — Optional', 'प्रस्तावित राशि (₹) — वैकल्पिक')}
            </label>
            <input
              type="number"
              min="0"
              max="100000000"
              step="1"
              value={sup.amountInr ?? ''}
              onChange={(e) => setCustomField('support', 'amountInr', e.target.value)}
              className={controlClass}
              placeholder="e.g. 5000"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Proposed Contribution / Additional Message', 'प्रस्तावित सहयोग / अतिरिक्त संदेश')}
            </label>
            <textarea
              rows={2}
              value={sup.proposedContribution || ''}
              onChange={(e) => setCustomField('support', 'proposedContribution', e.target.value)}
              className={controlClass}
              placeholder={bi('Describe how you wish to support Future Forge...', 'आप किस प्रकार सहयोग करना चाहते हैं...')}
            />
          </div>
        </div>
      </div>
    );
  }

  if (config.identityMode === 'custom_newsletter') {
    const nl = customForm.newsletter || {};
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52]">
          <Mail className="h-4 w-4 text-[#0284C7]" />
          <span className={isHi ? 'font-devanagari' : ''}>
            {bi('FORM 19 — Newsletter Subscription', 'फॉर्म 19 — न्यूज़लेटर सदस्यता')}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Full Name *', 'पूरा नाम *')}
            </label>
            <input
              type="text"
              required
              value={nl.fullName || ''}
              onChange={(e) => setCustomField('newsletter', 'fullName', e.target.value)}
              className={controlClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Email Address *', 'ईमेल पता *')}
            </label>
            <input
              type="email"
              required
              value={nl.email || ''}
              onChange={(e) => setCustomField('newsletter', 'email', e.target.value)}
              className={controlClass}
            />
            <EmailOtpVerification email={nl.email} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={onEmailVerified} bi={bi} isHi={isHi} />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('WhatsApp Number (Optional)', 'व्हाट्सएप नंबर (वैकल्पिक)')}
            </label>
            <input
              type="tel"
              maxLength={10}
              value={nl.whatsappNumber || ''}
              onChange={(e) =>
                setCustomField('newsletter', 'whatsappNumber', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              className={controlClass}
              placeholder="10-digit WhatsApp number"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Area of Interest', 'रुचि का विषय')}
            </label>
            <select
              value={nl.areaOfInterest || 'All Future Forge Updates'}
              onChange={(e) => setCustomField('newsletter', 'areaOfInterest', e.target.value)}
              className={controlClass}
            >
              {NEWSLETTER_INTERESTS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  }

  if (config.identityMode === 'custom_contact') {
    const cnt = customForm.contact || {};
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-md bg-[#E1EFFB] px-3 py-2 text-xs font-extrabold text-[#0B2C52]">
          <MessageSquare className="h-4 w-4 text-[#0B2C52]" />
          <span className={isHi ? 'font-devanagari' : ''}>
            {bi('FORM 20 — General Contact & Enquiry', 'फॉर्म 20 — संपर्क एवं सामान्य पूछताछ')}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Full Name *', 'पूरा नाम *')}
            </label>
            <input
              type="text"
              required
              value={cnt.fullName || ''}
              onChange={(e) => setCustomField('contact', 'fullName', e.target.value)}
              className={controlClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Mobile Number *', 'मोबाइल नंबर *')}
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={cnt.mobile || ''}
              onChange={(e) =>
                setCustomField('contact', 'mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              className={controlClass}
              placeholder="10-digit mobile number"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Email Address *', 'ईमेल पता *')}
            </label>
            <input
              type="email"
              required
              value={cnt.email || ''}
              onChange={(e) => setCustomField('contact', 'email', e.target.value)}
              className={controlClass}
            />
            <EmailOtpVerification email={cnt.email} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={onEmailVerified} bi={bi} isHi={isHi} />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Enquiry Category *', 'पूछताछ श्रेणी *')}
            </label>
            <select
              required
              value={cnt.enquiryCategory || ''}
              onChange={(e) => setCustomField('contact', 'enquiryCategory', e.target.value)}
              className={controlClass}
            >
              <option value="">{bi('Select Category', 'श्रेणी चुनें')}</option>
              {ENQUIRY_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('State', 'राज्य')}
            </label>
            <select
              value={cnt.state || ''}
              onChange={(e) => setCustomField('contact', 'state', e.target.value)}
              className={controlClass}
            >
              <option value="">{bi('Select State', 'राज्य चुनें')}</option>
              {statesList.map((s) => (
                <option key={s.value} value={s.value}>{bi(s.en, s.hi)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('District', 'जिला')}
            </label>
            <input
              type="text"
              value={cnt.district || ''}
              onChange={(e) => setCustomField('contact', 'district', e.target.value)}
              className={controlClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Village / City', 'गाँव / शहर')}
            </label>
            <input
              type="text"
              value={cnt.cityVillage || ''}
              onChange={(e) => setCustomField('contact', 'cityVillage', e.target.value)}
              className={controlClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Subject', 'विषय')}
            </label>
            <input
              type="text"
              value={cnt.subject || ''}
              onChange={(e) => setCustomField('contact', 'subject', e.target.value)}
              className={controlClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[12px] font-bold text-[#0B2C52]">
              {bi('Your Message *', 'आपका संदेश *')}
            </label>
            <textarea
              rows={3}
              required
              value={cnt.message || ''}
              onChange={(e) => setCustomField('contact', 'message', e.target.value)}
              className={controlClass}
            />
          </div>
          <div className="sm:col-span-2">
            <FileUploadField
              label={bi('Attach Document / Image (Optional)', 'दस्तावेज़ / फ़ोटो संलग्न करें (वैकल्पिक)')}
              apiBase={apiBase}
              category="contact-attachment"
              value={cnt.attachment || null}
              onChange={(file) => setCustomField('contact', 'attachment', file)}
              isHi={isHi}
              bi={bi}
            />
          </div>
        </div>
      </div>
    );
  }

  // Category-specific extraFields + attachmentFields for standard Forms 01-04, 06-16, 18
  const hasExtras =
    (config.extraFields && config.extraFields.length > 0) ||
    (config.attachmentFields && config.attachmentFields.length > 0);
  if (!hasExtras) return null;

  return (
    <div className="space-y-3 border-t border-slate-100 pt-4">
      <div className="flex items-center gap-2 rounded-md bg-[#FFF7ED] border border-orange-200 px-3 py-2 text-xs font-extrabold text-[#0B2C52]">
        <Sparkles className="h-4 w-4 text-[#F26522]" />
        <span className={isHi ? 'font-devanagari' : ''}>
          {bi(`${config.en} — Specific Details`, `${config.hi} — विशेष विवरण`)}
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {(config.extraFields || []).map((field) => {
          const val = details[field.name] ?? '';
          const spanCls = field.fullWidth ? 'sm:col-span-2' : '';

          if (field.type === 'checkbox_group') {
            const selectedArr = Array.isArray(details[field.name]) ? details[field.name] : [];
            return (
              <div key={field.name} className={spanCls}>
                <p className={`mb-1.5 text-[12px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(field.en, field.hi)}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(field.options || []).map((opt) => (
                    <label key={opt} className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedArr.includes(opt)}
                        onChange={() => toggleDetailCheckboxGroup(field.name, opt)}
                        className="h-3.5 w-3.5 accent-[#0B2C52]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          }

          if (field.type === 'select') {
            return (
              <div key={field.name} className={spanCls}>
                <label className={`mb-1 block text-[12px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(field.en, field.hi)}
                  {field.required && <span className="ml-1 text-rose-600">*</span>}
                </label>
                <select
                  required={Boolean(field.required)}
                  value={val}
                  onChange={(e) => setDetailField(field.name, e.target.value)}
                  className={controlClass}
                >
                  <option value="">{bi('Select', 'चयन करें')}</option>
                  {(field.options || []).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === 'textarea') {
            return (
              <div key={field.name} className={spanCls}>
                <label className={`mb-1 block text-[12px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(field.en, field.hi)}
                  {field.required && <span className="ml-1 text-rose-600">*</span>}
                </label>
                <textarea
                  rows={2}
                  required={Boolean(field.required)}
                  value={val}
                  onChange={(e) => setDetailField(field.name, e.target.value)}
                  className={controlClass}
                />
              </div>
            );
          }

          return (
            <div key={field.name} className={spanCls}>
              <label className={`mb-1 block text-[12px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi(field.en, field.hi)}
                {field.required && <span className="ml-1 text-rose-600">*</span>}
              </label>
              <input
                type={field.type || 'text'}
                required={Boolean(field.required)}
                value={val}
                onChange={(e) => setDetailField(field.name, e.target.value)}
                placeholder={field.placeholderEn ? bi(field.placeholderEn, field.placeholderHi || field.placeholderEn) : ''}
                className={controlClass}
              />
            </div>
          );
        })}

        {(config.attachmentFields || []).map((att) => (
          <div key={att.key} className="sm:col-span-2">
            <FileUploadField
              label={bi(att.labelEn, att.labelHi)}
              accept={att.accept}
              apiBase={apiBase}
              category={att.category}
              multiple={Boolean(att.multiple)}
              value={attachments[att.key] ?? (att.multiple ? [] : null)}
              onChange={(val) => setAttachmentField(att.key, val)}
              isHi={isHi}
              bi={bi}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
