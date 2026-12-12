'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Download, Eye, Paperclip, Trash2, CheckCircle2, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { adminFetch, downloadAdminAttachment, downloadAdminExport } from './adminApi';
import { AdminModal, SectionToolbar, StatusBadge } from './AdminSharedUi';

const CATEGORIES = [
  'All',
  'Member Registration',
  'Student Registration',
  'Job Seeker Registration',
  'Employer Registration',
  'Skill Development Registration',
  'Women Empowerment Registration',
  'Entrepreneurship Registration',
  'Volunteer Registration',
  'Village Representative Registration',
  'Mentor Registration',
  'Partnership Registration',
  'Health Awareness Registration',
  'Legal Awareness Registration',
  'Government Scheme Registration',
  'Local Talent Registration',
  'Event Registration',
];

const STATUSES = ['All', 'Pending', 'Verified', 'Active', 'Reviewed', 'Approved', 'Rejected'];

export default function RegistrationsManager({
  membersOnly = false,
  initialCategory = 'All',
  lockCategory = false,
  customTitle = '',
  customSubtitle = '',
  onNotify,
  onUnauthorized,
  onDataChanged,
}) {
  const { bi } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory || 'All');
  const [status, setStatus] = useState('All');
  const [source, setSource] = useState('all');
  const [geoState, setGeoState] = useState('All');
  const [geoDistrict, setGeoDistrict] = useState('All');
  const [geoBlock, setGeoBlock] = useState('All');
  const [geoVillage, setGeoVillage] = useState('All');
  const [geoOptions, setGeoOptions] = useState({ states: [], districts: [], blocks: [], villages: [] });

  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('Pending');
  const [editAssignedRole, setEditAssignedRole] = useState('Field Volunteer');
  const [editLoginApproved, setEditLoginApproved] = useState(false);
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const [addOpen, setAddOpen] = useState(false);
  const [newForm, setNewForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    category: membersOnly ? 'Member Registration' : 'Student Registration',
    gender: 'Male',
    state: 'Madhya Pradesh',
    district: 'Chhindwara',
    status: 'Approved',
  });

  useEffect(() => {
    setCategory(initialCategory || 'All');
  }, [initialCategory]);

  const loadList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (category && category !== 'All') params.set('category', category);
      if (status && status !== 'All') params.set('status', status);
      if (source && source !== 'all') params.set('source', source);
      if (geoState && geoState !== 'All') params.set('state', geoState);
      if (geoDistrict && geoDistrict !== 'All') params.set('district', geoDistrict);
      if (geoBlock && geoBlock !== 'All') params.set('block', geoBlock);
      if (geoVillage && geoVillage !== 'All') params.set('village', geoVillage);
      if (membersOnly) params.set('group', 'members');

      const data = await adminFetch(`/api/admin/registrations?${params.toString()}`, {}, onUnauthorized);
      setItems(data.items || []);
      if (data.geoOptions) setGeoOptions(data.geoOptions);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search, category, status, source, geoState, geoDistrict, geoBlock, geoVillage, membersOnly, onNotify, onUnauthorized]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const openInspector = (item) => {
    setSelected(item);
    setEditStatus(item.status || 'Pending');
    setEditAssignedRole(item.assignedRole || 'Field Volunteer');
    setEditLoginApproved(Boolean(item.loginApproved));
    setEditNotes(item.adminNotes || '');
  };

  const handleSaveInspection = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await adminFetch(
        `/api/admin/registrations/${selected.source}/${selected._id}`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            status: editStatus,
            adminNotes: editNotes,
            ...(selected.source === 'volunteer'
              ? { assignedRole: editAssignedRole, loginApproved: editLoginApproved }
              : {}),
          }),
        },
        onUnauthorized
      );
      onNotify?.(bi('Registration updated successfully.', 'पंजीकरण सफलतापूर्वक अपडेट किया गया।'), 'success');
      setSelected(null);
      await loadList();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(bi(`Delete record ${item.registrationId}?`, `क्या आप ${item.registrationId} को हटाना चाहते हैं?`))) {
      return;
    }
    try {
      await adminFetch(`/api/admin/registrations/${item.source}/${item._id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Record deleted.', 'रिकॉर्ड हटाया गया।'), 'success');
      await loadList();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminFetch(
        '/api/admin/registrations',
        { method: 'POST', body: JSON.stringify(newForm) },
        onUnauthorized
      );
      onNotify?.(bi('Registration added.', 'नया पंजीकरण जोड़ा गया।'), 'success');
      setAddOpen(false);
      setNewForm({
        fullName: '',
        mobile: '',
        email: '',
        category: membersOnly ? 'Member Registration' : 'Student Registration',
        gender: 'Male',
        state: 'Madhya Pradesh',
        district: 'Chhindwara',
        status: 'Approved',
      });
      await loadList();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async (format = 'csv') => {
    try {
      const exportType =
        source === 'volunteer' || category.toLowerCase().includes('volunteer')
          ? 'volunteers'
          : source === 'quick'
          ? 'quick'
          : 'registrations';
      await downloadAdminExport(exportType, format);
      onNotify?.(
        bi(`${format.toUpperCase()} exported.`, `${format.toUpperCase()} फाइल डाउनलोड हो गई।`),
        'success'
      );
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <SectionToolbar
        title={
          customTitle ||
          (membersOnly
            ? bi('Members, Volunteers & Village Representatives', 'सदस्य, स्वयंसेवक एवं ग्राम प्रतिनिधि')
            : bi('Registrations & Intake Forms', 'पंजीकरण एवं फॉर्म प्रबंधन'))
        }
        subtitle={
          customSubtitle ||
          bi(
            `${items.length} matching records across public & portal submissions`,
            `कुल ${items.length} रिकॉर्ड प्राप्त हुए`
          )
        }
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={bi('Search by name, mobile, ID, district...', 'नाम, मोबाइल, आईडी या जिला खोजें...')}
        primaryLabel={bi('Add Record', 'नया जोड़ें')}
        onPrimary={() => setAddOpen(true)}
      >
        {!lockCategory && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              Status: {s}
            </option>
          ))}
        </select>

        {!lockCategory && (
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
          >
            <option value="all">{bi('All Forms', 'सभी फॉर्म')}</option>
            <option value="volunteer">{bi('Volunteer Portal', 'स्वयंसेवक पोर्टल')}</option>
            <option value="full">{bi('Full Forms', 'विस्तृत फॉर्म')}</option>
            <option value="quick">{bi('Quick / Inquiry / Support', 'त्वरित / पूछताछ / सहयोग')}</option>
          </select>
        )}

        <select
          value={geoState}
          onChange={(e) => {
            setGeoState(e.target.value);
            setGeoDistrict('All');
            setGeoBlock('All');
            setGeoVillage('All');
          }}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
        >
          <option value="All">{bi('All States', 'सभी राज्य')}</option>
          {geoOptions.states.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <select
          value={geoDistrict}
          onChange={(e) => {
            setGeoDistrict(e.target.value);
            setGeoBlock('All');
            setGeoVillage('All');
          }}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
        >
          <option value="All">{bi('All Districts', 'सभी जिले')}</option>
          {geoOptions.districts.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>

        <select
          value={geoBlock}
          onChange={(e) => {
            setGeoBlock(e.target.value);
            setGeoVillage('All');
          }}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
        >
          <option value="All">{bi('All Blocks / Cities', 'सभी ब्लॉक / शहर')}</option>
          {geoOptions.blocks.map((blk) => (
            <option key={blk} value={blk}>
              {blk}
            </option>
          ))}
        </select>

        <select
          value={geoVillage}
          onChange={(e) => setGeoVillage(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 font-semibold"
        >
          <option value="All">{bi('All Villages', 'सभी ग्राम')}</option>
          {(geoOptions.villages || []).map((vil) => (
            <option key={vil} value={vil}>
              {vil}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => handleExport('csv')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{bi('Export CSV', 'CSV')}</span>
        </button>
        <button
          type="button"
          onClick={() => handleExport('xlsx')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#0B2C52] bg-[#0B2C52] hover:bg-[#14447A] text-white text-xs font-bold transition"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{bi('Export Excel (.xlsx)', 'Excel (.xlsx)')}</span>
        </button>
      </SectionToolbar>

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
            <span>{bi('Loading registrations...', 'डेटा लोड हो रहा है...')}</span>
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">
            {bi('No matching records found.', 'कोई मिलान रिकॉर्ड नहीं मिला।')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold">ID</th>
                  <th className="py-3 px-4 font-bold">{bi('Name', 'नाम')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Category', 'श्रेणी')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Contact', 'संपर्क')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Location', 'स्थान')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Status', 'स्थिति')}</th>
                  <th className="py-3 px-4 font-bold text-right">{bi('Actions', 'कार्रवाई')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={`${item.source}-${item._id}`} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono font-bold text-[#0B2C52] whitespace-nowrap">
                      {item.registrationId}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-800">{item.fullName}</p>
                      <p className="text-[11px] text-slate-400 uppercase">{item.source} form</p>
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{item.category}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="text-slate-700 font-semibold">{item.mobile}</p>
                      {item.email && <p className="text-[11px] text-slate-500">{item.email}</p>}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {[item.village || item.cityBlock, item.district, item.state].filter(Boolean).join(', ') || '—'}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() => openInspector(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0B2C52] hover:text-white text-slate-700 font-semibold transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{bi('Review', 'समीक्षा')}</span>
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
        open={Boolean(selected)}
        title={selected ? `${selected.registrationId} — ${selected.fullName}` : ''}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <form onSubmit={handleSaveInspection} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div>
                <p className="text-slate-400 font-semibold">Category</p>
                <p className="font-bold text-slate-800 mt-0.5">{selected.category}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Mobile</p>
                <p className="font-bold text-slate-800 mt-0.5">{selected.mobile}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Email</p>
                <p className="font-bold text-slate-800 mt-0.5">{selected.email || '—'}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">District / State</p>
                <p className="font-bold text-slate-800 mt-0.5">
                  {[selected.district, selected.state].filter(Boolean).join(', ') || '—'}
                </p>
              </div>
              {selected.qualification && (
                <div>
                  <p className="text-slate-400 font-semibold">Qualification</p>
                  <p className="font-bold text-slate-800 mt-0.5">{selected.qualification}</p>
                </div>
              )}
              {selected.whatsappNumber && (
                <div>
                  <p className="text-slate-400 font-semibold">WhatsApp</p>
                  <p className="font-bold text-slate-800 mt-0.5">{selected.whatsappNumber}</p>
                </div>
              )}
              {selected.cityBlock && (
                <div>
                  <p className="text-slate-400 font-semibold">City / Block / Village</p>
                  <p className="font-bold text-slate-800 mt-0.5">{selected.cityBlock}</p>
                </div>
              )}
              {selected.areasOfInterest?.length > 0 && (
                <div className="col-span-2">
                  <p className="text-slate-400 font-semibold">Interests</p>
                  <p className="font-bold text-slate-800 mt-0.5">{selected.areasOfInterest.join(', ')}</p>
                </div>
              )}
            </div>

            {selected.details && Object.keys(selected.details).length > 0 && (
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                <p className="text-[11px] font-extrabold text-[#0B2C52] uppercase tracking-wider">
                  {bi('Category-Specific Form Details', 'श्रेणी-विशिष्ट फॉर्म विवरण')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(selected.details).map(([k, v]) => (
                    <div key={k} className="min-w-0">
                      <p className="text-[10.5px] font-semibold text-slate-400 capitalize">
                        {k.replace(/([A-Z])/g, ' $1')}
                      </p>
                      <p className="font-bold text-slate-800 break-words">
                        {Array.isArray(v) ? v.join(', ') : String(v)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selected.attachments?.length > 0 && (
              <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 space-y-2">
                <p className="text-[11px] font-extrabold text-emerald-900">
                  {bi('Uploaded Documents & Attachments', 'अपलोड किए गए दस्तावेज़')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.attachments.map((att, idx) => (
                    <button
                      key={att.fileId || idx}
                      type="button"
                      onClick={() =>
                        downloadAdminAttachment(att.fileId, att.fileName).catch((err) =>
                          onNotify?.(err.message, 'error')
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-emerald-300 px-3 py-1.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 transition"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>{att.label}: {att.fileName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Review Status', 'समीक्षा स्थिति')}</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800 font-semibold"
              >
                {selected.source === 'volunteer' ? (
                  <>
                    <option value="Pending">Pending</option>
                    <option value="Verified">Verified</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Rejected">Rejected</option>
                  </>
                ) : (
                  <>
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    {selected.source === 'quick' && <option value="Archived">Archived</option>}
                  </>
                )}
              </select>
            </div>

            {selected.source === 'volunteer' && (
              <>
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-[#0B2C52]">
                      {bi('Approve Volunteer Login', 'स्वयंसेवक लॉगिन स्वीकृत करें')}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {bi('Allow volunteer sign-in with Volunteer ID', 'आईडी के माध्यम से लॉगिन की अनुमति दें')}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={editLoginApproved}
                    onChange={(e) => setEditLoginApproved(e.target.checked)}
                    className="h-4 w-4 accent-emerald-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{bi('Assigned Role', 'आवंटित भूमिका')}</label>
                  <input
                    type="text"
                    value={editAssignedRole}
                    onChange={(e) => setEditAssignedRole(e.target.value)}
                    placeholder="Field Volunteer / Block Coordinator"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800 font-semibold"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Coordinator Notes', 'प्रशासक टिप्पणी')}</label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder={bi('Add verification or follow-up notes...', 'सत्यापन टिप्पणी लिखें...')}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold"
              >
                {bi('Cancel', 'रद्द करें')}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] text-white font-bold"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{saving ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save Changes', 'परिवर्तन सहेजें')}</span>
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      <AdminModal
        open={addOpen}
        title={bi('Add Manual Registration', 'नया पंजीकरण जोड़ें')}
        onClose={() => setAddOpen(false)}
      >
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Full Name *', 'पूरा नाम *')}</label>
              <input
                type="text"
                required
                value={newForm.fullName}
                onChange={(e) => setNewForm({ ...newForm, fullName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Mobile *', 'मोबाइल *')}</label>
              <input
                type="text"
                required
                value={newForm.mobile}
                onChange={(e) => setNewForm({ ...newForm, mobile: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Category', 'श्रेणी')}</label>
              <select
                value={newForm.category}
                onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Email', 'ईमेल')}</label>
              <input
                type="email"
                value={newForm.email}
                onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('District', 'जिला')}</label>
              <input
                type="text"
                value={newForm.district}
                onChange={(e) => setNewForm({ ...newForm, district: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('State', 'राज्य')}</label>
              <input
                type="text"
                value={newForm.state}
                onChange={(e) => setNewForm({ ...newForm, state: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 font-bold">
              {bi('Cancel', 'रद्द करें')}
            </button>
            <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-[#F26522] text-white font-bold">
              {saving ? bi('Saving...', 'सहेज रहे हैं...') : bi('Create Record', 'रिकॉर्ड बनाएं')}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
