'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { adminFetch, downloadAdminCsv } from './adminApi';
import { AdminModal, SectionToolbar, StatusBadge } from './AdminSharedUi';

const APPROVAL_FILTERS = [
  { key: 'Pending', en: 'Pending Approval', hi: 'अनुमोदन लंबित' },
  { key: 'Approved', en: 'Approved Logins', hi: 'लॉगिन अनुमोदित' },
  { key: 'Rejected', en: 'Rejected', hi: 'अस्वीकृत' },
  { key: 'All', en: 'All Volunteers', hi: 'सभी स्वयंसेवक' },
];

export default function VolunteerApprovalsTab({
  onNotify,
  onUnauthorized,
  onDataChanged,
}) {
  const { bi } = useLanguage();
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({ total: 0, pendingApproval: 0, approved: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [approvalFilter, setApprovalFilter] = useState('Pending');

  const [actingId, setActingId] = useState('');
  const [selected, setSelected] = useState(null);
  const [modalForm, setModalForm] = useState({
    loginApproved: true,
    assignedRole: 'Field Volunteer',
    assignedDistrict: '',
    status: 'Active',
    adminNotes: '',
    rejectionReason: '',
  });
  const [saving, setSaving] = useState(false);

  const loadVolunteers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (approvalFilter) params.set('loginApprovalStatus', approvalFilter);

      const data = await adminFetch(`/api/admin/volunteers?${params.toString()}`, {}, onUnauthorized);
      setItems(data.items || []);
      if (data.counts) setCounts(data.counts);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search, approvalFilter, onNotify, onUnauthorized]);

  useEffect(() => {
    loadVolunteers();
  }, [loadVolunteers]);

  const handleApproveLogin = async (vol) => {
    setActingId(vol._id);
    try {
      await adminFetch(
        `/api/admin/volunteers/${vol._id}/approve-login`,
        {
          method: 'POST',
          body: JSON.stringify({ status: 'Active' }),
        },
        onUnauthorized
      );
      onNotify?.(
        bi(
          `Login approved for ${vol.fullName} (${vol.volunteerId}).`,
          `${vol.fullName} (${vol.volunteerId}) का लॉगिन अनुमोदित किया गया।`
        ),
        'success'
      );
      await loadVolunteers();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setActingId('');
    }
  };

  const handleRejectOrRevoke = async (vol, action = 'reject') => {
    const promptMsg =
      action === 'revoke'
        ? bi(`Revoke login access for ${vol.fullName}?`, `क्या आप ${vol.fullName} की लॉगिन अनुमति वापस लेना चाहते हैं?`)
        : bi(`Reject volunteer login for ${vol.fullName}?`, `क्या आप ${vol.fullName} का स्वयंसेवक लॉगिन अस्वीकृत करना चाहते हैं?`);
    if (!window.confirm(promptMsg)) return;

    setActingId(vol._id);
    try {
      await adminFetch(
        `/api/admin/volunteers/${vol._id}/reject-login`,
        {
          method: 'POST',
          body: JSON.stringify({
            action,
            reason:
              action === 'revoke'
                ? 'Login access paused by Admin.'
                : 'Application rejected by Admin.',
          }),
        },
        onUnauthorized
      );
      onNotify?.(
        action === 'revoke'
          ? bi('Volunteer login access revoked.', 'स्वयंसेवक लॉगिन अनुमति वापस ली गई।')
          : bi('Volunteer login rejected.', 'स्वयंसेवक लॉगिन अस्वीकृत किया गया।'),
        'success'
      );
      await loadVolunteers();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setActingId('');
    }
  };

  const openManageModal = (vol) => {
    setSelected(vol);
    setModalForm({
      loginApproved: Boolean(vol.loginApproved),
      assignedRole: vol.assignedRole || 'Field Volunteer',
      assignedDistrict: vol.assignedDistrict || vol.district || '',
      status: vol.status || 'Pending',
      adminNotes: vol.adminNotes || '',
      rejectionReason: vol.rejectionReason || '',
    });
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      if (modalForm.loginApproved) {
        await adminFetch(
          `/api/admin/volunteers/${selected._id}/approve-login`,
          {
            method: 'POST',
            body: JSON.stringify({
              assignedRole: modalForm.assignedRole,
              assignedDistrict: modalForm.assignedDistrict,
              status: modalForm.status === 'Pending' ? 'Active' : modalForm.status,
              adminNotes: modalForm.adminNotes,
            }),
          },
          onUnauthorized
        );
      } else {
        await adminFetch(
          `/api/admin/volunteers/${selected._id}`,
          {
            method: 'PATCH',
            body: JSON.stringify({
              loginApproved: false,
              loginApprovalStatus: modalForm.status === 'Rejected' ? 'Rejected' : 'Pending',
              assignedRole: modalForm.assignedRole,
              assignedDistrict: modalForm.assignedDistrict,
              status: modalForm.status,
              adminNotes: modalForm.adminNotes,
              rejectionReason: modalForm.rejectionReason,
            }),
          },
          onUnauthorized
        );
      }
      onNotify?.(bi('Volunteer details updated.', 'स्वयंसेवक विवरण अपडेट किया गया।'), 'success');
      setSelected(null);
      await loadVolunteers();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (vol) => {
    if (!window.confirm(bi(`Delete ${vol.volunteerId}?`, `क्या आप ${vol.volunteerId} को हटाना चाहते हैं?`))) return;
    try {
      await adminFetch(`/api/admin/volunteers/${vol._id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Volunteer removed.', 'स्वयंसेवक रिकॉर्ड हटाया गया।'), 'success');
      await loadVolunteers();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      {/* 4 Interactive Summary Filter Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            key: 'Pending',
            labelEn: 'Pending Login Approval',
            labelHi: 'अनुमोदन लंबित',
            val: counts.pendingApproval,
            tone: 'border-amber-200 bg-amber-50/70 text-amber-800',
            Icon: Clock,
          },
          {
            key: 'Approved',
            labelEn: 'Approved Logins',
            labelHi: 'अनुमोदित लॉगिन',
            val: counts.approved,
            tone: 'border-emerald-200 bg-emerald-50/70 text-emerald-800',
            Icon: ShieldCheck,
          },
          {
            key: 'Rejected',
            labelEn: 'Rejected / Blocked',
            labelHi: 'अस्वीकृत',
            val: counts.rejected,
            tone: 'border-rose-200 bg-rose-50/70 text-rose-800',
            Icon: XCircle,
          },
          {
            key: 'All',
            labelEn: 'Total Volunteers',
            labelHi: 'कुल स्वयंसेवक',
            val: counts.total,
            tone: 'border-slate-200 bg-white text-[#0B2C52]',
            Icon: CheckCircle2,
          },
        ].map((card) => {
          const Icon = card.Icon;
          const active = approvalFilter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setApprovalFilter(card.key)}
              className={`rounded-xl border p-4 text-left shadow-xs transition flex items-center justify-between ${card.tone} ${
                active ? 'ring-2 ring-[#F26522] shadow-md' : 'hover:shadow-sm'
              }`}
            >
              <div>
                <p className="text-2xl font-black leading-none">{card.val}</p>
                <p className="text-xs font-bold mt-1.5">{bi(card.labelEn, card.labelHi)}</p>
              </div>
              <Icon className="w-6 h-6 opacity-80 shrink-0" />
            </button>
          );
        })}
      </div>

      <SectionToolbar
        title={bi('Volunteer Login Approvals & Assignments', 'स्वयंसेवक लॉगिन अनुमोदन एवं प्रबंधन')}
        subtitle={bi(
          'Only Admin-approved volunteers can sign into the Volunteer Portal with their Volunteer ID & mobile.',
          'केवल एडमिन द्वारा अनुमोदित स्वयंसेवक ही अपनी आईडी से पोर्टल में लॉगिन कर सकते हैं।'
        )}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={bi('Search volunteer ID, name, mobile, district, block...', 'आईडी, नाम, मोबाइल, जिला या ब्लॉक खोजें...')}
      >
        <div className="inline-flex rounded-lg bg-slate-100 p-1">
          {APPROVAL_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setApprovalFilter(f.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                approvalFilter === f.key
                  ? 'bg-[#0B2C52] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {bi(f.en, f.hi)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => downloadAdminCsv('volunteers')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{bi('Volunteers CSV', 'स्वयंसेवक CSV')}</span>
        </button>
      </SectionToolbar>

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
            <span>{bi('Loading volunteers...', 'स्वयंसेवक डेटा लोड हो रहा है...')}</span>
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">
            {approvalFilter === 'Pending'
              ? bi('No pending volunteer login requests right now.', 'अभी कोई लंबित स्वयंसेवक लॉगिन अनुरोध नहीं है।')
              : bi('No volunteer records match the current filter.', 'कोई मिलान रिकॉर्ड नहीं मिला।')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold">{bi('Volunteer ID', 'स्वयंसेवक आईडी')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Volunteer Details', 'विवरण')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Area & Block', 'स्थान / ब्लॉक')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Assigned Role', 'आवंटित भूमिका')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Login Access', 'लॉगिन अनुमति')}</th>
                  <th className="py-3 px-4 font-bold text-right">{bi('Approval Actions', 'अनुमोदन कार्रवाई')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((vol) => {
                  const busy = actingId === vol._id;
                  const approvalStatus =
                    vol.loginApprovalStatus || (vol.loginApproved ? 'Approved' : 'Pending');
                  return (
                    <tr key={vol._id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-bold text-[#0B2C52] whitespace-nowrap">
                        <p>{vol.volunteerId}</p>
                        <p className="text-[10.5px] font-sans text-slate-400 font-normal mt-0.5">
                          {new Date(vol.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-800">{vol.fullName}</p>
                        <p className="text-slate-600">+91 {vol.mobile}</p>
                        {vol.email && <p className="text-[11px] text-slate-400">{vol.email}</p>}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-700">
                          {vol.cityBlock}, {vol.district}
                        </p>
                        <p className="text-[11px] text-slate-500">{vol.state}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-[#0B2C52]">{vol.assignedRole || 'Field Volunteer'}</p>
                        <StatusBadge status={vol.status} />
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <StatusBadge status={approvalStatus} />
                        {vol.approvedBy && vol.loginApproved && (
                          <p className="text-[10.5px] text-slate-400 mt-1">
                            By {vol.approvedBy}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                        {!vol.loginApproved ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleApproveLogin(vol)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold shadow-xs transition"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{bi('Approve Login', 'लॉगिन स्वीकृत करें')}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleRejectOrRevoke(vol, 'revoke')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold transition"
                          >
                            <span>{bi('Revoke', 'रोकें')}</span>
                          </button>
                        )}

                        {approvalStatus !== 'Rejected' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleRejectOrRevoke(vol, 'reject')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 font-bold transition"
                          >
                            <span>{bi('Reject', 'अस्वीकृत')}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => openManageModal(vol)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-[#0B2C52] hover:text-white text-slate-700 font-semibold transition"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>{bi('Manage', 'प्रबंधित')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(vol)}
                          aria-label="Delete"
                          className="inline-flex items-center p-1.5 rounded-md bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={Boolean(selected)}
        title={selected ? `${selected.volunteerId} — ${selected.fullName}` : ''}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <form onSubmit={handleSaveModal} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div>
                <p className="text-slate-400 font-semibold">Mobile</p>
                <p className="font-bold text-slate-800 mt-0.5">+91 {selected.mobile}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Qualification</p>
                <p className="font-bold text-slate-800 mt-0.5">{selected.qualification || '—'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-400 font-semibold">Areas of Interest</p>
                <p className="font-bold text-slate-800 mt-0.5">
                  {(selected.areasOfInterest || []).join(', ') || '—'}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#0B2C52]">
                  {bi('Grant Portal Login Access', 'पोर्टल लॉगिन की अनुमति दें')}
                </p>
                <p className="text-[11px] text-slate-600">
                  {bi(
                    'Volunteer can only sign in at /login when this is approved.',
                    'यह सक्रिय होने पर ही स्वयंसेवक /login से लॉगिन कर पाएगा।'
                  )}
                </p>
              </div>
              <input
                type="checkbox"
                checked={modalForm.loginApproved}
                onChange={(e) => setModalForm({ ...modalForm, loginApproved: e.target.checked })}
                className="h-5 w-5 accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {bi('Assigned Role', 'आवंटित भूमिका')}
                </label>
                <input
                  type="text"
                  value={modalForm.assignedRole}
                  onChange={(e) => setModalForm({ ...modalForm, assignedRole: e.target.value })}
                  placeholder="Field Volunteer / Block Survey Lead"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-semibold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {bi('Assigned District', 'आवंटित जिला')}
                </label>
                <input
                  type="text"
                  value={modalForm.assignedDistrict}
                  onChange={(e) => setModalForm({ ...modalForm, assignedDistrict: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {bi('Volunteer Status', 'स्वयंसेवक स्थिति')}
                </label>
                <select
                  value={modalForm.status}
                  onChange={(e) => setModalForm({ ...modalForm, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Verified">Verified</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {!modalForm.loginApproved && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {bi('Reason / Message to Volunteer', 'अस्वीकृति या रोक का कारण')}
                </label>
                <input
                  type="text"
                  value={modalForm.rejectionReason}
                  onChange={(e) => setModalForm({ ...modalForm, rejectionReason: e.target.value })}
                  placeholder={bi('Optional reason shown if login attempted', 'लॉगिन प्रयास करने पर दिखने वाला कारण')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Admin Notes', 'एडमिन टिप्पणी')}</label>
              <textarea
                rows={2}
                value={modalForm.adminNotes}
                onChange={(e) => setModalForm({ ...modalForm, adminNotes: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 font-bold"
              >
                {bi('Cancel', 'रद्द करें')}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] text-white font-bold"
              >
                {saving ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save Changes', 'परिवर्तन सहेजें')}
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </div>
  );
}
