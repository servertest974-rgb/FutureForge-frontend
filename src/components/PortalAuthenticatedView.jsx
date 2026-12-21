'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  KeyRound,
  LogOut,
  MapPin,
  Save,
  User,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const STATUS_META = {
  Pending: {
    en: 'Pending',
    hi: 'लंबित',
    msgEn: 'Submitted — awaiting admin review',
    msgHi: 'आवेदन प्राप्त — एडमिन समीक्षा लंबित है',
    badgeCls: 'bg-amber-50 border-amber-300 text-amber-800',
    bannerCls: 'border-amber-200 bg-amber-50/70',
    avatarCls: 'bg-[#D97706]',
    idCls: 'text-amber-800',
    roleCls: 'text-amber-900',
    stage: 1,
  },
  Reviewed: {
    en: 'Reviewed',
    hi: 'समीक्षित',
    msgEn: 'Reviewed by team — awaiting final approval',
    msgHi: 'टीम द्वारा समीक्षित — अंतिम स्वीकृति लंबित',
    badgeCls: 'bg-sky-50 border-sky-200 text-sky-700',
    bannerCls: 'border-sky-200 bg-sky-50',
    avatarCls: 'bg-[#0284C7]',
    idCls: 'text-sky-700',
    roleCls: 'text-slate-700',
    stage: 2,
  },
  Approved: {
    en: 'Approved',
    hi: 'स्वीकृत',
    msgEn: 'Approved by Foundation Admin',
    msgHi: 'फाउंडेशन एडमिन द्वारा स्वीकृत',
    badgeCls: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    bannerCls: 'border-emerald-200 bg-emerald-50/85',
    avatarCls: 'bg-emerald-600',
    idCls: 'text-emerald-800',
    roleCls: 'text-emerald-900',
    stage: 3,
  },
  Verified: {
    en: 'Verified',
    hi: 'सत्यापित',
    msgEn: 'Verified by Foundation Admin',
    msgHi: 'फाउंडेशन एडमिन द्वारा सत्यापित',
    badgeCls: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    bannerCls: 'border-emerald-200 bg-emerald-50/85',
    avatarCls: 'bg-emerald-600',
    idCls: 'text-emerald-800',
    roleCls: 'text-emerald-900',
    stage: 3,
  },
  Active: {
    en: 'Active',
    hi: 'सक्रिय',
    msgEn: 'Active account',
    msgHi: 'सक्रिय खाता',
    badgeCls: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    bannerCls: 'border-emerald-200 bg-emerald-50/85',
    avatarCls: 'bg-emerald-600',
    idCls: 'text-emerald-800',
    roleCls: 'text-emerald-900',
    stage: 3,
  },
  Rejected: {
    en: 'Rejected',
    hi: 'अस्वीकृत',
    msgEn: 'Not approved — see remarks or contact support',
    msgHi: 'अस्वीकृत — विवरण देखें या सहायता टीम से संपर्क करें',
    badgeCls: 'bg-rose-50 border-rose-200 text-rose-700',
    bannerCls: 'border-rose-200 bg-rose-50',
    avatarCls: 'bg-[#DC2626]',
    idCls: 'text-rose-700',
    roleCls: 'text-rose-800',
    stage: -1,
  },
  Inactive: {
    en: 'Inactive',
    hi: 'निष्क्रिय',
    msgEn: 'Currently inactive',
    msgHi: 'वर्तमान में निष्क्रिय',
    badgeCls: 'bg-slate-100 border-slate-200 text-slate-700',
    bannerCls: 'border-slate-200 bg-slate-50',
    avatarCls: 'bg-slate-600',
    idCls: 'text-slate-700',
    roleCls: 'text-slate-700',
    stage: 0,
  },
  Archived: {
    en: 'Archived',
    hi: 'संग्रहीत',
    msgEn: 'Archived record',
    msgHi: 'संग्रहीत रिकॉर्ड',
    badgeCls: 'bg-slate-100 border-slate-200 text-slate-700',
    bannerCls: 'border-slate-200 bg-slate-50',
    avatarCls: 'bg-slate-600',
    idCls: 'text-slate-700',
    roleCls: 'text-slate-700',
    stage: 0,
  },
  Unsubscribed: {
    en: 'Unsubscribed',
    hi: 'सदस्यता समाप्त',
    msgEn: 'Newsletter paused',
    msgHi: 'न्यूज़लेटर सदस्यता बंद',
    badgeCls: 'bg-slate-100 border-slate-200 text-slate-700',
    bannerCls: 'border-slate-200 bg-slate-50',
    avatarCls: 'bg-slate-600',
    idCls: 'text-slate-700',
    roleCls: 'text-slate-700',
    stage: 0,
  },
};

function getStatusMeta(rawStatus) {
  const key = String(rawStatus || 'Pending').trim();
  return (
    STATUS_META[key] || {
      en: key || 'Pending',
      hi: key || 'लंबित',
      msgEn: '',
      msgHi: '',
      badgeCls: 'bg-slate-100 border-slate-200 text-slate-700',
      bannerCls: 'border-slate-200 bg-slate-50',
      avatarCls: 'bg-[#0B2C52]',
      idCls: 'text-slate-700',
      roleCls: 'text-slate-700',
      stage: 1,
    }
  );
}

const VOLUNTEER_AVAILABILITY_OPTIONS = [
  '2–4 hours/week',
  '5–8 hours/week',
  '10+ hours/week',
  'Weekend Only',
  'Weekends & Camp Drives',
];

export default function PortalAuthenticatedView({
  apiBase,
  token,
  user,
  portalData,
  onUserUpdated,
  onSignOut,
}) {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [activeTab, setActiveTab] = useState('profile');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    fullName: user.fullName || '',
    email: user.email || '',
    state: user.state || '',
    district: user.district || '',
    cityBlock: user.cityBlock || '',
    qualification: user.qualification || '',
    availability: user.availability || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPass, setSavingPass] = useState(false);

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', text: '' });
    setSavingProfile(true);
    try {
      const res = await fetch(`${apiBase}/api/auth/profile`, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not update profile');
      onUserUpdated(data.user);
      setEditingProfile(false);
      setFeedback({
        type: 'success',
        text: bi('Profile details saved successfully.', 'प्रोफ़ाइल विवरण सफलतापूर्वक सहेजा गया।'),
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleToggleNewsletterStatus = async () => {
    setFeedback({ type: '', text: '' });
    const nextStatus = user.status === 'Active' ? 'Unsubscribed' : 'Active';
    try {
      const res = await fetch(`${apiBase}/api/auth/profile`, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not update subscription');
      onUserUpdated(data.user);
      setFeedback({
        type: 'success',
        text: bi(`Subscription updated to ${nextStatus}.`, `सदस्यता स्थिति ${nextStatus} अपडेट की गई।`),
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', text: '' });
    setSavingPass(true);
    try {
      const res = await fetch(`${apiBase}/api/auth/password`, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify({
          ...(user.hasPassword ? { currentPassword } : {}),
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not update password');
      onUserUpdated(data.user);
      setCurrentPassword('');
      setNewPassword('');
      setFeedback({
        type: 'success',
        text: bi(
          'Portal password saved. You can now sign in with Mobile + Password anytime.',
          'पोर्टल पासवर्ड सहेजा गया। अब आप मोबाइल + पासवर्ड से भी लॉगिन कर सकते हैं।'
        ),
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSavingPass(false);
    }
  };

  const linkedApps = portalData?.linkedApplications || [];
  const openJobs = portalData?.openJobs || [];
  const upcomingEvents = portalData?.upcomingEvents || [];
  const statusMeta = getStatusMeta(user.status);
  const remarkText = String(user.rejectionReason || user.adminNotes || '').trim();
  const isRejected = statusMeta.stage === -1;
  const finalStepLabel =
    user.kind === 'volunteer'
      ? isRejected
        ? bi('Rejected', 'अस्वीकृत')
        : bi('Verified', 'सत्यापित')
      : isRejected
      ? bi('Rejected', 'अस्वीकृत')
      : bi('Approved', 'स्वीकृत');

  return (
    <div className="space-y-4">
      {/* Identity Header Banner */}
      <div className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${statusMeta.bannerCls}`}>
        <div className="flex items-start gap-3">
          <span className={`w-11 h-11 rounded-full text-white flex items-center justify-center font-black text-base shrink-0 ${statusMeta.avatarCls}`}>
            {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
          </span>
          <div>
            {user.registrationId && (
              <p className={`text-xs font-mono font-bold ${statusMeta.idCls}`}>{user.registrationId}</p>
            )}
            <h3 className="text-base font-black text-[#0B2C52]">{user.fullName}</h3>
            <p className={`text-xs font-semibold ${statusMeta.roleCls}`}>
              {user.assignedRole || user.category}
              {user.district ? ` • ${user.cityBlock ? `${user.cityBlock}, ` : ''}${user.district}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          {user.kind === 'volunteer' && (
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-extrabold shadow-xs transition"
            >
              <span>{bi('Survey Dashboard & Excel ->', 'सर्वेक्षण एवं एक्सेल पोर्टल ->')}</span>
            </Link>
          )}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border bg-white text-xs font-extrabold ${statusMeta.badgeCls
              .split(' ')
              .filter((c) => !c.startsWith('bg-'))
              .join(' ')} ${isHi ? 'font-devanagari' : ''}`}
          >
            {statusMeta.stage === 3 ? (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            ) : isRejected ? (
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Clock className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {bi('Status:', 'स्थिति:')} {bi(statusMeta.en, statusMeta.hi)}
            </span>
          </span>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] text-white text-xs font-bold transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{bi('Sign Out', 'लॉगआउट')}</span>
          </button>
        </div>
      </div>

      {/* Live Application Tracking Progress Strip */}
      {user.kind !== 'newsletter' && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {bi('Live Application Tracking', 'लाइव आवेदन स्थिति')}
            </span>
            <span className={`font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
              {bi(statusMeta.msgEn, statusMeta.msgHi)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* Step 1: Submitted */}
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className={`font-bold text-emerald-800 leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Submitted', 'आवेदन प्राप्त')}
              </span>
            </div>

            {/* Step 2: Under Review */}
            <div
              className={`rounded-lg border px-2.5 py-2 flex items-center gap-2 ${
                statusMeta.stage >= 2 || isRejected
                  ? 'border-sky-200 bg-sky-50 text-sky-700'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              {statusMeta.stage >= 2 || isRejected ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" />
              )}
              <span className={`font-bold leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {statusMeta.stage >= 2 || isRejected
                  ? bi('Reviewed', 'समीक्षित')
                  : bi('Under Review', 'समीक्षाधीन')}
              </span>
            </div>

            {/* Step 3: Approved / Verified / Rejected */}
            <div
              className={`rounded-lg border px-2.5 py-2 flex items-center gap-2 ${
                isRejected
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : statusMeta.stage === 3
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-500'
              }`}
            >
              {isRejected ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : statusMeta.stage === 3 ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" />
              )}
              <span className={`font-bold leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {finalStepLabel}
              </span>
            </div>
          </div>

          {user.kind === 'volunteer' && (
            <div className={`flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] font-semibold text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
              <span>
                {bi('Volunteer Portal Access:', 'स्वयंसेवक पोर्टल पहुँच:')}{' '}
                <strong
                  className={
                    user.loginApproved
                      ? 'text-emerald-700'
                      : user.loginApprovalStatus === 'Rejected'
                      ? 'text-rose-700'
                      : 'text-amber-800'
                  }
                >
                  {bi(
                    getStatusMeta(user.loginApprovalStatus || (user.loginApproved ? 'Approved' : 'Pending')).en,
                    getStatusMeta(user.loginApprovalStatus || (user.loginApproved ? 'Approved' : 'Pending')).hi
                  )}
                </strong>
              </span>
            </div>
          )}

          {remarkText && (
            <div className={`rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 ${isHi ? 'font-devanagari' : ''}`}>
              <span className="font-bold text-[#0B2C52]">{bi('Admin Remarks:', 'प्रशासनिक टिप्पणी:')} </span>
              <span>{remarkText}</span>
            </div>
          )}
        </div>
      )}

      {/* Portal Sub-Navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2.5 text-xs">
        <button
          type="button"
          onClick={() => {
            setActiveTab('profile');
            setFeedback({ type: '', text: '' });
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition ${
            activeTab === 'profile'
              ? 'bg-[#0B2C52] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          } ${isHi ? 'font-devanagari' : ''}`}
        >
          <User className="w-3.5 h-3.5" />
          <span>{bi('Profile & Status', 'प्रोफ़ाइल और स्थिति')}</span>
        </button>

        {user.kind !== 'newsletter' && user.kind !== 'quick' && (
          <button
            type="button"
            onClick={() => {
              setActiveTab('security');
              setFeedback({ type: '', text: '' });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition ${
              activeTab === 'security'
                ? 'bg-[#0B2C52] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            } ${isHi ? 'font-devanagari' : ''}`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{bi('Portal Password', 'पोर्टल पासवर्ड')}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setActiveTab('opportunities');
            setFeedback({ type: '', text: '' });
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition ${
            activeTab === 'opportunities'
              ? 'bg-[#0B2C52] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          } ${isHi ? 'font-devanagari' : ''}`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>{bi('Programs & Opportunities', 'कार्यक्रम और अवसर')}</span>
        </button>
      </div>

      {feedback.text && (
        <div
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold border ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Tab 1: Profile & Status */}
      {activeTab === 'profile' && (
        <div className="space-y-3 text-xs">
          {user.kind === 'newsletter' ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-slate-400 font-semibold">{bi('Subscribed Email', 'पंजीकृत ईमेल')}</p>
                <p className="font-bold text-[#0B2C52] text-sm mt-0.5">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={handleToggleNewsletterStatus}
                className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold transition"
              >
                {user.status === 'Active'
                  ? bi('Pause / Unsubscribe', 'सदस्यता रोकें')
                  : bi('Reactivate Updates', 'सदस्यता पुनः सक्रिय करें')}
              </button>
            </div>
          ) : editingProfile ? (
            <form onSubmit={handleSaveProfile} className="grid sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block font-bold text-slate-700 mb-1">{bi('Full Name', 'पूरा नाम')}</label>
                <input
                  type="text"
                  required
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              {user.kind !== 'quick' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{bi('Email Address', 'ईमेल')}</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{bi('State', 'राज्य')}</label>
                    <input
                      type="text"
                      value={profileForm.state}
                      onChange={(e) => setProfileForm({ ...profileForm, state: e.target.value })}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{bi('District', 'जिला')}</label>
                    <input
                      type="text"
                      value={profileForm.district}
                      onChange={(e) => setProfileForm({ ...profileForm, district: e.target.value })}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{bi('City / Block', 'शहर / ब्लॉक')}</label>
                    <input
                      type="text"
                      value={profileForm.cityBlock}
                      onChange={(e) => setProfileForm({ ...profileForm, cityBlock: e.target.value })}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{bi('Qualification', 'योग्यता')}</label>
                    <input
                      type="text"
                      value={profileForm.qualification}
                      onChange={(e) => setProfileForm({ ...profileForm, qualification: e.target.value })}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  {user.kind === 'volunteer' && (
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {bi('Available Hours per Week', 'साप्ताहिक उपलब्ध समय (घंटे)')}
                      </label>
                      <select
                        value={profileForm.availability}
                        onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                      >
                        <option value="">{bi('Select Availability', 'उपलब्ध समय चुनें')}</option>
                        {user.availability === 'Flexible' && (
                          <option value="Flexible">{bi('Flexible (Legacy Record)', 'लचीला (पूर्व रिकॉर्ड)')}</option>
                        )}
                        {VOLUNTEER_AVAILABILITY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </>
              )}

              <div className="sm:col-span-2 flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white font-bold text-slate-700"
                >
                  {bi('Cancel', 'रद्द करें')}
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F26522] text-white font-bold"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingProfile ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save Changes', 'परिवर्तन सहेजें')}</span>
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-400 font-semibold">{bi('Mobile Number', 'मोबाइल नंबर')}</p>
                  <p className="font-bold text-[#0B2C52] mt-1">+91 {user.mobile}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-400 font-semibold">{bi('Email Address', 'ईमेल पता')}</p>
                  <p className="font-bold text-[#0B2C52] mt-1 truncate">{user.email || '—'}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-400 font-semibold">{bi('Qualification', 'शैक्षणिक योग्यता')}</p>
                  <p className="font-bold text-[#0B2C52] mt-1">{user.qualification || '—'}</p>
                </div>
                {user.kind === 'volunteer' && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-slate-400 font-semibold">{bi('Volunteer Availability', 'स्वयंसेवक उपलब्धता')}</p>
                    <p className="font-bold text-[#0B2C52] mt-1">{user.availability || 'Flexible'}</p>
                  </div>
                )}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 sm:col-span-2 lg:col-span-3">
                  <p className="text-slate-400 font-semibold mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F26522]" />
                    <span>{bi('Location & Areas of Interest', 'स्थान और रुचि क्षेत्र')}</span>
                  </p>
                  <p className="font-bold text-[#0B2C52] mb-2">
                    {[user.cityBlock, user.district, user.state].filter(Boolean).join(', ') || '—'}
                  </p>
                  {user.areasOfInterest?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {user.areasOfInterest.map((area) => (
                        <span
                          key={area}
                          className="px-2.5 py-0.5 rounded-full bg-[#E1EFFB] text-[#0B2C52] font-bold text-[11px]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingProfile(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-bold text-[#0B2C52]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{bi('Edit Profile Details', 'प्रोफ़ाइल संपादित करें')}</span>
                </button>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Award className="w-4 h-4 text-[#16A34A]" />
                  {bi('Registered:', 'पंजीकरण:')}{' '}
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN') : '—'}
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Tab 2: Set / Change Optional Password */}
      {activeTab === 'security' && (
        <form onSubmit={handleSavePassword} className="max-w-md space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p className="font-semibold text-slate-600">
            {user.hasPassword
              ? bi('Update your optional portal login password.', 'अपना पोर्टल पासवर्ड बदलें।')
              : bi(
                  'Set an optional password so you can also sign in using Mobile + Password without needing your Registration ID.',
                  'एक वैकल्पिक पासवर्ड सेट करें ताकि आप मोबाइल + पासवर्ड से भी लॉगिन कर सकें।'
                )}
          </p>
          {user.hasPassword && (
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {bi('Current Password *', 'वर्तमान पासवर्ड *')}
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2"
              />
            </div>
          )}
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {bi('New Password (min 6 characters) *', 'नया पासवर्ड (कम से कम 6 अक्षर) *')}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2"
            />
          </div>
          <button
            type="submit"
            disabled={savingPass}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{savingPass ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save Password', 'पासवर्ड सहेजें')}</span>
          </button>
        </form>
      )}

      {/* Tab 3: Linked Applications, Live Jobs & Upcoming Events */}
      {activeTab === 'opportunities' && (
        <div className="space-y-4 text-xs">
          {linkedApps.length > 0 && (
            <div>
              <h4 className="font-bold text-[#0B2C52] mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>{bi('Your Registrations Linked to Mobile', 'आपके मोबाइल से जुड़े पंजीकरण')}</span>
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {linkedApps.map((appItem, idx) => {
                  const appMeta = getStatusMeta(appItem.status);
                  return (
                    <div key={`${appItem.registrationId}-${idx}`} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono font-bold text-[#0B2C52]">{appItem.registrationId}</p>
                        <p className="text-slate-600">{appItem.category}</p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border font-bold ${appMeta.badgeCls} ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(appMeta.en, appMeta.hi)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-[#0B2C52] mb-2 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#F26522]" />
                <span>{bi('Latest Open Jobs', 'नवीनतम रोजगार अवसर')}</span>
              </h4>
              {openJobs.length === 0 ? (
                <p className="text-slate-500">No active jobs listed.</p>
              ) : (
                <ul className="space-y-2">
                  {openJobs.slice(0, 3).map((job) => (
                    <li key={job._id} className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <p className="font-bold text-slate-800">{job.titleEn}</p>
                      <p className="text-[11px] text-slate-500">{job.companyEn} &bull; {job.location}</p>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/employment-portal" className="inline-block mt-2.5 font-bold text-[#F26522] hover:underline">
                {bi('View Employment Portal ->', 'रोजगार पोर्टल देखें ->')}
              </Link>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-[#0B2C52] mb-2 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#6D28D9]" />
                <span>{bi('Upcoming Camps & Events', 'आगामी शिविर एवं कार्यक्रम')}</span>
              </h4>
              {upcomingEvents.length === 0 ? (
                <p className="text-slate-500">No upcoming events.</p>
              ) : (
                <ul className="space-y-2">
                  {upcomingEvents.slice(0, 3).map((ev) => (
                    <li key={ev._id} className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <p className="font-bold text-slate-800">{ev.titleEn}</p>
                      <p className="text-[11px] text-slate-500">
                        {new Date(ev.eventDate).toLocaleDateString('en-IN')} &bull; {ev.locationEn}
                      </p>
                    </li>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
                  ))}
                </ul>
              )}
              <Link href="/initiatives" className="inline-block mt-2.5 font-bold text-[#0B2C52] hover:underline">
                {bi('Explore Initiatives ->', 'हमारी पहलें देखें ->')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
