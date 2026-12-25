'use client';

import React, { useEffect, useState } from 'react';
import { Briefcase, Building2, CheckCircle2, Phone, User, X } from 'lucide-react';
import FileUploadField from '@/components/FileUploadField';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import RegistrationPasswordFields from '@/components/RegistrationPasswordFields';
import { JOB_CATEGORIES } from '@/components/DynamicFormSections';

const INITIAL_JOB_SEEKER = {
  fullName: '',
  gender: '',
  dateOfBirth: '',
  mobile: '',
  whatsappNumber: '',
  email: '',
  state: '',
  district: '',
  cityBlock: '',
  qualification: '',
  technicalQualification: '',
  employmentStatus: 'Unemployed',
  skills: '',
  workExperience: '',
  previousCompany: '',
  preferredJobCategory: JOB_CATEGORIES[0],
  preferredJobLocation: '',
  expectedSalary: '',
  willingToRelocate: 'Yes',
  interestedInTraining: 'Yes',
  interestedInInternship: 'No',
  agreedToTerms: false,
};

const INITIAL_EMPLOYER = {
  companyName: '',
  industryType: '',
  companyWebsite: '',
  fullName: '',
  designation: '',
  mobile: '',
  whatsappNumber: '',
  email: '',
  companyAddress: '',
  state: '',
  district: '',
  natureOfBusiness: '',
  recruitmentRequirement: '',
  numberOfVacancies: '1',
  partnershipInterest: 'Hiring Only',
  registrationDetails: '',
  agreedToTerms: false,
};

const INITIAL_VACANCY = {
  employerName: '',
  jobTitle: '',
  jobCategory: JOB_CATEGORIES[0],
  numberOfVacancies: '1',
  employmentType: 'Full Time',
  jobLocation: '',
  requiredQualification: '',
  requiredSkills: '',
  experienceRequired: '0 - 2 Years',
  salaryRange: '',
  applicationDeadline: '',
  applicationProcess: '',
  contactEmail: '',
  contactNumber: '',
  description: '',
  agreedToTerms: false,
};

const inpCls =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';

export default function EmploymentApplyModal({ modal, onClose, apiBase, isHi, bi }) {
  const kind = modal?.kind || 'job_seeker';
  const [seeker, setSeeker] = useState(INITIAL_JOB_SEEKER);
  const [resumeFile, setResumeFile] = useState(null);
  const [employer, setEmployer] = useState(INITIAL_EMPLOYER);
  const [vacancy, setVacancy] = useState(INITIAL_VACANCY);
  const [emailVerification, setEmailVerification] = useState(null);
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    setPassword('');
    setPasswordConfirmation('');
  }, [modal, kind]);

  if (!modal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErr('');
    setRefId('');

    try {
      const email = (kind === 'vacancy' ? vacancy.contactEmail : kind === 'employer' ? employer.email : seeker.email).trim().toLowerCase();
      if (!emailVerification || emailVerification.email !== email) {
        throw new Error(bi('Please verify your email before registering.', 'कृपया पंजीकरण से पहले अपना ईमेल सत्यापित करें।'));
      }
      if (kind !== 'vacancy' && (password.length < 6 || password.length > 128 || password !== passwordConfirmation)) {
        throw new Error(bi('Please enter matching passwords of 6 to 128 characters.', 'कृपया 6 से 128 अक्षरों के समान पासवर्ड दर्ज करें।'));
      }
      let endpoint = `${apiBase}/api/registrations`;
      let payload;

      if (kind === 'vacancy') {
        endpoint = `${apiBase}/api/job-vacancies`;
        payload = {
          ...vacancy,
          numberOfVacancies:
            typeof vacancy.numberOfVacancies === 'string'
              ? vacancy.numberOfVacancies.trim()
              : vacancy.numberOfVacancies,
        };
      } else if (kind === 'employer') {
        payload = {
          formCode: 'FORM_04',
          category: 'Employer Registration',
          fullName: employer.fullName,
          mobile: employer.mobile,
          whatsappNumber: employer.whatsappNumber,
          email: employer.email,
          state: employer.state,
          district: employer.district,
          cityBlock: employer.companyAddress || employer.district,
          areasOfInterest: ['Employment'],
          details: {
            companyName: employer.companyName,
            industryType: employer.industryType,
            companyWebsite: employer.companyWebsite,
            designation: employer.designation,
            companyAddress: employer.companyAddress,
            natureOfBusiness: employer.natureOfBusiness,
            recruitmentRequirement: employer.recruitmentRequirement,
            numberOfVacancies: employer.numberOfVacancies,
            partnershipInterest: employer.partnershipInterest,
            registrationDetails: employer.registrationDetails,
          },
          agreedToTerms: employer.agreedToTerms,
        };
      } else {
        payload = {
          formCode: 'FORM_03',
          category: 'Job Seeker Registration',
          fullName: seeker.fullName,
          gender: seeker.gender,
          dateOfBirth: seeker.dateOfBirth,
          mobile: seeker.mobile,
          whatsappNumber: seeker.whatsappNumber,
          email: seeker.email,
          state: seeker.state,
          district: seeker.district,
          cityBlock: seeker.cityBlock || seeker.district,
          qualification: seeker.qualification,
          areasOfInterest: ['Employment', 'Skill Development'],
          details: {
            appliedFor: modal.categoryValue || seeker.preferredJobCategory || 'General Job Seeker',
            technicalQualification: seeker.technicalQualification,
            employmentStatus: seeker.employmentStatus,
            skills: seeker.skills,
            workExperience: seeker.workExperience,
            previousCompany: seeker.previousCompany,
            preferredJobCategory: seeker.preferredJobCategory,
            preferredJobLocation: seeker.preferredJobLocation,
            expectedSalary: seeker.expectedSalary,
            willingToRelocate: seeker.willingToRelocate,
            interestedInTraining: seeker.interestedInTraining,
            interestedInInternship: seeker.interestedInInternship,
          },
          attachments: resumeFile
            ? [{ label: 'Resume', fileId: resumeFile.fileId, fileName: resumeFile.fileName }]
            : [],
          agreedToTerms: seeker.agreedToTerms,
        };
      }

      if (kind !== 'vacancy') payload.password = password;
      payload.emailVerificationToken = emailVerification.token;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED') {
          setEmailVerification(null);
          throw new Error(bi('Please verify your email before registering.', 'कृपया पंजीकरण से पहले अपना ईमेल सत्यापित करें।'));
        }
        if (res.status >= 500) setEmailVerification(null);
        throw new Error(data.message || bi('Submission failed', 'सबमिट विफल रहा'));
      }
      setPassword('');
      setPasswordConfirmation('');
      setRefId(data.vacancyId || data.registrationId);
    } catch (error) {
      setErr(error.message || bi('Unable to submit right now.', 'अभी सबमिट संभव नहीं है।'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0B2C52]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
        <div className="shrink-0 flex items-center justify-between border-b border-slate-200 bg-slate-50/95 px-5 sm:px-6 py-4">
          <div className="flex items-center gap-2">
            {kind === 'employer' || kind === 'vacancy' ? (
              <Building2 className="w-5 h-5 text-[#15803D]" />
            ) : (
              <Briefcase className="w-5 h-5 text-[#F26522]" />
            )}
            <h3 className={`text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {modal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bi('Close', 'बंद करें')}
            className="p-1.5 rounded-lg hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-3">
        {refId ? (
          <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 text-center space-y-2.5">
            <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
            <p className={`text-sm font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {kind === 'vacancy'
                ? bi('Job vacancy submitted for Admin approval!', 'नौकरी रिक्ति एडमिन अनुमोदन हेतु भेज दी गई है!')
                : bi('Registration & Details Submitted Successfully!', 'पंजीकरण एवं विवरण सफलतापूर्वक सहेजे गए!')}
            </p>
            <p className="text-sm font-black font-mono text-[#F26522] bg-white border border-emerald-200 rounded py-1 px-3 inline-block">
              {refId}
            </p>
            <div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg bg-[#0B2C52] text-white text-xs font-bold mt-1"
              >
                {bi('Done', 'पूर्ण')}
              </button>
            </div>
          </div>
        ) : kind === 'vacancy' ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Employer / Company Name *', 'नियोक्ता / कंपनी *')}</label>
              <input type="text" required value={vacancy.employerName} onChange={(e) => setVacancy({ ...vacancy, employerName: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Job Title *', 'नौकरी पद *')}</label>
              <input type="text" required value={vacancy.jobTitle} onChange={(e) => setVacancy({ ...vacancy, jobTitle: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Job Category *', 'श्रेणी *')}</label>
              <select value={vacancy.jobCategory} onChange={(e) => setVacancy({ ...vacancy, jobCategory: e.target.value })} className={inpCls}>
                {JOB_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('Vacancies *', 'पद संख्या *')}</label>
                <input type="number" required min={1} max={5000} step={1} value={vacancy.numberOfVacancies} onChange={(e) => setVacancy({ ...vacancy, numberOfVacancies: e.target.value })} className={inpCls} />
              </div>
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('Type', 'प्रकार')}</label>
                <select value={vacancy.employmentType} onChange={(e) => setVacancy({ ...vacancy, employmentType: e.target.value })} className={inpCls}>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Apprenticeship">Apprenticeship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Job Location *', 'कार्य स्थान *')}</label>
              <input type="text" required value={vacancy.jobLocation} onChange={(e) => setVacancy({ ...vacancy, jobLocation: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Salary Range', 'वेतन')}</label>
              <input type="text" value={vacancy.salaryRange} onChange={(e) => setVacancy({ ...vacancy, salaryRange: e.target.value })} placeholder="e.g. ₹15,000 - ₹20,000" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Required Qualification', 'आवश्यक योग्यता')}</label>
              <input type="text" value={vacancy.requiredQualification} onChange={(e) => setVacancy({ ...vacancy, requiredQualification: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Required Skills', 'आवश्यक कौशल')}</label>
              <input type="text" value={vacancy.requiredSkills} onChange={(e) => setVacancy({ ...vacancy, requiredSkills: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Experience Required', 'आवश्यक अनुभव')}</label>
              <input type="text" value={vacancy.experienceRequired} onChange={(e) => setVacancy({ ...vacancy, experienceRequired: e.target.value })} placeholder="e.g. 0 - 2 Years" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Application Deadline', 'आवेदन अंतिम तिथि')}</label>
              <input type="date" value={vacancy.applicationDeadline} onChange={(e) => setVacancy({ ...vacancy, applicationDeadline: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Contact Mobile *', 'संपर्क मोबाइल *')}</label>
              <input type="tel" required maxLength={10} value={vacancy.contactNumber} onChange={(e) => setVacancy({ ...vacancy, contactNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Contact Email *', 'ईमेल *')}</label>
              <input type="email" required value={vacancy.contactEmail} onChange={(e) => { setEmailVerification(null); setVacancy({ ...vacancy, contactEmail: e.target.value }); }} className={inpCls} />
              <EmailOtpVerification email={vacancy.contactEmail} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Application Process', 'आवेदन प्रक्रिया')}</label>
              <input type="text" value={vacancy.applicationProcess} onChange={(e) => setVacancy({ ...vacancy, applicationProcess: e.target.value })} placeholder={bi('e.g. Apply via Employment Portal & Walk-in Interview', 'उदा. रोजगार पोर्टल आवेदन व साक्षात्कार')} className={inpCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Job Description *', 'नौकरी विवरण *')}</label>
              <textarea rows={2} required value={vacancy.description} onChange={(e) => setVacancy({ ...vacancy, description: e.target.value })} className={inpCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-[11px] font-medium text-slate-700 cursor-pointer">
                <input type="checkbox" required checked={vacancy.agreedToTerms} onChange={(e) => setVacancy({ ...vacancy, agreedToTerms: e.target.checked })} className="mt-0.5 h-3.5 w-3.5 accent-[#0B2C52]" />
                <span>{bi('I verify this job opportunity is genuine and does not charge any placement fee from candidates.', 'मैं पुष्टि करता हूँ कि यह रोजगार अवसर प्रामाणिक है और अभ्यर्थियों से कोई शुल्क नहीं लिया जाएगा।')}</span>
              </label>
            </div>
            {err && <p className="sm:col-span-2 text-xs font-bold text-rose-600">{err}</p>}
            <div className="sm:col-span-2 flex justify-end gap-2 pt-1">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-300 font-bold text-slate-700">{bi('Cancel', 'रद्द करें')}</button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-extrabold">
                {submitting ? bi('Submitting...', 'जमा हो रहा है...') : bi('Submit Job for Approval', 'स्वीकृति हेतु भेजें')}
              </button>
            </div>
          </form>
        ) : kind === 'employer' ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Company / Organisation Name *', 'कंपनी / संस्था का नाम *')}</label>
              <input type="text" required value={employer.companyName} onChange={(e) => setEmployer({ ...employer, companyName: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Industry Type *', 'उद्योग प्रकार *')}</label>
              <input type="text" required value={employer.industryType} onChange={(e) => setEmployer({ ...employer, industryType: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Contact Person *', 'संपर्क व्यक्ति *')}</label>
              <input type="text" required value={employer.fullName} onChange={(e) => setEmployer({ ...employer, fullName: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Designation', 'पदनाम')}</label>
              <input type="text" value={employer.designation} onChange={(e) => setEmployer({ ...employer, designation: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Official Mobile *', 'मोबाइल नंबर *')}</label>
              <input type="tel" required maxLength={10} value={employer.mobile} onChange={(e) => setEmployer({ ...employer, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('WhatsApp Number', 'व्हाट्सएप नंबर')}</label>
              <input type="tel" maxLength={10} value={employer.whatsappNumber} onChange={(e) => setEmployer({ ...employer, whatsappNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Official Email *', 'ईमेल *')}</label>
              <input type="email" required value={employer.email} onChange={(e) => { setEmailVerification(null); setEmployer({ ...employer, email: e.target.value }); }} className={inpCls} />
              <EmailOtpVerification email={employer.email} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
              <RegistrationPasswordFields idPrefix="employment-employer" password={password} confirmation={passwordConfirmation} onPasswordChange={setPassword} onConfirmationChange={setPasswordConfirmation} bi={bi} isHi={isHi} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Company Website', 'कंपनी वेबसाइट')}</label>
              <input type="url" value={employer.companyWebsite} onChange={(e) => setEmployer({ ...employer, companyWebsite: e.target.value })} placeholder="https://" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Company Address *', 'पता *')}</label>
              <input type="text" required value={employer.companyAddress} onChange={(e) => setEmployer({ ...employer, companyAddress: e.target.value })} className={inpCls} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('District *', 'जिला *')}</label>
                <input type="text" required value={employer.district} onChange={(e) => setEmployer({ ...employer, district: e.target.value })} className={inpCls} />
              </div>
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('State *', 'राज्य *')}</label>
                <input type="text" required value={employer.state} onChange={(e) => setEmployer({ ...employer, state: e.target.value })} className={inpCls} />
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Number of Vacancies', 'रिक्त पद संख्या')}</label>
              <input type="number" min={1} value={employer.numberOfVacancies} onChange={(e) => setEmployer({ ...employer, numberOfVacancies: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Partnership Interest', 'साझेदारी रुचि')}</label>
              <select value={employer.partnershipInterest} onChange={(e) => setEmployer({ ...employer, partnershipInterest: e.target.value })} className={inpCls}>
                <option value="Hiring Only">Hiring Only</option>
                <option value="Job Fair Partner">Job Fair Partner</option>
                <option value="Apprenticeship / Internship Partner">Apprenticeship / Internship Partner</option>
                <option value="CSR Partner">CSR Partner</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Nature of Business & Registration Details (Optional)', 'व्यवसाय विवरण एवं पंजीकरण संख्या (वैकल्पिक)')}</label>
              <input type="text" value={employer.natureOfBusiness} onChange={(e) => setEmployer({ ...employer, natureOfBusiness: e.target.value })} className={inpCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-[11px] font-medium text-slate-700 cursor-pointer">
                <input type="checkbox" required checked={employer.agreedToTerms} onChange={(e) => setEmployer({ ...employer, agreedToTerms: e.target.checked })} className="mt-0.5 h-3.5 w-3.5 accent-[#0B2C52]" />
                <span>{bi('I agree to Future Forge Employer Terms & Privacy Policy (no placement fees charged from candidates).', 'मैं फ्यूचर फोर्ज नियोक्ता नियमों एवं गोपनीयता नीति से सहमत हूँ।')}</span>
              </label>
            </div>
            {err && <p className="sm:col-span-2 text-xs font-bold text-rose-600">{err}</p>}
            <div className="sm:col-span-2 flex justify-end gap-2 pt-1">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-300 font-bold text-slate-700">{bi('Cancel', 'रद्द करें')}</button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-extrabold">
                {submitting ? bi('Submitting...', 'सबमिट हो रहा है...') : bi('Register as Employer', 'नियोक्ता पंजीकरण करें')}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="relative">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Full Name *', 'पूरा नाम *')}</label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-[#0B2C52] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input type="text" required value={seeker.fullName} onChange={(e) => setSeeker({ ...seeker, fullName: e.target.value })} className={`${inpCls} pl-8`} />
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Mobile Number *', 'मोबाइल नंबर *')}</label>
              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-[#0B2C52] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input type="tel" required maxLength={10} value={seeker.mobile} onChange={(e) => setSeeker({ ...seeker, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={`${inpCls} pl-8`} />
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('WhatsApp Number', 'व्हाट्सएप नंबर')}</label>
              <input type="tel" maxLength={10} value={seeker.whatsappNumber} onChange={(e) => setSeeker({ ...seeker, whatsappNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Gender & Date of Birth', 'लिंग व जन्म तिथि')}</label>
              <div className="grid grid-cols-2 gap-1.5">
                <select value={seeker.gender} onChange={(e) => setSeeker({ ...seeker, gender: e.target.value })} className={inpCls}>
                  <option value="">{bi('Gender', 'लिंग')}</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
                <input type="date" value={seeker.dateOfBirth} onChange={(e) => setSeeker({ ...seeker, dateOfBirth: e.target.value })} className={inpCls} />
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Email Address *', 'ईमेल' + ' *')}</label>
              <input type="email" required value={seeker.email} onChange={(e) => { setEmailVerification(null); setSeeker({ ...seeker, email: e.target.value }); }} className={inpCls} />
              <EmailOtpVerification email={seeker.email} apiBase={apiBase} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
              <RegistrationPasswordFields idPrefix="employment-seeker" password={password} confirmation={passwordConfirmation} onPasswordChange={setPassword} onConfirmationChange={setPasswordConfirmation} bi={bi} isHi={isHi} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Highest Qualification *', 'शैक्षणिक योग्यता *')}</label>
              <select required value={seeker.qualification} onChange={(e) => setSeeker({ ...seeker, qualification: e.target.value })} className={inpCls}>
                <option value="">{bi('Select', 'चयन करें')}</option>
                <option value="Below 10th">Below 10th</option>
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass">12th Pass</option>
                <option value="ITI / Diploma">ITI / Diploma</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Technical Qualification', 'तकनीकी योग्यता')}</label>
              <input type="text" value={seeker.technicalQualification} onChange={(e) => setSeeker({ ...seeker, technicalQualification: e.target.value })} placeholder="e.g. ITI / DCA / Polytechnic" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('City / Block / Village *', 'शहर / ब्लॉक / ग्राम *')}</label>
              <input type="text" required value={seeker.cityBlock} onChange={(e) => setSeeker({ ...seeker, cityBlock: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('District *', 'जिला *')}</label>
              <input type="text" required value={seeker.district} onChange={(e) => setSeeker({ ...seeker, district: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('State *', 'राज्य *')}</label>
              <input type="text" required value={seeker.state} onChange={(e) => setSeeker({ ...seeker, state: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Preferred Job Category', 'पसंदीदा नौकरी श्रेणी')}</label>
              <select value={seeker.preferredJobCategory} onChange={(e) => setSeeker({ ...seeker, preferredJobCategory: e.target.value })} className={inpCls}>
                {JOB_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Current Status & Relocate?', 'रोजगार स्थिति व स्थानांतरण?')}</label>
              <div className="grid grid-cols-2 gap-1.5">
                <select value={seeker.employmentStatus} onChange={(e) => setSeeker({ ...seeker, employmentStatus: e.target.value })} className={inpCls}>
                  <option value="Unemployed">Unemployed</option>
                  <option value="Fresher / Student">Fresher</option>
                  <option value="Employed (Seeking Switch)">Working</option>
                </select>
                <select value={seeker.willingToRelocate} onChange={(e) => setSeeker({ ...seeker, willingToRelocate: e.target.value })} className={inpCls}>
                  <option value="Yes">Relocate: Yes</option>
                  <option value="No">Relocate: No</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Key Skills', 'कौशल')}</label>
              <input type="text" value={seeker.skills} onChange={(e) => setSeeker({ ...seeker, skills: e.target.value })} placeholder="e.g. MS Office, Accounting, Field Sales" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Work Experience', 'कार्य अनुभव')}</label>
              <input type="text" value={seeker.workExperience} onChange={(e) => setSeeker({ ...seeker, workExperience: e.target.value })} placeholder="e.g. Fresher / 1 Year" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Expected Salary & Previous Company', 'अपेक्षित वेतन व पिछली कंपनी')}</label>
              <input type="text" value={seeker.expectedSalary} onChange={(e) => setSeeker({ ...seeker, expectedSalary: e.target.value })} placeholder="e.g. ₹15,000 / month" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Skill Training / Internship Interest', 'प्रशिक्षण व इंटर्नशिप रुचि')}</label>
              <div className="grid grid-cols-2 gap-1.5">
                <select value={seeker.interestedInTraining} onChange={(e) => setSeeker({ ...seeker, interestedInTraining: e.target.value })} className={inpCls}>
                  <option value="Yes">Training: Yes</option>
                  <option value="No">Training: No</option>
                </select>
                <select value={seeker.interestedInInternship} onChange={(e) => setSeeker({ ...seeker, interestedInInternship: e.target.value })} className={inpCls}>
                  <option value="Yes">Internship: Yes</option>
                  <option value="No">Internship: No</option>
                </select>
              </div>
            </div>
            <div className="sm:col-span-2">
              <FileUploadField
                label={bi('Upload Resume (PDF, DOC, DOCX — Optional)', 'रिज्यूमे अपलोड करें (वैकल्पिक)')}
                accept=".pdf,.doc,.docx,.jpg,.png"
                apiBase={apiBase}
                category="resume"
                value={resumeFile}
                onChange={setResumeFile}
                isHi={isHi}
                bi={bi}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-[11px] font-medium text-slate-700 cursor-pointer">
                <input type="checkbox" required checked={seeker.agreedToTerms} onChange={(e) => setSeeker({ ...seeker, agreedToTerms: e.target.checked })} className="mt-0.5 h-3.5 w-3.5 accent-[#0B2C52]" />
                <span>{bi('I agree to Future Forge Terms & Privacy Policy (no Aadhaar/bank info collected; portal provides free facilitation only).', 'मैं नियम व गोपनीयता नीति से सहमत हूँ (संस्था किसी भी प्रकार का नौकरी शुल्क नहीं लेती)।')}</span>
              </label>
            </div>
            {err && <p className="sm:col-span-2 text-xs font-bold text-rose-600">{err}</p>}
            <div className="sm:col-span-2 flex justify-end gap-2 pt-1">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-300 font-bold text-slate-700">{bi('Cancel', 'रद्द करें')}</button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-extrabold">
                {submitting ? bi('Submitting...', 'सबमिट हो रहा है...') : bi('Submit Application', 'आवेदन सबमिट करें')}
              </button>
            </div>
          </form>
        )}
        </div>
      </div>
    </div>
  );
}
