'use client';

import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  BookX,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Home,
  RotateCcw,
  Save,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const EMPTY_SURVEY_FORM = {
  headName: '',
  block: '',
  district: '',
  villageName: '',
  headPhone: '',
  totalMembers: '',
  members15To50: '0',
  members50Plus: '0',
  student: { name: '', className: '', skill: '', interest: '', phone: '' },
  employed: { name: '', work: '', skill: '', interest: '', phone: '' },
  unemployed: { name: '', education: '', skill: '', interest: '', phone: '' },
  dropout: { name: '', lastPassedClass: '', phone: '', reason: '' },
  skilledMember: { name: '', skill: '', age: '', phone: '' },
  health: { patientName: '', disease: '' },
  majorProblem: '',
};

const inputCls =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';

function SectionHeader({ icon: Icon, title, color }) {
  return (
    <div
      className="flex items-center gap-2 rounded-md px-3 py-2 text-xs font-extrabold text-white"
      style={{ backgroundColor: color }}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span>{title}</span>
    </div>
  );
}

export default function FamilySurveyForm({
  initialDistrict = '',
  initialBlock = '',
  editingRecord = null,
  onCancelEdit,
  onSubmitSurvey,
  submitting = false,
}) {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [form, setForm] = useState({
    ...EMPTY_SURVEY_FORM,
    block: initialBlock || '',
    district: initialDistrict || '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingRecord) {
      setForm({
        villageName: editingRecord.villageName || '',
        block: editingRecord.block || initialBlock || '',
        district: editingRecord.district || initialDistrict || '',
        headName: editingRecord.headName || '',
        headPhone: editingRecord.headPhone || '',
        totalMembers: String(editingRecord.totalMembers || ''),
        members15To50: String(editingRecord.members15To50 ?? 0),
        members50Plus: String(editingRecord.members50Plus ?? 0),
        student: { ...EMPTY_SURVEY_FORM.student, ...(editingRecord.student || {}) },
        employed: { ...EMPTY_SURVEY_FORM.employed, ...(editingRecord.employed || {}) },
        unemployed: { ...EMPTY_SURVEY_FORM.unemployed, ...(editingRecord.unemployed || {}) },
        dropout: { ...EMPTY_SURVEY_FORM.dropout, ...(editingRecord.dropout || {}) },
        skilledMember: { ...EMPTY_SURVEY_FORM.skilledMember, ...(editingRecord.skilledMember || {}) },
        health: { ...EMPTY_SURVEY_FORM.health, ...(editingRecord.health || {}) },
        majorProblem: editingRecord.majorProblem || '',
      });
    } else {
      setForm((prev) => ({
        ...EMPTY_SURVEY_FORM,
        villageName: prev.villageName || '',
        block: prev.block || initialBlock || '',
        district: prev.district || initialDistrict || '',
      }));
    }
  }, [editingRecord, initialBlock, initialDistrict]);

  const setNested = (section, field, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: field === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.headName.trim() || !form.villageName.trim() || !/^\d{10}$/.test(form.headPhone)) {
      setError(
        bi(
          'Please fill Head of Family Name, Village Name, and valid 10-digit Phone.',
          'कृपया मुखिया का नाम, ग्राम का नाम और मान्य 10 अंकों का मोबाइल नंबर भरें।'
        )
      );
      return;
    }

    try {
      await onSubmitSurvey({
        ...form,
        totalMembers: Number(form.totalMembers || 1),
        members15To50: Number(form.members15To50 || 0),
        members50Plus: Number(form.members50Plus || 0),
      });
      if (!editingRecord) {
        // Keep current village/block/district for faster door-to-door survey entry
        setForm((prev) => ({
          ...EMPTY_SURVEY_FORM,
          villageName: prev.villageName,
          block: prev.block,
          district: prev.district,
        }));
      }
    } catch (err) {
      setError(err.message || bi('Could not save survey row.', 'सर्वेक्षण सहेजा नहीं जा सका।'));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-5 ${
        isHi ? 'font-devanagari' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-base sm:text-lg font-black text-[#0B2C52]">
            {editingRecord
              ? bi(`Edit Family Entry #${editingRecord.serialNo}`, `परिवार सर्वेक्षण #${editingRecord.serialNo} संपादित करें`)
              : bi('Gram Parivar Survey Form (Columns A–AF)', 'ग्राम परिवार सर्वेक्षण फॉर्म (कॉलम A–AF)')}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {bi(
              'Every entry saves directly to your Excel-structured survey sheet and is ready for .xlsx download.',
              'प्रत्येक प्रविष्टि सीधे आपकी एक्सेल शीट तालिका में सहेजी जाती है जिसे आप .xlsx रूप में डाउनलोड कर सकते हैं।'
            )}
          </p>
        </div>

        {editingRecord && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {bi('Cancel Edit', 'संपादन रद्द करें')}
          </button>
        )}
      </div>

      {/* Section 1: Village & Head of Family (Columns B - F) */}
      <div className="space-y-3">
        <SectionHeader
          icon={Home}
          color="#0B2C52"
          title={bi('1. ग्राम एवं मुखिया विवरण (Family Head & Members — Columns B–F)', '1. ग्राम एवं मुखिया विवरण (कॉलम B–F)')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              मुखिया का नाम (Head Name) *
            </label>
            <input
              type="text"
              required
              value={form.headName}
              onChange={(e) => setForm({ ...form, headName: e.target.value })}
              placeholder="परिवार के मुखिया का पूरा नाम"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              ब्लॉक / तहसील (Block)
            </label>
            <input
              type="text"
              value={form.block}
              onChange={(e) => setForm({ ...form, block: e.target.value })}
              placeholder="उदा. चौरई"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              जिला (District)
            </label>
            <input
              type="text"
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              placeholder="उदा. छिंदवाड़ा"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              ग्राम / वार्ड का नाम (Village) *
            </label>
            <input
              type="text"
              required
              value={form.villageName}
              onChange={(e) => setForm({ ...form, villageName: e.target.value })}
              placeholder="उदा. किशनपुर / वार्ड 12"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              दूरभाष (Phone Number) *
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={form.headPhone}
              onChange={(e) => setForm({ ...form, headPhone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
              placeholder="10 अंकों का मोबाइल नंबर"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              कुल सदस्य (Total Members) *
            </label>
            <input
              type="number"
              required
              min={1}
              max={100}
              value={form.totalMembers}
              onChange={(e) => setForm({ ...form, totalMembers: e.target.value })}
              placeholder="जैसे: 5"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              15 से 50 वर्ष (Aged 15–50)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={form.members15To50}
              onChange={(e) => setForm({ ...form, members15To50: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold text-[#0B2C52] mb-1">
              50+ वर्ष (Aged 50+)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={form.members50Plus}
              onChange={(e) => setForm({ ...form, members50Plus: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Section 2: विद्यार्थी (Columns G - K) */}
      <div className="space-y-3">
        <SectionHeader icon={GraduationCap} color="#5B21B6" title="2. विद्यार्थी (Student — Columns G–K)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">नाम (Name)</label>
            <input type="text" value={form.student.name} onChange={(e) => setNested('student', 'name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कक्षा (Class)</label>
            <input type="text" value={form.student.className} onChange={(e) => setNested('student', 'className', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कौशल (Skill)</label>
            <input type="text" value={form.student.skill} onChange={(e) => setNested('student', 'skill', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">रुचि (Interest)</label>
            <input type="text" value={form.student.interest} onChange={(e) => setNested('student', 'interest', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">दूरभाष (Phone)</label>
            <input type="tel" maxLength={10} value={form.student.phone} onChange={(e) => setNested('student', 'phone', e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      {/* Section 3: रोजगार/ व्यवसाय/ धनोपार्जन करने वाले (Columns L - P) */}
      <div className="space-y-3">
        <SectionHeader icon={Briefcase} color="#15803D" title="3. रोजगार/ व्यवसाय/ धनोपार्जन करने वाले (Earning Members — Columns L–P)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">नाम (Name)</label>
            <input type="text" value={form.employed.name} onChange={(e) => setNested('employed', 'name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कार्य (Work / Business)</label>
            <input type="text" value={form.employed.work} onChange={(e) => setNested('employed', 'work', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कौशल (Skill)</label>
            <input type="text" value={form.employed.skill} onChange={(e) => setNested('employed', 'skill', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">रुचि (Interest)</label>
            <input type="text" value={form.employed.interest} onChange={(e) => setNested('employed', 'interest', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">दूरभाष (Phone)</label>
            <input type="tel" maxLength={10} value={form.employed.phone} onChange={(e) => setNested('employed', 'phone', e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      {/* Section 4: बेरोजगार युवा (Columns Q - U) */}
      <div className="space-y-3">
        <SectionHeader icon={Users} color="#B45309" title="4. बेरोजगार युवा (Unemployed Youth — Columns Q–U)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">नाम (Name)</label>
            <input type="text" value={form.unemployed.name} onChange={(e) => setNested('unemployed', 'name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">शिक्षा (Education)</label>
            <input type="text" value={form.unemployed.education} onChange={(e) => setNested('unemployed', 'education', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कौशल (Skill)</label>
            <input type="text" value={form.unemployed.skill} onChange={(e) => setNested('unemployed', 'skill', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">रुचि (Interest)</label>
            <input type="text" value={form.unemployed.interest} onChange={(e) => setNested('unemployed', 'interest', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">दूरभाष (Phone)</label>
            <input type="tel" maxLength={10} value={form.unemployed.phone} onChange={(e) => setNested('unemployed', 'phone', e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      {/* Section 5: पढ़ाई छोड़ने वाले युवा / विद्यार्थी (Columns V - Y) */}
      <div className="space-y-3">
        <SectionHeader icon={BookX} color="#DC2626" title="5. पढ़ाई छोड़ने वाले युवा / विद्यार्थी (School Dropouts — Columns V–Y)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">नाम (Name)</label>
            <input type="text" value={form.dropout.name} onChange={(e) => setNested('dropout', 'name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">पिछली उत्तीर्ण कक्षा (Last Passed Class)</label>
            <input type="text" value={form.dropout.lastPassedClass} onChange={(e) => setNested('dropout', 'lastPassedClass', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">दूरभाष (Phone)</label>
            <input type="tel" maxLength={10} value={form.dropout.phone} onChange={(e) => setNested('dropout', 'phone', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">पढ़ाई छोड़ने का कारण (Reason)</label>
            <input type="text" value={form.dropout.reason} onChange={(e) => setNested('dropout', 'reason', e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      {/* Section 6: अन्य कौशल युक्त सदस्य (Columns Z - AC) */}
      <div className="space-y-3">
        <SectionHeader icon={Wrench} color="#0284C7" title="6. अन्य कौशल युक्त सदस्य (Other Skilled Members — Columns Z–AC)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">नाम (Name)</label>
            <input type="text" value={form.skilledMember.name} onChange={(e) => setNested('skilledMember', 'name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">कौशल (Skill)</label>
            <input type="text" value={form.skilledMember.skill} onChange={(e) => setNested('skilledMember', 'skill', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">आयु (Age)</label>
            <input type="text" value={form.skilledMember.age} onChange={(e) => setNested('skilledMember', 'age', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">दूरभाष (Phone)</label>
            <input type="tel" maxLength={10} value={form.skilledMember.phone} onChange={(e) => setNested('skilledMember', 'phone', e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      {/* Sections 7 & 8: स्वास्थ्य (AD-AE) + परिवार की प्रमुख समस्या (AF) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          <SectionHeader icon={HeartPulse} color="#DB2777" title="7. स्वास्थ्य (Health — Columns AD–AE)" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">अस्वस्थ का नाम (Patient Name)</label>
              <input type="text" value={form.health.patientName} onChange={(e) => setNested('health', 'patientName', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">बीमारी / रोग (Disease)</label>
              <input type="text" value={form.health.disease} onChange={(e) => setNested('health', 'disease', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <SectionHeader icon={UserCheck} color="#334155" title="8. परिवार की प्रमुख समस्या (Major Problem — Column AF)" />
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">समस्या का विवरण (Description)</label>
            <textarea
              rows={2}
              value={form.majorProblem}
              onChange={(e) => setForm({ ...form, majorProblem: e.target.value })}
              placeholder="रोजगार, शिक्षा, स्वास्थ्य, पेयजल, सड़क या अन्य प्रमुख समस्या..."
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
        >
          {editingRecord ? <Save className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>
            {submitting
              ? bi('Saving...', 'सहेजा जा रहा है...')
              : editingRecord
              ? bi('Update Family Row', 'परिवार प्रविष्टि अपडेट करें')
              : bi('Save Family to Survey Sheet', 'सर्वेक्षण शीट में सहेजें')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (editingRecord) onCancelEdit?.();
            else
              setForm((prev) => ({
                ...EMPTY_SURVEY_FORM,
                villageName: prev.villageName,
                block: prev.block,
                district: prev.district,
              }));
            setError('');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-[#0B2C52] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{bi('Clear Fields', 'फ़ील्ड साफ करें')}</span>
        </button>
      </div>
    </form>
  );
}
