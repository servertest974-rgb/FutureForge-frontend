'use client';

import React, { useState } from 'react';
import { Briefcase, Building2, CheckCircle2, Phone, User, X } from 'lucide-react';
import FileUploadField from '@/components/FileUploadField';
import { JOB_CATEGORIES } from '@/components/DynamicFormSections';

const INITIAL_JOB_SEEKER = {
  fullName: '',
  mobile: '',
  email: '',
  state: '',
  district: '',
  cityBlock: '',
  qualification: '',
  technicalQualification: '',
  skills: '',
  workExperience: '',
  expectedSalary: '',
  willingToRelocate: 'Yes',
  agreedToTerms: true,
};

const INITIAL_EMPLOYER = {
  companyName: '',
  industryType: '',
  companyWebsite: '',
  fullName: '',
  designation: '',
  mobile: '',
  email: '',
  companyAddress: '',
  state: '',
  district: '',
  numberOfVacancies: '1',
  agreedToTerms: true,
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
  agreedToTerms: true,
};

const inpCls =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';

export default function EmploymentApplyModal({ modal, onClose, apiBase, isHi, bi }) {
  const kind = modal?.kind || 'job_seeker';
  const [seeker, setSeeker] = useState(INITIAL_JOB_SEEKER);
  const [resumeFile, setResumeFile] = useState(null);
  const [employer, setEmployer] = useState(INITIAL_EMPLOYER);
  const [vacancy, setVacancy] = useState(INITIAL_VACANCY);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [err, setErr] = useState('');

  if (!modal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErr('');
    setRefId('');

    try {
      let endpoint = `${apiBase}/api/registrations`;
      let payload;

      if (kind === 'vacancy') {
        endpoint = `${apiBase}/api/job-vacancies`;
        payload = {
          ...vacancy,
          numberOfVacancies: Number(vacancy.numberOfVacancies || 1),
        };
      } else if (kind === 'employer') {
        payload = {
          formCode: 'FORM_04',
          category: 'Employer Registration',
          fullName: employer.fullName,
          mobile: employer.mobile,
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
            numberOfVacancies: employer.numberOfVacancies,
          },
          agreedToTerms: employer.agreedToTerms,
        };
      } else {
        payload = {
          formCode: 'FORM_03',
          category: 'Job Seeker Registration',
          fullName: seeker.fullName,
          mobile: seeker.mobile,
          email: seeker.email,
          state: seeker.state,
          district: seeker.district,
          cityBlock: seeker.cityBlock,
          qualification: seeker.qualification,
          areasOfInterest: ['Employment', 'Skill Development'],
          details: {
            appliedFor: modal.categoryValue || 'General Job Seeker',
            technicalQualification: seeker.technicalQualification,
            skills: seeker.skills,
            workExperience: seeker.workExperience,
            expectedSalary: seeker.expectedSalary,
            willingToRelocate: seeker.willingToRelocate,
          },
          attachments: resumeFile
            ? [{ label: 'Resume', fileId: resumeFile.fileId, fileName: resumeFile.fileName }]
            : [],
          agreedToTerms: seeker.agreedToTerms,
        };
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || bi('Submission failed', 'सबमिट विफल रहा'));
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
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('Vacancies', 'पद संख्या')}</label>
                <input type="number" min={1} value={vacancy.numberOfVacancies} onChange={(e) => setVacancy({ ...vacancy, numberOfVacancies: e.target.value })} className={inpCls} />
              </div>
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('Type', 'प्रकार')}</label>
                <select value={vacancy.employmentType} onChange={(e) => setVacancy({ ...vacancy, employmentType: e.target.value })} className={inpCls}>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Apprenticeship">Apprenticeship</option>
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
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Contact Mobile *', 'संपर्क मोबाइल *')}</label>
              <input type="tel" required maxLength={10} value={vacancy.contactNumber} onChange={(e) => setVacancy({ ...vacancy, contactNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Contact Email', 'ईमेल')}</label>
              <input type="email" value={vacancy.contactEmail} onChange={(e) => setVacancy({ ...vacancy, contactEmail: e.target.value })} className={inpCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Job Description *', 'नौकरी विवरण *')}</label>
              <textarea rows={2} required value={vacancy.description} onChange={(e) => setVacancy({ ...vacancy, description: e.target.value })} className={inpCls} />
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
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Official Email *', 'ईमेल *')}</label>
              <input type="email" required value={employer.email} onChange={(e) => setEmployer({ ...employer, email: e.target.value })} className={inpCls} />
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
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Email Address', 'ईमेल')}</label>
              <input type="email" value={seeker.email} onChange={(e) => setSeeker({ ...seeker, email: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Highest Qualification *', 'शैक्षणिक योग्यता *')}</label>
              <select required value={seeker.qualification} onChange={(e) => setSeeker({ ...seeker, qualification: e.target.value })} className={inpCls}>
                <option value="">{bi('Select', 'चयन करें')}</option>
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass">12th Pass</option>
                <option value="ITI / Diploma">ITI / Diploma</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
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
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Key Skills', 'कौशल')}</label>
              <input type="text" value={seeker.skills} onChange={(e) => setSeeker({ ...seeker, skills: e.target.value })} placeholder="e.g. MS Office, Accounting, Field Sales" className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Work Experience & Salary', 'अनुभव व अपेक्षित वेतन')}</label>
              <input type="text" value={seeker.workExperience} onChange={(e) => setSeeker({ ...seeker, workExperience: e.target.value })} placeholder="e.g. Fresher / 1 Year • ₹15,000" className={inpCls} />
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
