'use client';

import React, { useState } from 'react';
import { CheckCircle2, Feather, Send, X } from 'lucide-react';
import FileUploadField from '@/components/FileUploadField';

const BLOG_SUBMISSION_CATEGORIES = [
  'Education & Career',
  'Employment Updates',
  'Skill Development',
  'Government Schemes',
  'Women Empowerment',
  'Business & Entrepreneurship',
  'Rural Development',
  'Health & Social Awareness',
  'Legal Awareness',
  "Founder's Desk",
  'Foundation Updates',
  'Success Stories',
  'Vision 2047',
];

const INITIAL_GUEST = {
  authorName: '',
  profession: '',
  organisationName: '',
  mobile: '',
  email: '',
  district: '',
  state: '',
  authorBio: '',
  title: '',
  category: BLOG_SUBMISSION_CATEGORIES[0],
  language: 'Hindi',
  summary: '',
  content: '',
  referenceLinks: '',
  socialProfile: '',
  originalContentDeclaration: false,
  publicationConsent: false,
};

const inpCls =
  'w-full rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52]';

export default function WriteForUsModal({ open, onClose, apiBase, isHi, bi }) {
  const [form, setForm] = useState(INITIAL_GUEST);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [supportingImages, setSupportingImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [err, setErr] = useState('');

  if (!open) return null;

  const handleClose = () => {
    setSubmissionId('');
    setErr('');
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErr('');
    setSubmissionId('');

    try {
      const res = await fetch(`${apiBase}/api/blog-submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          profilePhoto,
          featuredImage,
          supportingImages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || bi('Could not submit article.', 'लेख सबमिट नहीं हो सका।'));
      setSubmissionId(data.submissionId);
      setForm(INITIAL_GUEST);
      setProfilePhoto(null);
      setFeaturedImage(null);
      setSupportingImages([]);
    } catch (error) {
      setErr(error.message || bi('Unable to submit article right now.', 'अभी लेख सबमिट संभव नहीं है।'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="shrink-0 flex items-center justify-between border-b border-slate-200 bg-slate-50/95 px-5 sm:px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] border border-orange-200">
              <Feather className="w-4 h-4 text-[#F26522]" />
            </span>
            <div>
              <h3 className={`text-base sm:text-lg font-black text-[#0B2C52] leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Write for Future Forge Blog', 'फ्यूचर फोर्ज ब्लॉग के लिए लेख भेजें')}
              </h3>
              <p className={`text-[11px] text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Share authentic articles, field stories & insights (Reviewed before publishing)', 'प्रामाणिक लेख, जमीनी अनुभव एवं विचार साझा करें')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition"
            aria-label={bi('Close modal', 'बंद करें')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
        {submissionId ? (
          <div className="py-7 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className={`text-base font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {bi(
                'Thank you! Your article has been submitted for Editorial Review & Admin approval.',
                'धन्यवाद! आपका लेख संपादकीय समीक्षा एवं एडमिन स्वीकृति के लिए सफलतापूर्वक प्राप्त हो गया है।'
              )}
            </p>
            <p className="text-sm font-black font-mono text-[#F26522] bg-emerald-50 border border-emerald-200 rounded py-1 px-3 inline-block">
              {submissionId}
            </p>
            <div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-[#0B2C52] px-5 py-2 text-xs font-bold text-white"
              >
                {bi('Done', 'पूर्ण')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Author Name *', 'लेखक का नाम *')}</label>
              <input type="text" required value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Profession / Designation', 'व्यवसाय / पदनाम')}</label>
              <input type="text" value={form.profession} onChange={(e) => setForm({ ...form, profession: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Organisation Name', 'संस्था का नाम')}</label>
              <input type="text" value={form.organisationName} onChange={(e) => setForm({ ...form, organisationName: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Email Address *', 'ईमेल पता *')}</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Mobile Number', 'मोबाइल नंबर')}</label>
              <input type="tel" maxLength={10} value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inpCls} placeholder="10-digit mobile" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('District', 'जिला')}</label>
                <input type="text" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className={inpCls} />
              </div>
              <div>
                <label className="block font-bold text-[#0B2C52] mb-1">{bi('State', 'राज्य')}</label>
                <input type="text" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className={inpCls} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Author Biography', 'लेखक परिचय')}</label>
              <input type="text" value={form.authorBio} onChange={(e) => setForm({ ...form, authorBio: e.target.value })} className={inpCls} placeholder={bi('Brief bio & experience...', 'संक्षिप्त परिचय...')} />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Blog Article Title *', 'लेख का शीर्षक *')}</label>
              <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Blog Category', 'ब्लॉग श्रेणी')}</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inpCls}>
                {BLOG_SUBMISSION_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Blog Language', 'भाषा')}</label>
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className={inpCls}>
                <option value="Hindi">Hindi / हिंदी</option>
                <option value="English">English</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Blog Summary *', 'लेख का सारांश *')}</label>
              <textarea rows={2} required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className={inpCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Complete Blog Content *', 'पूरा लेख सामग्री *')}</label>
              <textarea rows={4} required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className={inpCls} />
            </div>

            <FileUploadField
              label={bi('Author Photo (Optional)', 'लेखक फ़ोटो (वैकल्पिक)')}
              accept=".jpg,.jpeg,.png,.webp"
              apiBase={apiBase}
              category="blog-author"
              value={profilePhoto}
              onChange={setProfilePhoto}
              isHi={isHi}
              bi={bi}
            />
            <FileUploadField
              label={bi('Featured Cover Image (Optional)', 'मुख्य तस्वीर (वैकल्पिक)')}
              accept=".jpg,.jpeg,.png,.webp"
              apiBase={apiBase}
              category="blog-cover"
              value={featuredImage}
              onChange={setFeaturedImage}
              isHi={isHi}
              bi={bi}
            />
            <div className="sm:col-span-2">
              <FileUploadField
                label={bi('Supporting Images (Optional, up to 5)', 'सहायक तस्वीरें (वैकल्पिक)')}
                accept=".jpg,.jpeg,.png,.webp"
                apiBase={apiBase}
                category="blog-supporting"
                multiple
                value={supportingImages}
                onChange={setSupportingImages}
                isHi={isHi}
                bi={bi}
              />
            </div>

            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Reference Links (Optional)', 'संदर्भ लिंक (वैकल्पिक)')}</label>
              <input type="text" value={form.referenceLinks} onChange={(e) => setForm({ ...form, referenceLinks: e.target.value })} className={inpCls} />
            </div>
            <div>
              <label className="block font-bold text-[#0B2C52] mb-1">{bi('Social Media Profile (Optional)', 'सोशल मीडिया लिंक (वैकल्पिक)')}</label>
              <input type="url" value={form.socialProfile} onChange={(e) => setForm({ ...form, socialProfile: e.target.value })} className={inpCls} />
            </div>

            <div className="sm:col-span-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900">
              {bi(
                'Privacy Safeguard: Please do not include Aadhaar, PAN, or bank account details in your article text or file uploads.',
                'गोपनीयता सुरक्षा: कृपया अपने लेख या फ़ाइलों में आधार, पैन या बैंक खाता नंबर जैसी गोपनीय जानकारी शामिल न करें।'
              )}
            </div>

            <div className="sm:col-span-2 space-y-1.5 pt-1 text-[11px] text-slate-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={form.originalContentDeclaration}
                  onChange={(e) => setForm({ ...form, originalContentDeclaration: e.target.checked })}
                  className="h-3.5 w-3.5 accent-[#0B2C52]"
                />
                <span>{bi('I confirm this article is original content.', 'मैं पुष्टि करता/करती हूँ कि यह लेख मौलिक रचना है।')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={form.publicationConsent}
                  onChange={(e) => setForm({ ...form, publicationConsent: e.target.checked })}
                  className="h-3.5 w-3.5 accent-[#0B2C52]"
                />
                <span>{bi('I grant Future Forge Foundation editorial review & publication consent.', 'मैं फ्यूचर फोर्ज फाउंडेशन को संपादकीय समीक्षा एवं प्रकाशन की अनुमति देता/देती हूँ।')}</span>
              </label>
            </div>

            {err && <p className="sm:col-span-2 text-xs font-bold text-rose-600">{err}</p>}

            <div className="sm:col-span-2 pt-2 flex justify-end gap-2 border-t border-slate-100">
              <button type="button" onClick={handleClose} className="rounded-lg border border-slate-300 px-4 py-2 font-bold text-slate-700">
                {bi('Cancel', 'रद्द करें')}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] px-5 py-2 font-extrabold text-white disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? bi('Submitting...', 'जमा हो रहा है...') : bi('Submit Your Article', 'अपना लेख सबमिट करें')}
              </button>
            </div>
          </form>
        )}
        </div>
      </div>
    </div>
  );
}
