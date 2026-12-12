'use client';

import React, { useState } from 'react';
import { FileCheck2, Loader2, Paperclip, X } from 'lucide-react';
import { uploadFileToApi } from '@/utils/fileUpload';

/**
 * Bilingual reusable file uploader storing files via /api/uploads.
 */
export default function FileUploadField({
  label,
  hint,
  accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.webp',
  apiBase,
  category = 'general',
  visibility = 'private',
  value = null,
  multiple = false,
  onChange,
  isHi = false,
  bi,
}) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleSelect = async (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = '';
    if (picked.length === 0) return;

    setErr('');
    setUploading(true);
    try {
      if (multiple) {
        const current = Array.isArray(value) ? value : [];
        const uploaded = [];
        for (const f of picked.slice(0, Math.max(1, 5 - current.length))) {
          const saved = await uploadFileToApi(f, { apiBase, category, visibility });
          if (saved) uploaded.push(saved);
        }
        onChange?.([...current, ...uploaded].slice(0, 5));
      } else {
        const saved = await uploadFileToApi(picked[0], { apiBase, category, visibility });
        onChange?.(saved);
      }
    } catch (error) {
      setErr(error.message || bi('Upload failed.', 'अपलोड विफल रहा।'));
    } finally {
      setUploading(false);
    }
  };

  const items = multiple ? (Array.isArray(value) ? value : []) : value ? [value] : [];

  return (
    <div className="space-y-1.5">
      {label && (
        <span className={`block text-[12px] font-bold leading-tight text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
          {label}
        </span>
      )}

      <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 hover:border-[#F26522] transition">
        {uploading ? (
          <Loader2 className="w-4 h-4 text-[#F26522] animate-spin shrink-0" />
        ) : (
          <Paperclip className="w-4 h-4 text-[#0B2C52] shrink-0" />
        )}
        <div className="min-w-0 flex-1">
          <p className={`text-[11.5px] font-bold text-[#0B2C52] truncate ${isHi ? 'font-devanagari' : ''}`}>
            {uploading
              ? bi('Uploading file...', 'फ़ाइल अपलोड हो रही है...')
              : items.length > 0 && !multiple
              ? items[0].fileName
              : bi('Choose file to upload', 'फ़ाइल चुनें')}
          </p>
          <p className="text-[10px] text-slate-500">
            {hint || bi('PDF, DOC, DOCX, JPG, PNG (Max 2 MB)', 'PDF, DOC, DOCX, JPG, PNG (अधिकतम 2 MB)')}
          </p>
        </div>
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={uploading}
          onChange={handleSelect}
          className="sr-only"
        />
      </label>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, idx) => (
            <span
              key={item.fileId || idx}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
            >
              <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
              <span className="max-w-[180px] truncate">{item.fileName}</span>
              <span className="text-[10px] text-emerald-700/80">({Math.max(1, Math.round((item.size || 0) / 1024))} KB)</span>
              <button
                type="button"
                aria-label={bi('Remove file', 'फ़ाइल हटाएँ')}
                onClick={() => {
                  if (multiple) {
                    onChange?.(items.filter((_, i) => i !== idx));
                  } else {
                    onChange?.(null);
                  }
                }}
                className="p-0.5 rounded-full hover:bg-emerald-200/70"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {err && <p className="text-[11px] font-semibold text-rose-600">{err}</p>}
    </div>
  );
}
