'use client';

import React from 'react';

export default function RegistrationPasswordFields({ password, confirmation, onPasswordChange, onConfirmationChange, bi, isHi, idPrefix }) {
  const inputClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-800 outline-none focus:border-[#0B2C52] focus:ring-2 focus:ring-[#0B2C52]/15';
  const labelClass = `mb-1.5 block text-[12px] font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`;
  return (
    <div className="space-y-3">
      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-password`}>
          {bi('Create password', 'पासवर्ड बनाएं')} <span className="text-rose-600" aria-hidden="true">*</span>
        </label>
        <input id={`${idPrefix}-password`} type="password" autoComplete="new-password" required minLength={6} maxLength={128} value={password} onChange={(e) => onPasswordChange(e.target.value)} className={inputClass} aria-describedby={`${idPrefix}-password-help`} />
        <p id={`${idPrefix}-password-help`} className="mt-1 text-xs text-slate-500">{bi('Use 6 to 128 characters.', '6 से 128 अक्षरों का उपयोग करें।')}</p>
      </div>
      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-confirm-password`}>
          {bi('Confirm password', 'पासवर्ड की पुष्टि करें')} <span className="text-rose-600" aria-hidden="true">*</span>
        </label>
        <input id={`${idPrefix}-confirm-password`} type="password" autoComplete="new-password" required minLength={6} maxLength={128} value={confirmation} onChange={(e) => onConfirmationChange(e.target.value)} className={inputClass} />
      </div>
    </div>
  );
}
