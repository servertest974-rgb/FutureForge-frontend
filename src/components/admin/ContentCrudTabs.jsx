'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Edit3, Trash2, Loader2, ExternalLink, MapPin, Calendar, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { adminFetch } from './adminApi';
import { AdminModal, SectionToolbar, StatusBadge } from './AdminSharedUi';
import {
  JobVacanciesReviewPanel,
  GuestBlogReviewPanel,
  BlogCommentsReviewPanel,
} from './SubmissionsInboxTab';
import { ADMIN_BLOG_CATEGORY_OPTIONS } from '@/data/blogCategories';
import RegistrationsManager from './RegistrationsManager';

function ResourceCrudPanel({
  endpoint,
  fixedCategory = '',
  title,
  subtitle,
  primaryLabel,
  fields,
  columns,
  defaultValues,
  autoOpenModal = false,
  onModalHandled,
  onNotify,
  onUnauthorized,
  onDataChanged,
}) {
  const { bi } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState(defaultValues);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (fixedCategory) params.set('category', fixedCategory);
      const qs = params.toString() ? `?${params.toString()}` : '';
      const data = await adminFetch(`${endpoint}${qs}`, {}, onUnauthorized);
      setItems(data.items || []);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [endpoint, fixedCategory, search, onNotify, onUnauthorized]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (autoOpenModal) {
      setEditingItem(null);
      setFormState(defaultValues);
      setModalOpen(true);
      onModalHandled?.();
    }
  }, [autoOpenModal, defaultValues, onModalHandled]);

  const openCreate = () => {
    setEditingItem(null);
    setFormState(defaultValues);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    const next = { ...defaultValues };
    for (const f of fields) {
      let val = item[f.name];
      if (f.type === 'date' && val) {
        val = new Date(val).toISOString().slice(0, 10);
      }
      next[f.name] = val ?? defaultValues[f.name] ?? '';
    }
    setFormState(next);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingItem) {
        await adminFetch(
          `${endpoint}/${editingItem._id}`,
          { method: 'PATCH', body: JSON.stringify(formState) },
          onUnauthorized
        );
        onNotify?.(bi('Updated successfully.', 'सफलतापूर्वक अपडेट किया गया।'), 'success');
      } else {
        await adminFetch(
          endpoint,
          { method: 'POST', body: JSON.stringify(formState) },
          onUnauthorized
        );
        onNotify?.(bi('Created successfully.', 'सफलतापूर्वक जोड़ा गया।'), 'success');
      }
      setModalOpen(false);
      await load();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(bi('Delete this item?', 'क्या आप इसे हटाना चाहते हैं?'))) return;
    try {
      await adminFetch(`${endpoint}/${item._id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Deleted successfully.', 'सफलतापूर्वक हटाया गया।'), 'success');
      await load();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <SectionToolbar
        title={title}
        subtitle={subtitle}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={bi('Search records...', 'खोजें...')}
        primaryLabel={primaryLabel}
        onPrimary={openCreate}
      />

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
            <span>{bi('Loading records...', 'लोड हो रहा है...')}</span>
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">
            {bi('No entries yet. Click the button above to create one.', 'कोई प्रविष्टि नहीं मिली।')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} className="py-3 px-4 font-bold">
                      {col.label}
                    </th>
                  ))}
                  <th className="py-3 px-4 font-bold text-right">{bi('Actions', 'कार्रवाई')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/70">
                    {columns.map((col) => (
                      <td key={col.key} className="py-3 px-4">
                        {col.render ? col.render(item) : item[col.key] || '—'}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0B2C52] hover:text-white text-slate-700 font-semibold transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{bi('Edit', 'संपादित')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        aria-label="Delete"
                        className="inline-flex items-center p-1.5 rounded-md bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={modalOpen}
        title={editingItem ? bi('Update Entry', 'प्रविष्टि संपादित करें') : primaryLabel}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fields.map((f) => (
              <div key={f.name} className={f.fullWidth ? 'sm:col-span-2' : ''}>
                <label className="block font-bold text-slate-700 mb-1">
                  {f.label} {f.required ? '*' : ''}
                </label>
                {f.type === 'select' ? (
                  <select
                    value={formState[f.name] ?? ''}
                    onChange={(e) => setFormState({ ...formState, [f.name]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  >
                    {f.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={f.required}
                    value={formState[f.name] ?? ''}
                    onChange={(e) => setFormState({ ...formState, [f.name]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                ) : f.type === 'checkbox' ? (
                  <label className="inline-flex items-center gap-2 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(formState[f.name])}
                      onChange={(e) => setFormState({ ...formState, [f.name]: e.target.checked })}
                      className="rounded border-slate-300 text-[#0B2C52]"
                    />
                    <span className="font-semibold text-slate-700">{f.helper || f.label}</span>
                  </label>
                ) : (
                  <input
                    type={f.type || 'text'}
                    required={f.required}
                    value={formState[f.name] ?? ''}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        [f.name]: f.type === 'number' ? Number(e.target.value) : e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 font-bold"
            >
              {bi('Cancel', 'रद्द करें')}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold"
            >
              {saving ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save', 'सहेजें')}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}

export function EmploymentTab({ autoOpenModal, onModalHandled, onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  const [subTab, setSubTab] = useState('listings');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
        <button
          type="button"
          onClick={() => setSubTab('listings')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'listings' ? 'bg-[#0B2C52] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Live Job Listings', 'सक्रिय नौकरियाँ')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('vacancies')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'vacancies' ? 'bg-[#F26522] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Submitted Vacancies (Form 05)', 'प्राप्त रिक्तियाँ (फॉर्म 05)')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('employers')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'employers' ? 'bg-[#15803D] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Employer Verification (Form 04)', 'नियोक्ता सत्यापन (फॉर्म 04)')}
        </button>
      </div>

      {subTab === 'vacancies' ? (
        <JobVacanciesReviewPanel
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
        />
      ) : subTab === 'employers' ? (
        <RegistrationsManager
          initialCategory="Employer Registration"
          lockCategory
          customTitle={bi('Employer Verification Queue (Form 04)', 'नियोक्ता सत्यापन (फॉर्म 04)')}
          customSubtitle={bi(
            'Inspect and approve employer organizations, websites & company registrations',
            'पंजीकृत कंपनियों एवं नियोक्ताओं की समीक्षा और अनुमोदन करें'
          )}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
        />
      ) : (
        <ResourceCrudPanel
          endpoint="/api/admin/jobs"
          title={bi('Employment Portal & Job Listings', 'रोज़गार पोर्टल एवं नौकरी प्रबंधन')}
          subtitle={bi('Create, edit, pause or close public job openings', 'नौकरियों और प्लेसमेंट अवसरों को जोड़ें और अपडेट करें')}
          primaryLabel={bi('Post Job', 'नई नौकरी पोस्ट करें')}
          autoOpenModal={autoOpenModal}
          onModalHandled={onModalHandled}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            titleEn: '',
            titleHi: '',
            companyEn: '',
            category: 'Teaching & Education',
            location: 'Chhindwara, MP',
            salaryEn: '₹15,000 - ₹25,000 / month',
            qualification: '12th Pass / Graduate',
            status: 'Open',
            descriptionEn: '',
          }}
          fields={[
            { name: 'titleEn', label: 'Job Title (English)', required: true },
            { name: 'titleHi', label: 'Job Title (Hindi)' },
            { name: 'companyEn', label: 'Employer / Organization', required: true },
            {
              name: 'category',
              label: 'Category',
              type: 'select',
              options: [
                'Teaching & Education',
                'IT & Computer',
                'Sales & Marketing',
                'Banking & Finance',
                'Healthcare',
                'Manufacturing',
                'Retail & Hospitality',
                'Technical & Skilled Workforce',
                'Internship & Apprenticeship',
                'Other Job Opportunities',
              ],
            },
            { name: 'location', label: 'Location', required: true },
            { name: 'salaryEn', label: 'Salary Range' },
            { name: 'qualification', label: 'Qualification' },
            { name: 'status', label: 'Status', type: 'select', options: ['Open', 'Paused', 'Closed'] },
            { name: 'descriptionEn', label: 'Description', type: 'textarea', fullWidth: true },
          ]}
          columns={[
            {
              key: 'titleEn',
              label: bi('Job Role', 'पद'),
              render: (j) => (
                <div>
                  <p className="font-bold text-slate-800">{j.titleEn}</p>
                  <p className="text-[11px] text-slate-500">{j.companyEn}</p>
                </div>
              ),
            },
            { key: 'category', label: bi('Category', 'श्रेणी') },
            {
              key: 'location',
              label: bi('Location', 'स्थान'),
              render: (j) => (
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {j.location}
                </span>
              ),
            },
            { key: 'salaryEn', label: bi('Compensation', 'वेतन') },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (j) => <StatusBadge status={j.status} /> },
          ]}
        />
      )}
    </div>
  );
}

export function BlogTab({ autoOpenModal, onModalHandled, onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  const [subTab, setSubTab] = useState('posts');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
        <button
          type="button"
          onClick={() => setSubTab('posts')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'posts' ? 'bg-[#0B2C52] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Published Articles', 'प्रकाशित लेख')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('submissions')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'submissions' ? 'bg-[#F26522] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Guest Submissions', 'प्राप्त अतिथि लेख')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('comments')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'comments' ? 'bg-[#15803D] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Reader Comments', 'पाठक टिप्पणियाँ')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('founder')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'founder' ? 'bg-[#6D28D9] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi("Founder's Desk", 'संस्थापक की कलम')}
        </button>
      </div>

      {subTab === 'submissions' ? (
        <GuestBlogReviewPanel
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
        />
      ) : subTab === 'comments' ? (
        <BlogCommentsReviewPanel
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
        />
      ) : subTab === 'founder' ? (
        <ResourceCrudPanel
          endpoint="/api/admin/blog"
          fixedCategory="Founder's Desk"
          title={bi("Founder's Desk — Articles & Reflections", 'संस्थापक की कलम — श्री हरिओम वर्मा जी के लेख')}
          subtitle={bi('Publish official messages and reflections by Shri Hariom Verma', 'श्री हरिओम वर्मा जी के विचार और संदेश प्रकाशित करें')}
          primaryLabel={bi('New Founder Post', 'नया संस्थापक लेख')}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            titleEn: '',
            titleHi: '',
            category: "Founder's Desk",
            author: 'Shri Hariom Verma',
            coverImage: '/assets/founder-hariom3.png',
            status: 'Published',
            excerptEn: '',
            excerptHi: '',
            contentEn: '',
            contentHi: '',
          }}
          fields={[
            { name: 'titleEn', label: 'Headline (English)', required: true },
            { name: 'titleHi', label: 'Headline (Hindi)' },
            { name: 'author', label: 'Author' },
            {
              name: 'coverImage',
              label: 'Cover Asset Image',
              type: 'select',
              options: [
                '/assets/founder-hariom3.png',
                '/assets/founder-hariom.png',
                '/assets/about-hero.jpg',
                '/assets/blog-1.jpg',
              ],
            },
            { name: 'status', label: 'Status', type: 'select', options: ['Published', 'Draft'] },
            { name: 'excerptEn', label: 'Summary (English)', type: 'textarea', fullWidth: true },
            { name: 'excerptHi', label: 'Summary (Hindi)', type: 'textarea', fullWidth: true },
            { name: 'contentEn', label: 'Article Body (English)', type: 'textarea', fullWidth: true },
            { name: 'contentHi', label: 'Article Body (Hindi)', type: 'textarea', fullWidth: true },
          ]}
          columns={[
            {
              key: 'titleEn',
              label: bi('Article', 'लेख'),
              render: (p) => (
                <div className="flex items-center gap-2.5">
                  <img src={p.coverImage || '/assets/founder-hariom3.png'} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-200" />
                  <div>
                    <p className="font-bold text-slate-800">{p.titleEn}</p>
                    {p.titleHi && <p className="text-[11px] text-slate-500 font-devanagari">{p.titleHi}</p>}
                  </div>
                </div>
              ),
            },
            { key: 'author', label: bi('Author', 'लेखक') },
            { key: 'views', label: bi('Views', 'दृश्य') },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (p) => <StatusBadge status={p.status} /> },
          ]}
        />
      ) : (
        <ResourceCrudPanel
          endpoint="/api/admin/blog"
          title={bi('Blog & Articles', 'ब्लॉग एवं लेख प्रबंधन')}
          subtitle={bi('Publish community stories, skill news, and updates', 'समुदाय की सफलता कहानियाँ और लेख प्रकाशित करें')}
          primaryLabel={bi('Publish Blog', 'नया लेख प्रकाशित करें')}
          autoOpenModal={autoOpenModal}
          onModalHandled={onModalHandled}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            titleEn: '',
            titleHi: '',
            category: ADMIN_BLOG_CATEGORY_OPTIONS[0],
            author: 'Shri Hariom Verma',
            coverImage: '/assets/blog-1.jpg',
            status: 'Published',
            excerptEn: '',
            excerptHi: '',
            contentEn: '',
            contentHi: '',
          }}
          fields={[
            { name: 'titleEn', label: 'Headline (English)', required: true },
            { name: 'titleHi', label: 'Headline (Hindi)' },
            {
              name: 'category',
              label: 'Category (13 Blog Categories)',
              type: 'select',
              options: ADMIN_BLOG_CATEGORY_OPTIONS,
            },
            { name: 'author', label: 'Author' },
            {
              name: 'coverImage',
              label: 'Cover Asset Image',
              type: 'select',
              options: [
                '/assets/blog-1.jpg',
                '/assets/blog-2.jpg',
                '/assets/blog-3.jpg',
                '/assets/blog-employment.jpg',
                '/assets/blog-entrepreneur.jpg',
                '/assets/blog-rural-road.jpg',
                '/assets/init-education.jpg',
                '/assets/init-skills.jpg',
                '/assets/init-health.jpg',
                '/assets/init-legal.jpg',
              ],
            },
            { name: 'status', label: 'Status', type: 'select', options: ['Published', 'Draft'] },
            { name: 'excerptEn', label: 'Summary (English)', type: 'textarea', fullWidth: true },
            { name: 'excerptHi', label: 'Summary (Hindi)', type: 'textarea', fullWidth: true },
            { name: 'contentEn', label: 'Article Body (English)', type: 'textarea', fullWidth: true },
            { name: 'contentHi', label: 'Article Body (Hindi)', type: 'textarea', fullWidth: true },
          ]}
          columns={[
            {
              key: 'titleEn',
              label: bi('Article', 'लेख'),
              render: (p) => (
                <div className="flex items-center gap-2.5">
                  <img src={p.coverImage || '/assets/blog-1.jpg'} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-200" />
                  <div>
                    <p className="font-bold text-slate-800">{p.titleEn}</p>
                    {p.titleHi && <p className="text-[11px] text-slate-500 font-devanagari">{p.titleHi}</p>}
                  </div>
                </div>
              ),
            },
            { key: 'category', label: bi('Category', 'श्रेणी') },
            { key: 'author', label: bi('Author', 'लेखक') },
            { key: 'views', label: bi('Views', 'दृश्य') },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (p) => <StatusBadge status={p.status} /> },
          ]}
        />
      )}
    </div>
  );
}

export function InitiativesTab({ onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  const [subTab, setSubTab] = useState('initiatives');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
        <button
          type="button"
          onClick={() => setSubTab('initiatives')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'initiatives' ? 'bg-[#0B2C52] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Foundation Initiatives', 'फाउंडेशन पहलें')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('schemes')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'schemes' ? 'bg-[#F26522] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Government Schemes', 'सरकारी योजनाएँ')}
        </button>
      </div>

      {subTab === 'initiatives' ? (
        <ResourceCrudPanel
          endpoint="/api/admin/initiatives"
          title={bi('Our Initiatives', 'हमारी पहलें')}
          subtitle={bi('Track core grassroots programs and beneficiary impact', 'सामाजिक कार्यक्रमों एवं लाभार्थियों का प्रबंधन')}
          primaryLabel={bi('Add Initiative', 'नई पहल जोड़ें')}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            titleEn: '',
            titleHi: '',
            category: 'Education',
            beneficiariesCount: 0,
            districtsCovered: 1,
            leadName: 'Shri Hariom Verma',
            status: 'Active',
            descriptionEn: '',
          }}
          fields={[
            { name: 'titleEn', label: 'Initiative Title (English)', required: true },
            { name: 'titleHi', label: 'Initiative Title (Hindi)' },
            {
              name: 'category',
              label: 'Category',
              type: 'select',
              options: [
                'Education',
                'Employment',
                'Skill Development',
                'Digital Empowerment',
                'Women Empowerment',
                'Rural Development',
                'Health',
                'Legal Awareness',
                'Entrepreneurship',
                'Youth Leadership',
                'Government Schemes',
                'Skills',
              ],
            },
            { name: 'leadName', label: 'Program Lead' },
            { name: 'beneficiariesCount', label: 'Beneficiaries Count', type: 'number' },
            { name: 'districtsCovered', label: 'Districts Covered', type: 'number' },
            { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Upcoming', 'Completed'] },
            { name: 'descriptionEn', label: 'Description', type: 'textarea', fullWidth: true },
          ]}
          columns={[
            {
              key: 'titleEn',
              label: bi('Program', 'कार्यक्रम'),
              render: (i) => (
                <div>
                  <p className="font-bold text-slate-800">{i.titleEn}</p>
                  {i.titleHi && <p className="text-[11px] text-slate-500 font-devanagari">{i.titleHi}</p>}
                </div>
              ),
            },
            { key: 'category', label: bi('Category', 'श्रेणी') },
            {
              key: 'beneficiariesCount',
              label: bi('Beneficiaries', 'लाभार्थी'),
              render: (i) => <span className="font-bold text-[#0B2C52]">{Number(i.beneficiariesCount || 0).toLocaleString('en-IN')}</span>,
            },
            { key: 'leadName', label: bi('Lead', 'प्रमुख') },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (i) => <StatusBadge status={i.status} /> },
          ]}
        />
      ) : (
        <ResourceCrudPanel
          endpoint="/api/admin/schemes"
          title={bi('Government Schemes Directory', 'सरकारी योजना निर्देशिका')}
          subtitle={bi('Live schemes synced with homepage & schemes finder', 'होमपेज योजना खोजकर्ता से जुड़ी सरकारी योजनाएँ')}
          primaryLabel={bi('Add Scheme', 'योजना जोड़ें')}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            title: '',
            titleHi: '',
            state: 'All India',
            category: 'Skill Development',
            ministry: '',
            officialLink: 'https://',
            description: '',
          }}
          fields={[
            { name: 'title', label: 'Scheme Title (English)', required: true },
            { name: 'titleHi', label: 'Scheme Title (Hindi)' },
            {
              name: 'category',
              label: 'Category',
              type: 'select',
              options: ['Education', 'Employment', 'Skill Development', 'Women Welfare', 'Rural Schemes'],
            },
            {
              name: 'state',
              label: 'Government / State',
              type: 'select',
              options: ['All India', 'Madhya Pradesh'],
              required: true,
            },
            { name: 'ministry', label: 'Ministry' },
            { name: 'officialLink', label: 'Official URL' },
            { name: 'description', label: 'Description', type: 'textarea', required: true, fullWidth: true },
          ]}
          columns={[
            { key: 'title', label: bi('Scheme', 'योजना'), render: (s) => <span className="font-bold text-slate-800">{s.title}</span> },
            { key: 'category', label: bi('Category', 'श्रेणी') },
            { key: 'state', label: bi('State', 'राज्य') },
            {
              key: 'officialLink',
              label: bi('Link', 'लिंक'),
              render: (s) =>
                s.officialLink ? (
                  <a href={s.officialLink} target="_blank" rel="noreferrer" className="text-[#2563EB] inline-flex items-center gap-1 hover:underline">
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  '—'
                ),
            },
          ]}
        />
      )}
    </div>
  );
}

export function EventsTab({ autoOpenModal, onModalHandled, onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  const [subTab, setSubTab] = useState('events');

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap rounded-xl bg-white border border-slate-200 p-1 shadow-sm gap-1">
        <button
          type="button"
          onClick={() => setSubTab('events')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'events' ? 'bg-[#0B2C52] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Scheduled Events & Workshops', 'आयोजन एवं कार्यशालाएँ')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('registrations')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'registrations' ? 'bg-[#F26522] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Event Registrations (Form 18)', 'कार्यक्रम पंजीकरण (फॉर्म 18)')}
        </button>
      </div>

      {subTab === 'registrations' ? (
        <RegistrationsManager
          initialCategory="Event Registration"
          lockCategory
          customTitle={bi('Event & Workshop Registrations (Form 18)', 'कार्यक्रम एवं शिविर पंजीकरण (फॉर्म 18)')}
          customSubtitle={bi(
            'Manage participant RSVPs submitted from Media Centre, Workshops & Form 18',
            'मीडिया केंद्र एवं फॉर्म 18 से प्राप्त कार्यक्रम प्रतिभागियों की सूची देखें'
          )}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
        />
      ) : (
        <ResourceCrudPanel
          endpoint="/api/admin/events"
          title={bi('Events, Camps & Workshops', 'कार्यक्रम, शिविर एवं कार्यशालाएँ')}
          subtitle={bi('Schedule upcoming job fairs, health camps, and workshops', 'रोज़गार मेले और कौशल शिविरों का कैलेंडर प्रबंधित करें')}
          primaryLabel={bi('Create Event', 'नया कार्यक्रम जोड़ें')}
          autoOpenModal={autoOpenModal}
          onModalHandled={onModalHandled}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          defaultValues={{
            titleEn: '',
            titleHi: '',
            eventDate: new Date().toISOString().slice(0, 10),
            locationEn: 'Chourai, Chhindwara, MP',
            category: 'Employment Fair',
            attendeesExpected: 200,
            status: 'Upcoming',
            descriptionEn: '',
          }}
          fields={[
            { name: 'titleEn', label: 'Event Title (English)', required: true },
            { name: 'titleHi', label: 'Event Title (Hindi)' },
            { name: 'eventDate', label: 'Event Date', type: 'date', required: true },
            {
              name: 'category',
              label: 'Category',
              type: 'select',
              options: ['Employment Fair', 'Skill Workshop', 'Women Empowerment', 'Health Camp', 'Legal Literacy', 'Community Meet'],
            },
            { name: 'locationEn', label: 'Venue / Location', required: true },
            { name: 'attendeesExpected', label: 'Expected Attendees', type: 'number' },
            { name: 'status', label: 'Status', type: 'select', options: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'] },
            { name: 'descriptionEn', label: 'Description', type: 'textarea', fullWidth: true },
          ]}
          columns={[
            {
              key: 'titleEn',
              label: bi('Event', 'कार्यक्रम'),
              render: (e) => (
                <div>
                  <p className="font-bold text-slate-800">{e.titleEn}</p>
                  <p className="text-[11px] text-slate-500">{e.category}</p>
                </div>
              ),
            },
            {
              key: 'eventDate',
              label: bi('Date', 'तिथि'),
              render: (e) => (
                <span className="inline-flex items-center gap-1 text-slate-700 font-semibold whitespace-nowrap">
                  <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                  {e.eventDate ? new Date(e.eventDate).toLocaleDateString('en-IN') : '—'}
                </span>
              ),
            },
            { key: 'locationEn', label: bi('Venue', 'स्थान') },
            {
              key: 'attendeesExpected',
              label: bi('Expected', 'अपेक्षित'),
              render: (e) => (
                <span className="inline-flex items-center gap-1 font-bold text-[#0B2C52]">
                  <Users className="w-3.5 h-3.5" />
                  {e.attendeesExpected}
                </span>
              ),
            },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (e) => <StatusBadge status={e.status} /> },
          ]}
        />
      )}
    </div>
  );
}

export function MediaTab({ onNotify, onUnauthorized }) {
  const { bi } = useLanguage();
  return (
    <ResourceCrudPanel
      endpoint="/api/admin/media"
      title={bi('Media & Gallery Assets', 'मीडिया एवं फोटो गैलरी')}
      subtitle={bi('Organize press coverage, banners, and field photos', 'प्रेस कवरेज, बैनर और क्षेत्रीय कार्यक्रमों की तस्वीरें')}
      primaryLabel={bi('Add Media', 'मीडिया जोड़ें')}
      onNotify={onNotify}
      onUnauthorized={onUnauthorized}
      defaultValues={{
        titleEn: '',
        titleHi: '',
        type: 'Photo',
        category: 'General',
        url: '/assets/hero-youth.png',
        featured: false,
        captionEn: '',
      }}
      fields={[
        { name: 'titleEn', label: 'Media Title (English)', required: true },
        { name: 'titleHi', label: 'Media Title (Hindi)' },
        { name: 'type', label: 'Media Type', type: 'select', options: ['Photo', 'Video', 'News', 'Press', 'Banner'] },
        { name: 'category', label: 'Category' },
        { name: 'url', label: 'Asset Path or Image URL', required: true },
        { name: 'featured', label: 'Featured Gallery Item', type: 'checkbox', helper: 'Highlight on gallery showcase' },
        { name: 'captionEn', label: 'Caption', type: 'textarea', fullWidth: true },
      ]}
      columns={[
        {
          key: 'titleEn',
          label: bi('Preview & Title', 'शीर्षक'),
          render: (m) => (
            <div className="flex items-center gap-2.5">
              <img src={m.url} alt="" className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">{m.titleEn}</p>
                <p className="text-[11px] text-slate-500">{m.captionEn || m.url}</p>
              </div>
            </div>
          ),
        },
        { key: 'type', label: bi('Type', 'प्रकार') },
        { key: 'category', label: bi('Category', 'श्रेणी') },
        {
          key: 'featured',
          label: bi('Featured', 'विशेष'),
          render: (m) => <StatusBadge status={m.featured ? 'Active' : 'Inactive'} />,
        },
      ]}
    />
  );
}
