'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Download,
  FileSpreadsheet,
  HeartPulse,
  Loader2,
  LogOut,
  PlusCircle,
  Search,
  ShieldCheck,
  Table2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import PortalBrandHeader from '@/components/PortalBrandHeader';
import FamilySurveyForm from '@/components/volunteer/FamilySurveyForm';
import SurveyExcelGrid from '@/components/volunteer/SurveyExcelGrid';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';
const PORTAL_TOKEN_KEY = 'fff_portal_token';

export default function VolunteerPortalPage() {
  const router = useRouter();
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [token, setToken] = useState('');
  const [volunteer, setVolunteer] = useState(null);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('entry'); // 'entry' | 'sheet'
  const [surveys, setSurveys] = useState([]);
  const [stats, setStats] = useState({
    familiesSurveyed: 0,
    totalMembersCovered: 0,
    unemployedCount: 0,
    dropoutCount: 0,
    healthCasesCount: 0,
  });
  const [villages, setVillages] = useState([]);
  const [villageFilter, setVillageFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loadingSurveys, setLoadingSurveys] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const loadSurveys = useCallback(
    async (authToken, qVal = '', villageVal = 'All') => {
      if (!authToken) return;
      setLoadingSurveys(true);
      try {
        const params = new URLSearchParams();
        if (qVal.trim()) params.set('q', qVal.trim());
        if (villageVal && villageVal !== 'All') params.set('village', villageVal);

        const res = await fetch(`${API_BASE}/api/volunteers/surveys?${params.toString()}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not load surveys');
        setSurveys(data.items || []);
        if (data.stats) setStats(data.stats);
        if (Array.isArray(data.villages)) setVillages(data.villages);
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        setLoadingSurveys(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let saved = '';
    try {
      saved = window.localStorage.getItem(PORTAL_TOKEN_KEY) || '';
    } catch {
      saved = '';
    }

    if (!saved) {
      setCheckingAuth(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${saved}` },
        });
        const data = await res.json();
        if (!res.ok || !data.user) {
          throw new Error(data.message || 'Session expired or pending Admin approval.');
        }
        if (data.user.kind !== 'volunteer') {
          throw new Error(
            bi(
              'Survey workspace is accessible only with an approved Volunteer account.',
              'सर्वेक्षण पोर्टल केवल अनुमोदित स्वयंसेवक खाते के लिए उपलब्ध है।'
            )
          );
        }
        setToken(saved);
        setVolunteer(data.user);
      } catch (err) {
        setAuthError(err.message);
        try {
          window.localStorage.removeItem(PORTAL_TOKEN_KEY);
        } catch {
          // Ignore storage error
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [bi]);

  useEffect(() => {
    if (token && volunteer) {
      loadSurveys(token, search, villageFilter);
    }
  }, [token, volunteer, search, villageFilter, loadSurveys]);

  const handleSignOut = async () => {
    if (token) {
      fetch(`${API_BASE}/api/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    try {
      window.localStorage.removeItem(PORTAL_TOKEN_KEY);
    } catch {
      // Ignore storage error
    }
    router.push('/login?type=Volunteer');
  };

  const handleSaveSurvey = async (payload) => {
    setSubmitting(true);
    try {
      const endpoint = editingRow
        ? `${API_BASE}/api/volunteers/surveys/${editingRow._id}`
        : `${API_BASE}/api/volunteers/surveys`;
      const method = editingRow ? 'PATCH' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not save family survey.');

      showToast(
        editingRow
          ? bi('Family entry updated in survey sheet.', 'परिवार प्रविष्टि अपडेट की गई।')
          : bi(`Family #${data.item?.serialNo || ''} saved to Excel sheet.`, `परिवार सर्वेक्षण #${data.item?.serialNo || ''} शीट में सहेजा गया।`),
        'success'
      );
      setEditingRow(null);
      await loadSurveys(token, search, villageFilter);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditRow = (row) => {
    setEditingRow(row);
    setActiveTab('entry');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const handleDeleteRow = async (row) => {
    if (
      !window.confirm(
        bi(
          `Delete survey entry #${row.serialNo} (${row.headName})?`,
          `क्या आप प्रविष्टि #${row.serialNo} (${row.headName}) को हटाना चाहते हैं?`
        )
      )
    ) {
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/volunteers/surveys/${row._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      showToast(bi('Survey row deleted.', 'प्रविष्टि हटाई गई।'), 'success');
      if (editingRow?._id === row._id) setEditingRow(null);
      await loadSurveys(token, search, villageFilter);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDownloadExcel = async () => {
    setExporting(true);
    try {
      const params = new URLSearchParams();
      if (villageFilter && villageFilter !== 'All') params.set('village', villageFilter);

      const res = await fetch(`${API_BASE}/api/volunteers/surveys/export?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(bi('Excel download failed.', 'एक्सेल डाउनलोड विफल रहा।'));

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeId = String(volunteer?.volunteerId || 'volunteer').replace(/[^a-zA-Z0-9_-]/g, '');
      a.download = `gram-parivar-survey-${safeId}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(
        bi('Excel workbook (.xlsx) downloaded cleanly!', 'एक्सेल फाइल (.xlsx) डाउनलोड हो गई!'),
        'success'
      );
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col">
      <PortalBrandHeader />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-5 sm:py-7 space-y-5">
        {checkingAuth ? (
          <div className="bg-white rounded-2xl border border-slate-200 py-20 flex flex-col items-center justify-center gap-3 text-xs text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-[#0B2C52]" />
            <span>{bi('Loading Volunteer Workspace...', 'स्वयंसेवक डैशबोर्ड लोड हो रहा है...')}</span>
          </div>
        ) : !volunteer ? (
          <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 text-[#F26522] flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className={`text-xl font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              {bi('Approved Volunteer Login Required', 'अनुमोदित स्वयंसेवक लॉगिन आवश्यक')}
            </h1>
            <p className={`text-xs sm:text-sm text-slate-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
              {authError ||
                bi(
                  'Please sign in with an Admin-approved Volunteer account to access the Gram Parivar Survey Portal and Excel Sheet export.',
                  'ग्राम परिवार सर्वेक्षण फॉर्म और एक्सेल शीट निर्यात का उपयोग करने के लिए कृपया अपने अनुमोदित स्वयंसेवक खाते से लॉगिन करें।'
                )}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/login?type=Volunteer"
                className="px-5 py-2.5 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs sm:text-sm font-bold shadow transition"
              >
                {bi('Sign In as Volunteer', 'स्वयंसेवक लॉगिन करें')}
              </Link>
              <Link
                href="/registration?type=Volunteer"
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-[#0B2C52] text-xs sm:text-sm font-bold hover:bg-slate-50 transition"
              >
                {bi('Register as Volunteer', 'नया स्वयंसेवक पंजीकरण')}
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* 1. Volunteer Dashboard Identity Header */}
            <section className="rounded-2xl bg-gradient-to-r from-[#082346] via-[#0B2C52] to-[#13427A] text-white p-5 sm:p-6 shadow-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-lg font-black text-[#FACC15] shrink-0">
                    {volunteer.fullName?.charAt(0)?.toUpperCase() || 'V'}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white/15 text-[#FACC15]">
                        {volunteer.volunteerId}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {bi('Admin Approved Volunteer', 'एडमिन अनुमोदित स्वयंसेवक')}
                      </span>
                    </div>
                    <h1 className={`text-xl sm:text-2xl font-black mt-1.5 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(
                        `${volunteer.fullName} — Volunteer Survey Dashboard`,
                        `${volunteer.fullName} — स्वयंसेवक ग्राम सर्वेक्षण डैशबोर्ड`
                      )}
                    </h1>
                    <p className={`text-xs text-sky-200 mt-0.5 ${isHi ? 'font-devanagari' : ''}`}>
                      {volunteer.assignedRole || 'Field Volunteer'} &bull; {volunteer.cityBlock},{' '}
                      {volunteer.district}, {volunteer.state}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={exporting || stats.familiesSurveyed === 0}
                    onClick={handleDownloadExcel}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold shadow transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {exporting
                        ? bi('Generating Excel...', 'एक्सेल बन रही है...')
                        : bi('Download Excel (.xlsx)', 'एक्सेल डाउनलोड करें (.xlsx)')}
                    </span>
                  </button>

                  <Link
                    href="/login"
                    className="px-3.5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                  >
                    {bi('Account & Password', 'प्रोफ़ाइल व पासवर्ड')}
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-rose-600/90 hover:bg-rose-700 text-xs font-bold text-white transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{bi('Sign Out', 'लॉगआउट')}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Volunteer Survey KPI Summary Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  en: 'Families Surveyed',
                  hi: 'कुल सर्वेक्षित परिवार',
                  val: stats.familiesSurveyed,
                  Icon: ClipboardList,
                  color: '#0B2C52',
                  bg: '#E1EFFB',
                },
                {
                  en: 'Total Members Covered',
                  hi: 'कुल परिवार सदस्य',
                  val: stats.totalMembersCovered,
                  Icon: Users,
                  color: '#16A34A',
                  bg: '#DCFCE7',
                },
                {
                  en: 'Unemployed & Dropouts',
                  hi: 'बेरोजगार / पढ़ाई छोड़े युवा',
                  val: Number(stats.unemployedCount || 0) + Number(stats.dropoutCount || 0),
                  Icon: UserCheck,
                  color: '#EA580C',
                  bg: '#FFEDD5',
                },
                {
                  en: 'Health Cases Recorded',
                  hi: 'स्वास्थ्य / बीमारी मामले',
                  val: stats.healthCasesCount,
                  Icon: HeartPulse,
                  color: '#DB2777',
                  bg: '#FCE7F3',
                },
              ].map((card) => {
                const Icon = card.Icon;
                return (
                  <div
                    key={card.en}
                    className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3.5"
                  >
                    <div
                      className="ff-tint-card w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ '--ff-card-tint': card.bg }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-2xl font-black text-[#0B2C52] leading-none">{card.val}</p>
                      <p className={`text-xs font-semibold text-slate-600 mt-1 truncate ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(card.en, card.hi)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* 3. Workspace View Tabs + Toolbar */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('entry')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold transition ${
                    activeTab === 'entry'
                      ? 'bg-[#F26522] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  } ${isHi ? 'font-devanagari' : ''}`}
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{bi('Survey Entry Form + Sheet', 'नया सर्वेक्षण फॉर्म + शीट')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('sheet')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold transition ${
                    activeTab === 'sheet'
                      ? 'bg-[#0B2C52] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  } ${isHi ? 'font-devanagari' : ''}`}
                >
                  <Table2 className="w-4 h-4" />
                  <span>
                    {bi(`Excel Sheet View (${surveys.length})`, `एक्सेल शीट व्यू (${surveys.length})`)}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[190px]">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={bi('Search head, phone, village, problem...', 'मुखिया, फोन, ग्राम या समस्या खोजें...')}
                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 text-xs"
                  />
                </div>

                <select
                  value={villageFilter}
                  onChange={(e) => setVillageFilter(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold bg-white text-slate-700"
                >
                  <option value="All">{bi('All Villages', 'सभी ग्राम')}</option>
                  {villages.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={exporting || surveys.length === 0}
                  onClick={handleDownloadExcel}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-50 text-white text-xs font-bold transition"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{bi('Export .xlsx', '.xlsx डाउनलोड')}</span>
                </button>
              </div>
            </div>

            {/* 4. Survey Form (when on Entry tab) */}
            {activeTab === 'entry' && (
              <FamilySurveyForm
                initialDistrict={volunteer.district || ''}
                initialBlock={volunteer.cityBlock || ''}
                editingRecord={editingRow}
                onCancelEdit={() => setEditingRow(null)}
                onSubmitSurvey={handleSaveSurvey}
                submitting={submitting}
              />
            )}

            {/* 5. Live Excel-Like Data Grid (Columns A - AF matching sheet) */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className={`text-sm sm:text-base font-black text-[#0B2C52] flex items-center gap-2 ${isHi ? 'font-devanagari' : ''}`}>
                  <FileSpreadsheet className="w-5 h-5 text-[#16A34A]" />
                  <span>
                    {bi(
                      `Gram Parivar Survey Sheet (${surveys.length} Families)`,
                      `ग्राम परिवार सर्वेक्षण शीट (${surveys.length} परिवार)`
                    )}
                  </span>
                </h2>
                <span className="text-[11px] text-slate-500">
                  {bi('Scroll horizontally to view all 32 Excel columns (A–AF)', 'सभी 32 एक्सेल कॉलम (A–AF) देखने के लिए दाएँ स्क्रॉल करें')}
                </span>
              </div>

              {loadingSurveys ? (
                <div className="bg-white rounded-xl border border-slate-200 py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
                  <span>{bi('Loading survey sheet...', 'सर्वेक्षण शीट लोड हो रही है...')}</span>
                </div>
              ) : (
                <SurveyExcelGrid
                  items={surveys}
                  onEditRow={handleEditRow}
                  onDeleteRow={handleDeleteRow}
                />
              )}
            </section>
          </>
        )}
      </main>

      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-xl text-xs font-bold border ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white border-rose-700'
              : 'bg-[#0B2C52] text-white border-sky-700'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-rose-200 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white py-3 text-center text-xs text-slate-500">
        {bi('© 2026 Future Forge. All Rights Reserved.', '© 2026 फ्यूचर फोर्ज — सर्वाधिकार सुरक्षित।')}
      </footer>
    </div>
  );
}
