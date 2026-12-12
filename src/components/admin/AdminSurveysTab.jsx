'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Download, FileSpreadsheet, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { API_BASE, adminFetch, getAdminToken } from './adminApi';
import { SectionToolbar } from './AdminSharedUi';
import SurveyExcelGrid from '@/components/volunteer/SurveyExcelGrid';

export default function AdminSurveysTab({ onNotify, onUnauthorized }) {
  const { bi } = useLanguage();
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [villages, setVillages] = useState([]);
  const [village, setVillage] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const loadSurveys = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (village && village !== 'All') params.set('village', village);

      const data = await adminFetch(`/api/admin/surveys?${params.toString()}`, {}, onUnauthorized);
      setItems(data.items || []);
      setStats(data.stats || {});
      setVillages(data.villages || []);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search, village, onNotify, onUnauthorized]);

  useEffect(() => {
    loadSurveys();
  }, [loadSurveys]);

  const handleExportWorkbook = async () => {
    setExporting(true);
    try {
      const token = getAdminToken();
      const params = new URLSearchParams();
      if (village && village !== 'All') params.set('village', village);
      const res = await fetch(`${API_BASE}/api/admin/surveys/export?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Failed to export consolidated survey Excel workbook');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gram-parivar-surveys-admin.xlsx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      onNotify?.(bi('Consolidated Excel workbook downloaded.', 'समेकित एक्सेल फाइल डाउनलोड हो गई।'), 'success');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: bi('Families Surveyed', 'सर्वेक्षित परिवार'), val: stats.familiesSurveyed || 0 },
          { label: bi('Total Members', 'कुल सदस्य'), val: stats.totalMembersCovered || 0 },
          { label: bi('Unemployed / Dropouts', 'बेरोजगार / पढ़ाई छोड़े'), val: (stats.unemployedCount || 0) + (stats.dropoutCount || 0) },
          { label: bi('Health Cases', 'स्वास्थ्य मामले'), val: stats.healthCasesCount || 0 },
        ].map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
            <p className="text-2xl font-black text-[#0B2C52]">{c.val}</p>
            <p className="text-xs font-semibold text-slate-600 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      <SectionToolbar
        title={bi('Gram Parivar Surveys (Volunteer Field Data)', 'ग्राम परिवार सर्वेक्षण डेटा (स्वयंसेवक फील्ड शीट)')}
        subtitle={bi(
          'Consolidated family survey rows submitted by approved Volunteers across villages',
          'अनुमोदित स्वयंसेवकों द्वारा दर्ज सभी ग्रामों का परिवार सर्वेक्षण विवरण'
        )}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={bi('Search head name, village, mobile, volunteer ID...', 'मुखिया, ग्राम, मोबाइल या स्वयंसेवक आईडी खोजें...')}
      >
        <select
          value={village}
          onChange={(e) => setVillage(e.target.value)}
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
          disabled={exporting || items.length === 0}
          onClick={handleExportWorkbook}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-50 text-white text-xs font-bold transition"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{exporting ? 'Exporting...' : bi('Download Excel (.xlsx)', 'एक्सेल डाउनलोड (.xlsx)')}</span>
        </button>
      </SectionToolbar>

      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
          <span>{bi('Loading surveys...', 'सर्वेक्षण डेटा लोड हो रहा है...')}</span>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
            <FileSpreadsheet className="w-4 h-4 text-[#16A34A]" />
            <span>{bi(`Showing ${items.length} family records (Columns A–AF)`, `${items.length} परिवार प्रविष्टियाँ (कॉलम A–AF)`)}</span>
          </p>
          <SurveyExcelGrid items={items} showVolunteerMeta />
        </div>
      )}
    </div>
  );
}
