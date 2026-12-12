'use client';

import React from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const STATUS_STYLES = {
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Open: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Sent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Upcoming: 'bg-sky-50 text-sky-700 border-sky-200',
  Ongoing: 'bg-sky-50 text-sky-700 border-sky-200',
  Reviewed: 'bg-blue-50 text-blue-700 border-blue-200',
  Draft: 'bg-slate-100 text-slate-700 border-slate-200',
  Paused: 'bg-amber-50 text-amber-700 border-amber-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  Closed: 'bg-rose-50 text-rose-700 border-rose-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  Inactive: 'bg-slate-100 text-slate-600 border-slate-200',
  Archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function StatusBadge({ status }) {
  const cls = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${cls}`}>
      {status || 'Pending'}
    </span>
  );
}

export function AdminModal({ open, title, onClose, children, maxWidth = 'max-w-xl' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} my-auto overflow-hidden`}>
        <div className="bg-[#0B2C52] text-white px-5 py-3.5 flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold truncate pr-3">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 max-h-[82vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function SectionToolbar({
  title,
  subtitle,
  search,
  onSearchChange,
  searchPlaceholder,
  primaryLabel,
  onPrimary,
  children,
}) {
  const { lang } = useLanguage();
  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className={`text-base sm:text-lg font-extrabold text-[#0B2C52] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
            {title}
          </h2>
          {subtitle && (
            <p className={`text-xs text-slate-500 mt-0.5 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {subtitle}
            </p>
          )}
        </div>
        {primaryLabel && onPrimary && (
          <button
            type="button"
            onClick={onPrimary}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white text-xs font-bold shadow-sm transition shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{primaryLabel}</span>
          </button>
        )}
      </div>

      {(onSearchChange || children) && (
        <div className="flex flex-col md:flex-row md:items-center gap-2.5 pt-1">
          {onSearchChange && (
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder || 'Search...'}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B2C52]"
              />
            </div>
          )}
          {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
        </div>
      )}
    </div>
  );
}
