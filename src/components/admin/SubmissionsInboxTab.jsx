'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, Eye, Loader2, Paperclip, Trash2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { adminFetch, downloadAdminAttachment } from './adminApi';
import { AdminModal, SectionToolbar, StatusBadge } from './AdminSharedUi';

function SubmissionTablePanel({
  endpoint,
  title,
  subtitle,
  statusOptions = [],
  columns = [],
  renderDetails,
  approveAction,
  onNotify,
  onUnauthorized,
  onDataChanged,
}) {
  const { bi } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [approvingId, setApprovingId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (statusFilter !== 'All') params.set('status', statusFilter);
      const data = await adminFetch(`${endpoint}?${params.toString()}`, {}, onUnauthorized);
      setItems(data.items || []);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [endpoint, search, statusFilter, onNotify, onUnauthorized]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await adminFetch(
        `${endpoint}/${selected._id}`,
        { method: 'PATCH', body: JSON.stringify({ status: editStatus, adminNotes: editNotes }) },
        onUnauthorized
      );
      onNotify?.(bi('Updated successfully.', 'सफलतापूर्वक अपडेट हो गया।'), 'success');
      setSelected(null);
      await load();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm(bi('Delete this record?', 'क्या आप इस प्रविष्टि को हटाना चाहते हैं?'))) return;
    try {
      await adminFetch(`${endpoint}/${row._id}`, { method: 'DELETE' }, onUnauthorized);
      onNotify?.(bi('Deleted.', 'हटाया गया।'), 'success');
      await load();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  };

  const handleApprove = async (row) => {
    if (!approveAction) return;
    setApprovingId(row._id);
    try {
      await adminFetch(`${endpoint}/${row._id}/${approveAction.path}`, { method: 'POST' }, onUnauthorized);
      onNotify?.(bi(approveAction.successEn, approveAction.successHi), 'success');
      await load();
      onDataChanged?.();
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setApprovingId('');
    }
  };

  return (
    <div className="space-y-4">
      <SectionToolbar
        title={title}
        subtitle={subtitle}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder={bi('Search records...', 'रिकॉर्ड खोजें...')}
        rightExtra={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="All">{bi('All Status', 'सभी स्थिति')}</option>
            {statusOptions.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        }
      />

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#0B2C52]" />
            <span>{bi('Loading...', 'लोड हो रहा है...')}</span>
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">
            {bi('No submissions found.', 'कोई प्रविष्टि नहीं मिली।')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  {columns.map((c) => (
                    <th key={c.key} className="py-3 px-3.5 font-bold">{c.label}</th>
                  ))}
                  <th className="py-3 px-3.5 font-bold text-right">{bi('Actions', 'कार्रवाई')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((row) => (
                  <tr key={row._id} className="hover:bg-slate-50/70 transition">
                    {columns.map((c) => (
                      <td key={c.key} className="py-3 px-3.5 text-slate-700">
                        {c.render ? c.render(row) : row[c.key] || '—'}
                      </td>
                    ))}
                    <td className="py-3 px-3.5 text-right whitespace-nowrap space-x-1.5">
                      {approveAction && row.status !== approveAction.doneStatus && (
                        <button
                          type="button"
                          disabled={approvingId === row._id}
                          onClick={() => handleApprove(row)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition disabled:opacity-60"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{approvingId === row._id ? '...' : bi(approveAction.labelEn, approveAction.labelHi)}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(row);
                          setEditStatus(row.status || statusOptions[0] || '');
                          setEditNotes(row.adminNotes || '');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-[#0B2C52] hover:text-white text-slate-700 font-semibold transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{bi('Inspect', 'देखें')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(row)}
                        aria-label="Delete"
                        className="inline-flex items-center p-1.5 rounded bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 transition"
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
        title={bi('Submission Details & Review', 'प्रविष्टि विवरण एवं समीक्षा')}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <form onSubmit={handleUpdate} className="space-y-4 text-xs">
            {renderDetails(selected, onNotify)}
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Status', 'स्थिति')}</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-semibold"
              >
                {statusOptions.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">{bi('Coordinator Notes', 'टिप्पणी')}</label>
              <textarea
                rows={2}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 rounded-lg border border-slate-300 font-bold">
                {bi('Cancel', 'रद्द करें')}
              </button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-[#0B2C52] text-white font-bold">
                {saving ? bi('Saving...', 'सहेज रहे हैं...') : bi('Save Changes', 'परिवर्तन सहेजें')}
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </div>
  );
}

const AttachmentDownloadBtn = ({ file, label, onNotify }) => {
  if (!file?.fileId) return null;
  return (
    <button
      type="button"
      onClick={() => downloadAdminAttachment(file.fileId, file.fileName).catch((err) => onNotify?.(err.message, 'error'))}
      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100"
    >
      <Paperclip className="w-3.5 h-3.5" />
      <span>{label}: {file.fileName}</span>
    </button>
  );
};

export function JobVacanciesReviewPanel({ onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  return (
    <SubmissionTablePanel
      endpoint="/api/admin/job-vacancies"
      title={bi('Submitted Job Vacancies (Form 05)', 'प्राप्त नौकरी रिक्तियाँ (फॉर्म 05)')}
      subtitle={bi('Review employer vacancies and approve to publish live on Employment Portal', 'नियोक्ता रिक्तियों की समीक्षा कर रोजगार पोर्टल पर प्रकाशित करें')}
      statusOptions={['Pending Approval', 'Approved', 'Rejected', 'Closed']}
      approveAction={{
        path: 'approve',
        doneStatus: 'Approved',
        labelEn: 'Approve & Publish',
        labelHi: 'स्वीकृत करें',
        successEn: 'Job vacancy approved and published to Employment Portal.',
        successHi: 'नौकरी रिक्ति स्वीकृत होकर पोर्टल पर प्रकाशित हो गई।',
      }}
      onNotify={onNotify}
      onUnauthorized={onUnauthorized}
      onDataChanged={onDataChanged}
      columns={[
        { key: 'vacancyId', label: 'ID', render: (r) => <span className="font-mono font-bold text-[#0B2C52]">{r.vacancyId}</span> },
        {
          key: 'jobTitle',
          label: bi('Job Role & Employer', 'पद व कंपनी'),
          render: (r) => (
            <div>
              <p className="font-bold text-slate-800">{r.jobTitle}</p>
              <p className="text-[11px] text-slate-500">{r.employerName}</p>
            </div>
          ),
        },
        { key: 'jobLocation', label: bi('Location', 'स्थान') },
        { key: 'numberOfVacancies', label: bi('Openings', 'पद') },
        { key: 'contactNumber', label: bi('Contact', 'संपर्क') },
        { key: 'status', label: bi('Status', 'स्थिति'), render: (r) => <StatusBadge status={r.status} /> },
      ]}
      renderDetails={(r) => (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-slate-400">Vacancy ID:</span> <b className="font-mono">{r.vacancyId}</b></div>
            <div><span className="text-slate-400">Category:</span> <b>{r.jobCategory}</b></div>
            <div><span className="text-slate-400">Type:</span> <b>{r.employmentType}</b></div>
            <div><span className="text-slate-400">Salary:</span> <b>{r.salaryRange}</b></div>
            <div><span className="text-slate-400">Qualification:</span> <b>{r.requiredQualification || '—'}</b></div>
            <div><span className="text-slate-400">Skills:</span> <b>{r.requiredSkills || '—'}</b></div>
          </div>
          <p className="text-slate-700 pt-1"><b>Description:</b> {r.description}</p>
        </div>
      )}
    />
  );
}

export function GuestBlogReviewPanel({ onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  return (
    <SubmissionTablePanel
      endpoint="/api/admin/blog-submissions"
      title={bi('Guest Blog Article Submissions', 'अतिथि ब्लॉग लेख प्रस्ताव')}
      subtitle={bi('Review citizen/expert blog submissions and publish to Future Forge Blog', 'पाठकों द्वारा भेजे गए लेखों की समीक्षा कर प्रकाशित करें')}
      statusOptions={['Pending Review', 'Approved', 'Published', 'Rejected']}
      approveAction={{
        path: 'publish',
        doneStatus: 'Published',
        labelEn: 'Approve & Publish',
        labelHi: 'प्रकाशित करें',
        successEn: 'Guest article approved and published to Blog.',
        successHi: 'लेख सफलतापूर्वक ब्लॉग पर प्रकाशित हो गया।',
      }}
      onNotify={onNotify}
      onUnauthorized={onUnauthorized}
      onDataChanged={onDataChanged}
      columns={[
        { key: 'submissionId', label: 'ID', render: (r) => <span className="font-mono font-bold text-[#0B2C52]">{r.submissionId}</span> },
        { key: 'title', label: bi('Title', 'शीर्षक'), render: (r) => <span className="font-bold text-slate-800">{r.title}</span> },
        { key: 'authorName', label: bi('Author', 'लेखक') },
        { key: 'category', label: bi('Category', 'श्रेणी') },
        { key: 'language', label: bi('Language', 'भाषा') },
        { key: 'status', label: bi('Status', 'स्थिति'), render: (r) => <StatusBadge status={r.status} /> },
      ]}
      renderDetails={(r, notify) => (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-slate-400">Author:</span> <b>{r.authorName}</b> ({r.profession || 'Contributor'})</div>
            <div><span className="text-slate-400">Email / Mobile:</span> <b>{r.email} / {r.mobile || '—'}</b></div>
            <div><span className="text-slate-400">Location:</span> <b>{[r.district, r.state].filter(Boolean).join(', ') || '—'}</b></div>
            <div><span className="text-slate-400">Language:</span> <b>{r.language}</b></div>
          </div>
          {r.summary && <p className="text-slate-700"><b>Summary:</b> {r.summary}</p>}
          {r.content && <p className="text-slate-700 whitespace-pre-wrap max-h-40 overflow-y-auto bg-white p-2.5 rounded border border-slate-200">{r.content}</p>}
          <div className="flex flex-wrap gap-2">
            <AttachmentDownloadBtn file={r.profilePhoto} label="Author Photo" onNotify={notify} />
            <AttachmentDownloadBtn file={r.featuredImage} label="Cover Image" onNotify={notify} />
            {(r.supportingImages || []).map((img, i) => (
              <AttachmentDownloadBtn key={img.fileId || i} file={img} label={`Image #${i + 1}`} onNotify={notify} />
            ))}
          </div>
        </div>
      )}
    />
  );
}

export function BlogCommentsReviewPanel({ onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  return (
    <SubmissionTablePanel
      endpoint="/api/admin/blog-comments"
      title={bi('Blog Reader Comments Moderation', 'पाठक टिप्पणी समीक्षा')}
      subtitle={bi('Approve reader comments before they appear on /blog/[slug]', 'प्रकाशित होने से पहले पाठकों की टिप्पणियों की समीक्षा करें')}
      statusOptions={['Pending', 'Approved', 'Rejected']}
      onNotify={onNotify}
      onUnauthorized={onUnauthorized}
      onDataChanged={onDataChanged}
      columns={[
        { key: 'postSlug', label: bi('Article Slug', 'लेख स्लग'), render: (r) => <span className="font-mono text-[11px] font-bold text-[#0B2C52]">{r.postSlug}</span> },
        { key: 'authorName', label: bi('Reader', 'पाठक'), render: (r) => <span className="font-bold text-slate-800">{r.authorName}</span> },
        { key: 'cityOrDistrict', label: bi('Location', 'स्थान'), render: (r) => r.cityOrDistrict || '—' },
        { key: 'comment', label: bi('Comment', 'टिप्पणी'), render: (r) => <span className="line-clamp-2 max-w-xs">{r.comment}</span> },
        { key: 'status', label: bi('Status', 'स्थिति'), render: (r) => <StatusBadge status={r.status} /> },
      ]}
      renderDetails={(r) => (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2 text-xs">
          <p><b>Article:</b> <span className="font-mono">{r.postSlug}</span></p>
          <p><b>Author:</b> {r.authorName} {r.email ? `(${r.email})` : ''} {r.cityOrDistrict ? `— ${r.cityOrDistrict}` : ''}</p>
          <p className="bg-white rounded border border-slate-200 p-2.5 text-slate-800 whitespace-pre-wrap">{r.comment}</p>
        </div>
      )}
    />
  );
}

export function InquiriesSupportTab({ onNotify, onUnauthorized, onDataChanged }) {
  const { bi } = useLanguage();
  const [subTab, setSubTab] = useState('inquiries');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
        <button
          type="button"
          onClick={() => setSubTab('inquiries')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'inquiries' ? 'bg-[#0B2C52] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Contact Inquiries (Form 20)', 'संपर्क पूछताछ (फॉर्म 20)')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('pledges')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            subTab === 'pledges' ? 'bg-[#F26522] text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {bi('Support & Donation Pledges (Form 17)', 'सहयोग एवं दान प्रस्ताव (फॉर्म 17)')}
        </button>
      </div>

      {subTab === 'inquiries' ? (
        <SubmissionTablePanel
          endpoint="/api/admin/contact-inquiries"
          title={bi('Contact & General Enquiries', 'संपर्क एवं सामान्य पूछताछ')}
          subtitle={bi('View messages, district location, and attached documents from citizens', 'नागरिकों द्वारा भेजे गए संदेश एवं संलग्न दस्तावेज़')}
          statusOptions={['New', 'In Review', 'Resolved', 'Archived']}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          columns={[
            { key: 'inquiryId', label: 'ID', render: (r) => <span className="font-mono font-bold text-[#0B2C52]">{r.inquiryId}</span> },
            {
              key: 'fullName',
              label: bi('Sender', 'प्रेषक'),
              render: (r) => (
                <div>
                  <p className="font-bold text-slate-800">{r.fullName}</p>
                  <p className="text-[11px] text-slate-500">{r.mobile} &bull; {r.email || '—'}</p>
                </div>
              ),
            },
            { key: 'subject', label: bi('Subject', 'विषय') },
            { key: 'district', label: bi('District', 'जिला'), render: (r) => [r.cityVillage, r.district, r.state].filter(Boolean).join(', ') || '—' },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (r) => <StatusBadge status={r.status} /> },
          ]}
          renderDetails={(r, notify) => (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div><span className="text-slate-400">Ticket ID:</span> <b className="font-mono">{r.inquiryId}</b></div>
                <div><span className="text-slate-400">Category:</span> <b>{r.enquiryCategory}</b></div>
                <div><span className="text-slate-400">Location:</span> <b>{[r.cityVillage, r.district, r.state].filter(Boolean).join(', ') || '—'}</b></div>
                <div><span className="text-slate-400">Email:</span> <b>{r.email || '—'}</b></div>
              </div>
              <p className="text-slate-700 whitespace-pre-wrap bg-white p-2.5 rounded border border-slate-200">{r.message}</p>
              <AttachmentDownloadBtn file={r.attachment} label="Attached File" onNotify={notify} />
            </div>
          )}
        />
      ) : (
        <SubmissionTablePanel
          endpoint="/api/admin/support-pledges"
          title={bi('Support & Donation Enquiries', 'सहयोग एवं दान पूछताछ')}
          subtitle={bi('Track individual, CSR, financial, and in-kind support pledges', 'व्यक्तिगत, कॉर्पोरेट व सामग्री सहयोग प्रस्ताव')}
          statusOptions={['Pending', 'Contacted', 'Confirmed', 'Completed', 'Archived']}
          onNotify={onNotify}
          onUnauthorized={onUnauthorized}
          onDataChanged={onDataChanged}
          columns={[
            { key: 'pledgeId', label: 'ID', render: (r) => <span className="font-mono font-bold text-[#0B2C52]">{r.pledgeId}</span> },
            {
              key: 'organizationOrName',
              label: bi('Supporter / Org', 'सहयोगी / संस्था'),
              render: (r) => (
                <div>
                  <p className="font-bold text-slate-800">{r.organizationOrName}</p>
                  <p className="text-[11px] text-slate-500">{r.supporterType} &bull; {r.mobile}</p>
                </div>
              ),
            },
            { key: 'preferredInitiative', label: bi('Initiative', 'अभियान') },
            {
              key: 'amountInr',
              label: bi('Contribution', 'योगदान'),
              render: (r) => r.amountInr > 0 ? <span className="font-bold text-emerald-700">₹{Number(r.amountInr).toLocaleString('en-IN')}</span> : r.supportMode,
            },
            { key: 'status', label: bi('Status', 'स्थिति'), render: (r) => <StatusBadge status={r.status} /> },
          ]}
          renderDetails={(r) => (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div><span className="text-slate-400">Pledge ID:</span> <b className="font-mono">{r.pledgeId}</b></div>
                <div><span className="text-slate-400">Type / Mode:</span> <b>{r.supporterType} / {r.supportMode}</b></div>
                <div><span className="text-slate-400">Location:</span> <b>{[r.city, r.state].filter(Boolean).join(', ') || '—'}</b></div>
                <div><span className="text-slate-400">Amount:</span> <b>{r.amountInr > 0 ? `₹${r.amountInr}` : 'Non-Financial'}</b></div>
              </div>
              {r.proposedContribution && <p className="text-slate-700"><b>Proposed Support:</b> {r.proposedContribution}</p>}
              {r.message && <p className="text-slate-700"><b>Message:</b> {r.message}</p>}
            </div>
          )}
        />
      )}
    </div>
  );
}
