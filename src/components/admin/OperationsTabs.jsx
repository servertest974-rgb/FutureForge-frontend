'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Download, Send, Trash2, UserPlus, Save, Loader2, Shield, KeyRound, Globe, Database } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { adminFetch, downloadAdminBackup, downloadAdminExport } from './adminApi';
import { AdminModal, SectionToolbar, StatusBadge } from './AdminSharedUi';

export function ReportsExportTab({ currentAdmin, autoOpenUpdates = false, onModalHandled, onNotify, onUnauthorized }) {
  const { bi } = useLanguage();
  const [reports, setReports] = useState(null);
  const [updates, setUpdates] = useState({ broadcasts: [], subscribers: [] });
  const [loading, setLoading] = useState(true);
  const [composeOpen, setComposeOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    subjectEn: '',
    subjectHi: '',
    messageEn: '',
    audience: 'All Subscribers',
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [repData, updData] = await Promise.all([
        adminFetch('/api/admin/reports', {}, onUnauthorized),
        adminFetch('/api/admin/updates', {}, onUnauthorized),
      ]);
      setReports(repData);
      setUpdates(updData);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify, onUnauthorized]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (autoOpenUpdates) {
      setComposeOpen(true);
      onModalHandled?.();
    }
  }, [autoOpenUpdates, onModalHandled]);

  const handleExport = async (type, format = 'csv') => {
    try {
      await downloadAdminExport(type, format);
      onNotify?.(
        bi(`Exported ${type} (${format.toUpperCase()}).`, `${type} डेटा (${format.toUpperCase()}) डाउनलोड हो गया।`),
        'success'
      );
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  const handleBackup = async () => {
    try {
      await downloadAdminBackup();
      onNotify?.(bi('Full database JSON backup downloaded.', 'पूर्ण डेटाबेस बैकअप (.json) डाउनलोड हो गया।'), 'success');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  const handleSendBroadcast = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await adminFetch(
        '/api/admin/updates',
        { method: 'POST', body: JSON.stringify(form) },
        onUnauthorized
      );
      onNotify?.(bi('Update broadcast logged & sent.', 'अपडेट संदेश सफलतापूर्वक भेजा गया।'), 'success');
      setComposeOpen(false);
      setForm({ subjectEn: '', subjectHi: '', messageEn: '', audience: 'All Subscribers' });
      await loadAll();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSending(false);
    }
  };

  const handleRemoveSubscriber = async (id) => {
    try {
      await adminFetch(`/api/admin/newsletter/${id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Subscriber removed.', 'सदस्य हटाया गया।'), 'success');
      await loadAll();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 py-14 flex items-center justify-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
        <span>{bi('Generating reports...', 'रिपोर्ट तैयार हो रही है...')}</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SectionToolbar
        title={bi('Reports, Excel/CSV Exports & Citizen Updates', 'रिपोर्ट्स, Excel/CSV निर्यात एवं सूचना प्रसारण')}
        subtitle={bi(
          'Download Excel (.xlsx) or CSV datasets, inspect District/Block analytics, or broadcast updates',
          'Excel (.xlsx) या CSV डेटा डाउनलोड करें, जिला/ब्लॉक विश्लेषण देखें और अपडेट भेजें'
        )}
        primaryLabel={bi('Send Updates', 'अपडेट भेजें')}
        onPrimary={() => setComposeOpen(true)}
      >
        {currentAdmin?.role === 'Super Admin' && (
          <button
            type="button"
            onClick={handleBackup}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{bi('Download JSON Backup', 'डेटाबेस बैकअप (.json)')}</span>
          </button>
        )}
      </SectionToolbar>

      {/* Export Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { key: 'registrations', label: bi('All Registrations', 'सभी पंजीकरण'), count: reports?.totals?.registrations ?? 0 },
          { key: 'contact-inquiries', label: bi('Contact Inquiries', 'संपर्क पूछताछ'), count: reports?.totals?.inquiries ?? 0 },
          { key: 'support-pledges', label: bi('Support Pledges', 'सहयोग प्रस्ताव'), count: reports?.totals?.pledges ?? 0 },
          { key: 'job-vacancies', label: bi('Submitted Vacancies', 'प्राप्त रिक्तियाँ'), count: reports?.totals?.vacancies ?? 0 },
          { key: 'blog', label: bi('Blog Articles', 'ब्लॉग लेख'), count: reports?.totals?.blogs ?? 0 },
          { key: 'blog-submissions', label: bi('Guest Blog Pitches', 'अतिथि लेख'), count: reports?.totals?.blogSubmissions ?? 0 },
          { key: 'blog-comments', label: bi('Reader Comments', 'पाठक टिप्पणियाँ'), count: reports?.totals?.blogComments ?? 0 },
          { key: 'volunteers', label: bi('Volunteers', 'स्वयंसेवक सूची'), count: null },
          { key: 'quick', label: bi('Quick Registrations', 'त्वरित पंजीकरण'), count: null },
          { key: 'newsletter', label: bi('Newsletter List', 'न्यूज़लेटर सदस्य'), count: reports?.totals?.subscribers ?? 0 },
          { key: 'jobs', label: bi('Job Listings', 'रोज़गार सूची'), count: reports?.totals?.jobs ?? 0 },
          { key: 'events', label: bi('Events Schedule', 'कार्यक्रम सूची'), count: reports?.totals?.events ?? 0 },
        ].map((exp) => (
          <div
            key={exp.key}
            className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-emerald-300 transition"
          >
            <div className="flex items-center justify-between">
              <span className="p-2 rounded-lg bg-emerald-50 text-[#16A34A]">
                <Download className="w-4 h-4" />
              </span>
              {exp.count !== null && (
                <span className="text-sm font-black text-[#0B2C52]">{exp.count}</span>
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">{exp.label}</p>
              <div className="mt-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleExport(exp.key, 'csv')}
                  className="flex-1 py-1 px-2 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold transition"
                >
                  .CSV
                </button>
                <button
                  type="button"
                  onClick={() => handleExport(exp.key, 'xlsx')}
                  className="flex-1 py-1 px-2 rounded-md bg-[#0B2C52] hover:bg-[#14447A] text-white text-[11px] font-bold transition"
                >
                  .XLSX (Excel)
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category, State, District & Block Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Registrations by Category', 'श्रेणी के अनुसार वितरण')}
          </h3>
          <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
            {(reports?.byCategory || []).length === 0 ? (
              <p className="text-slate-500">No registration records yet.</p>
            ) : (
              reports.byCategory.map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50">
                  <span className="font-semibold text-slate-700">{row.name}</span>
                  <span className="font-black text-[#0B2C52]">{row.count}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Geographic Reach (By State)', 'राज्य के अनुसार पहुँच')}
          </h3>
          <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
            {(reports?.byState || []).length === 0 ? (
              <p className="text-slate-500">No geographic data yet.</p>
            ) : (
              reports.byState.map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50">
                  <span className="font-semibold text-slate-700">{row.name}</span>
                  <span className="font-black text-[#F26522]">{row.count}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('District-Wise Breakdown', 'जिला-वार विश्लेषण')}
          </h3>
          <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
            {(reports?.byDistrict || []).length === 0 ? (
              <p className="text-slate-500">No district records yet.</p>
            ) : (
              reports.byDistrict.map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50">
                  <span className="font-semibold text-slate-700">{row.name}</span>
                  <span className="font-black text-[#15803D]">{row.count}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Block / City Breakdown', 'ब्लॉक / नगर विश्लेषण')}
          </h3>
          <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
            {(reports?.byBlock || []).length === 0 ? (
              <p className="text-slate-500">No block/city records yet.</p>
            ) : (
              reports.byBlock.map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50">
                  <span className="font-semibold text-slate-700">{row.name}</span>
                  <span className="font-black text-[#6D28D9]">{row.count}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 lg:col-span-2">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Village / Gram Panchayat Breakdown (Registrations + Surveys)', 'ग्राम / पंचायत-वार विश्लेषण (पंजीकरण एवं सर्वेक्षण)')}
          </h3>
          {(reports?.byVillage || []).length === 0 ? (
            <p className="text-xs text-slate-500">No village records yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs max-h-64 overflow-y-auto">
              {reports.byVillage.map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50">
                  <span className="font-semibold text-slate-700">{row.name}</span>
                  <span className="font-black text-[#0284C7]">{row.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Broadcast History & Subscribers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Recent Update Broadcasts', 'हाल ही में भेजे गए अपडेट')}
          </h3>
          {(updates.broadcasts || []).length === 0 ? (
            <p className="text-xs text-slate-500 py-4">{bi('No updates sent yet.', 'अभी कोई अपडेट नहीं भेजा गया।')}</p>
          ) : (
            <div className="space-y-2.5">
              {updates.broadcasts.map((b) => (
                <div key={b._id} className="p-3 rounded-lg bg-slate-50 border border-slate-200/70 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-slate-800">{b.subjectEn}</p>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="text-slate-600 mt-1">{b.messageEn}</p>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    Audience: {b.audience} ({b.recipientCount} recipients) &bull; {new Date(b.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-bold text-[#0B2C52] mb-3">
            {bi('Newsletter Subscribers', 'न्यूज़लेटर सदस्य')} ({updates.subscribers?.length || 0})
          </h3>
          {(updates.subscribers || []).length === 0 ? (
            <p className="text-xs text-slate-500 py-4">{bi('No subscribers yet.', 'कोई सदस्य नहीं।')}</p>
          ) : (
            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto text-xs">
              {updates.subscribers.map((sub) => (
                <div key={sub._id} className="py-2 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">{sub.email}</p>
                    <p className="text-[11px] text-slate-400">{new Date(sub.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSubscriber(sub._id)}
                    aria-label="Delete subscriber"
                    className="p-1.5 rounded text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AdminModal
        open={composeOpen}
        title={bi('Send Update Notification', 'नागरिक अपडेट भेजें')}
        onClose={() => setComposeOpen(false)}
      >
        <form onSubmit={handleSendBroadcast} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">{bi('Target Audience', 'लक्षित समूह')}</label>
            <select
              value={form.audience}
              onChange={(e) => setForm({ ...form, audience: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            >
              <option value="All Subscribers">All Subscribers</option>
              <option value="Registered Members">Registered Members</option>
              <option value="Job Seekers">Job Seekers</option>
              <option value="Volunteers">Volunteers</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">{bi('Subject (English) *', 'विषय (English) *')}</label>
            <input
              type="text"
              required
              value={form.subjectEn}
              onChange={(e) => setForm({ ...form, subjectEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">{bi('Subject (Hindi)', 'विषय (हिंदी)')}</label>
            <input
              type="text"
              value={form.subjectHi}
              onChange={(e) => setForm({ ...form, subjectHi: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">{bi('Message *', 'संदेश *')}</label>
            <textarea
              rows={4}
              required
              value={form.messageEn}
              onChange={(e) => setForm({ ...form, messageEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setComposeOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 font-bold">
              {bi('Cancel', 'रद्द करें')}
            </button>
            <button type="submit" disabled={sending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D9488] text-white font-bold">
              <Send className="w-3.5 h-3.5" />
              <span>{sending ? bi('Sending...', 'भेजा जा रहा है...') : bi('Send Broadcast', 'अपडेट भेजें')}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}

export function UsersRolesTab({ currentAdmin, onNotify, onUnauthorized }) {
  const { bi } = useLanguage();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Coordinator' });

  const isSuperAdmin = currentAdmin?.role === 'Super Admin';

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminFetch('/api/admin/users', {}, onUnauthorized);
      setUsers(data.items || []);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify, onUnauthorized]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminFetch('/api/admin/users', { method: 'POST', body: JSON.stringify(newUser) }, onUnauthorized);
      onNotify?.(bi('Admin user created.', 'नया एडमिन उपयोगकर्ता जोड़ा गया।'), 'success');
      setAddOpen(false);
      setNewUser({ name: '', email: '', password: '', role: 'Coordinator' });
      await loadUsers();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleUser = async (user, patch) => {
    try {
      await adminFetch(`/api/admin/users/${user._id}`, { method: 'PATCH', body: JSON.stringify(patch) }, onUnauthorized);
      onNotify?.(bi('User updated.', 'उपयोगकर्ता अपडेट हो गया।'), 'success');
      await loadUsers();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  const handleDeleteUser = async (user) => {
    if (!window.confirm(bi(`Delete admin user ${user.email}?`, `क्या आप ${user.email} को हटाना चाहते हैं?`))) return;
    try {
      await adminFetch(`/api/admin/users/${user._id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Admin user deleted.', 'उपयोगकर्ता हटाया गया।'), 'success');
      await loadUsers();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <SectionToolbar
        title={bi('Admin Users & Role Permissions', 'एडमिन उपयोगकर्ता एवं भूमिकाएँ')}
        subtitle={bi(
          'Manage Super Admin, Editor, Coordinator, Data Operator, and Viewer accounts',
          'सुपर एडमिन, एडिटर, कोऑर्डिनेटर, डेटा ऑपरेटर एवं व्यूअर खातों का प्रबंधन'
        )}
        primaryLabel={isSuperAdmin ? bi('Add Admin User', 'नया उपयोगकर्ता जोड़ें') : null}
        onPrimary={isSuperAdmin ? () => setAddOpen(true) : null}
      />

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold">{bi('Name', 'नाम')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Email', 'ईमेल')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Role', 'भूमिका')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Status', 'स्थिति')}</th>
                  <th className="py-3 px-4 font-bold">{bi('Last Login', 'अंतिम लॉगिन')}</th>
                  {isSuperAdmin && <th className="py-3 px-4 font-bold text-right">{bi('Actions', 'कार्रवाई')}</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-bold text-slate-800 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#0B2C52]" />
                      <span>{u.name}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{u.email}</td>
                    <td className="py-3 px-4">
                      {isSuperAdmin && String(u._id) !== String(currentAdmin?._id) ? (
                        <select
                          value={u.role}
                          onChange={(e) => handleToggleUser(u, { role: e.target.value })}
                          className="px-2 py-1 rounded border border-slate-200 bg-white font-semibold"
                        >
                          <option value="Super Admin">Super Admin</option>
                          <option value="Editor">Editor</option>
                          <option value="Coordinator">Coordinator</option>
                          <option value="Data Operator">Data Operator</option>
                          <option value="Viewer">Viewer</option>
                        </select>
                      ) : (
                        <span className="font-bold text-[#0B2C52]">{u.role}</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={u.status} />
                    </td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString('en-IN') : 'Never'}
                    </td>
                    {isSuperAdmin && (
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                        {String(u._id) !== String(currentAdmin?._id) && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleUser(u, { status: u.status === 'Active' ? 'Inactive' : 'Active' })
                              }
                              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700"
                            >
                              {u.status === 'Active' ? 'Disable' : 'Enable'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u)}
                              className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal open={addOpen} title={bi('Create Admin User', 'नया एडमिन उपयोगकर्ता जोड़ें')} onClose={() => setAddOpen(false)}>
        <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Email *</label>
            <input
              type="email"
              required
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Password (min 6 chars) *</label>
            <input
              type="password"
              required
              minLength={6}
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Role</label>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Editor">Editor</option>
              <option value="Coordinator">Coordinator</option>
              <option value="Data Operator">Data Operator</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 font-bold">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F26522] text-white font-bold">
              <UserPlus className="w-3.5 h-3.5" />
              <span>{saving ? 'Creating...' : 'Create User'}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}

export function SettingsTab({ currentAdmin, onProfileUpdated, onNotify, onUnauthorized }) {
  const { bi } = useLanguage();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  const [profileName, setProfileName] = useState(currentAdmin?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await adminFetch('/api/admin/settings', {}, onUnauthorized);
        setSettings(data.settings || {});
      } catch (err) {
        onNotify?.(err.message, 'error');
      } finally {
        setLoading(false);
      }
    })();
  }, [onNotify, onUnauthorized]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const data = await adminFetch('/api/admin/settings', { method: 'PATCH', body: JSON.stringify(settings) }, onUnauthorized);
      setSettings(data.settings);
      onNotify?.(bi('Portal settings saved.', 'पोर्टल सेटिंग्स सहेजी गईं।'), 'success');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const payload = { name: profileName };
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }
      const data = await adminFetch('/api/admin/profile', { method: 'PATCH', body: JSON.stringify(payload) }, onUnauthorized);
      onProfileUpdated?.(data.user);
      setCurrentPassword('');
      setNewPassword('');
      onNotify?.(bi('Profile updated.', 'प्रोफ़ाइल और पासवर्ड अपडेट हो गया।'), 'success');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 py-14 flex items-center justify-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <form onSubmit={handleSaveSettings} className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-xs">
        <h3 className="text-base font-extrabold text-[#0B2C52]">
          {bi('Foundation & Website Settings', 'फाउंडेशन एवं वेबसाइट सेटिंग्स')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Organization Name (EN)</label>
            <input
              type="text"
              value={settings.organizationNameEn || ''}
              onChange={(e) => setSettings({ ...settings, organizationNameEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Organization Name (HI)</label>
            <input
              type="text"
              value={settings.organizationNameHi || ''}
              onChange={(e) => setSettings({ ...settings, organizationNameHi: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Contact Email</label>
            <input
              type="email"
              value={settings.contactEmail || ''}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Helpline Phone</label>
            <input
              type="text"
              value={settings.contactPhone || ''}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Registered Address (EN)</label>
            <input
              type="text"
              value={settings.addressEn || ''}
              onChange={(e) => setSettings({ ...settings, addressEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Registered Address (HI)</label>
            <input
              type="text"
              value={settings.addressHi || ''}
              onChange={(e) => setSettings({ ...settings, addressHi: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Office Hours</label>
            <input
              type="text"
              value={settings.officeHours || ''}
              onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="flex flex-col justify-end gap-2 pt-2">
            <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.registrationsOpen)}
                onChange={(e) => setSettings({ ...settings, registrationsOpen: e.target.checked })}
                className="rounded border-slate-300"
              />
              <span>Public Registrations Enabled</span>
            </label>
            <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.maintenanceMode)}
                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                className="rounded border-slate-300"
              />
              <span>Maintenance Notice Banner</span>
            </label>
          </div>
          <div className="sm:col-span-2 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-extrabold text-[#0B2C52] uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <Globe className="w-3.5 h-3.5 text-[#F26522]" />
              <span>{bi('SEO, Sitemap & Founder Desk Settings', 'SEO, साइटमैप एवं संस्थापक संदेश सेटिंग्स')}</span>
            </h4>
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">SEO Website Title</label>
            <input
              type="text"
              value={settings.seoTitle || ''}
              onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">SEO Meta Description</label>
            <textarea
              rows={2}
              value={settings.seoDescription || ''}
              onChange={(e) => setSettings({ ...settings, seoDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">SEO Keywords (comma-separated)</label>
            <input
              type="text"
              value={settings.seoKeywords || ''}
              onChange={(e) => setSettings({ ...settings, seoKeywords: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Canonical Website URL</label>
            <input
              type="url"
              value={settings.siteUrl || ''}
              onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Google Site Verification Code</label>
            <input
              type="text"
              value={settings.googleVerificationCode || ''}
              onChange={(e) => setSettings({ ...settings, googleVerificationCode: e.target.value })}
              placeholder="Optional verification meta token"
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Founder Desk Quote (EN)</label>
            <textarea
              rows={2}
              value={settings.founderDeskQuoteEn || ''}
              onChange={(e) => setSettings({ ...settings, founderDeskQuoteEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Founder Desk Quote (HI)</label>
            <textarea
              rows={2}
              value={settings.founderDeskQuoteHi || ''}
              onChange={(e) => setSettings({ ...settings, founderDeskQuoteHi: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-extrabold text-[#0B2C52] uppercase tracking-wide mb-2">
              {bi('Official Social Media Links (Footer)', 'आधिकारिक सोशल मीडिया लिंक (फुटर)')}
            </h4>
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">YouTube URL</label>
            <input
              type="url"
              value={settings.youtubeUrl || ''}
              onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Facebook URL</label>
            <input
              type="url"
              value={settings.facebookUrl || ''}
              onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Instagram URL</label>
            <input
              type="url"
              value={settings.instagramUrl || ''}
              onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">LinkedIn URL</label>
            <input
              type="url"
              value={settings.linkedinUrl || ''}
              onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">X / Twitter URL</label>
            <input
              type="url"
              value={settings.twitterUrl || ''}
              onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300"
            />
          </div>
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="submit"
            disabled={savingSettings || currentAdmin?.role !== 'Super Admin'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] text-white font-bold disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{savingSettings ? 'Saving...' : bi('Save Settings', 'सेटिंग्स सहेजें')}</span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1.5 rounded border border-slate-200 hover:bg-slate-50 text-[#0B2C52]">
              View /sitemap.xml
            </a>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1.5 rounded border border-slate-200 hover:bg-slate-50 text-[#0B2C52]">
              View /robots.txt
            </a>
            {currentAdmin?.role === 'Super Admin' && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await downloadAdminBackup();
                    onNotify?.(bi('Database backup downloaded.', 'डेटाबेस बैकअप डाउनलोड हो गया।'), 'success');
                  } catch (err) {
                    onNotify?.(err.message, 'error');
                  }
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900"
              >
                <Database className="w-3.5 h-3.5" />
                <span>{bi('Backup (.json)', 'बैकअप')}</span>
              </button>
            )}
          </div>
        </div>
      </form>

      <form onSubmit={handleSaveProfile} className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-xs h-fit">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#F26522]" />
          <h3 className="text-base font-extrabold text-[#0B2C52]">
            {bi('My Account & Password', 'मेरा खाता एवं पासवर्ड')}
          </h3>
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Display Name</label>
          <input
            type="text"
            required
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Current Password (for password change)</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">New Password (min 6 chars)</label>
          <input
            type="password"
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300"
          />
        </div>
        <button
          type="submit"
          disabled={savingProfile}
          className="w-full py-2 px-4 rounded-lg bg-[#F26522] hover:bg-[#D95416] text-white font-bold"
        >
          {savingProfile ? 'Updating...' : bi('Update Profile', 'प्रोफ़ाइल अपडेट करें')}
        </button>
      </form>
    </div>
  );
}
