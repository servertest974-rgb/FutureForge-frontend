'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Home,
  Users,
  UserCheck,
  Briefcase,
  FileText,
  FileSpreadsheet,
  HeartHandshake,
  Calendar,
  Camera,
  BarChart3,
  UserCog,
  Settings,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import ThemeToggle from '@/components/ThemeToggle';
import { adminFetch, downloadAdminCsv, getAdminToken, setAdminToken } from '@/components/admin/adminApi';
import AdminLoginView from '@/components/admin/AdminLoginView';
import OverviewDashboardView from '@/components/admin/OverviewDashboardView';
import RegistrationsManager from '@/components/admin/RegistrationsManager';
import VolunteerApprovalsTab from '@/components/admin/VolunteerApprovalsTab';
import AdminSurveysTab from '@/components/admin/AdminSurveysTab';
import { InquiriesSupportTab } from '@/components/admin/SubmissionsInboxTab';
import {
  EmploymentTab,
  BlogTab,
  InitiativesTab,
  EventsTab,
  MediaTab,
} from '@/components/admin/ContentCrudTabs';
import {
  ReportsExportTab,
  UsersRolesTab,
  SettingsTab,
} from '@/components/admin/OperationsTabs';

const SIDEBAR_ITEMS = [
  { key: 'dashboard', en: 'Dashboard', hi: 'डैशबोर्ड', Icon: Home },
  { key: 'registrations', en: 'Registrations', hi: 'पंजीकरण', Icon: UserCheck, chevron: true },
  { key: 'inquiries', en: 'Inquiries & Support', hi: 'पूछताछ एवं सहयोग', Icon: MessageSquare, chevron: true },
  { key: 'volunteers', en: 'Volunteer Logins', hi: 'स्वयंसेवक लॉगिन', Icon: ShieldCheck, chevron: true },
  { key: 'surveys', en: 'Gram Surveys', hi: 'ग्राम सर्वेक्षण', Icon: FileSpreadsheet, chevron: true },
  { key: 'village-outreach', en: 'Village Outreach', hi: 'ग्राम संपर्क प्रबंधन', Icon: MapPin, chevron: true },
  { key: 'members', en: 'Members', hi: 'सदस्य', Icon: Users, chevron: true },
  { key: 'employment', en: 'Employment', hi: 'रोज़गार', Icon: Briefcase, chevron: true },
  { key: 'blog', en: 'Blog & Articles', hi: 'ब्लॉग एवं लेख', Icon: FileText, chevron: true },
  { key: 'initiatives', en: 'Initiatives', hi: 'पहलें एवं योजनाएँ', Icon: HeartHandshake, chevron: true },
  { key: 'events', en: 'Events', hi: 'कार्यक्रम', Icon: Calendar, chevron: true },
  { key: 'media', en: 'Media', hi: 'मीडिया', Icon: Camera, chevron: true },
  { key: 'reports', en: 'Reports & Export', hi: 'रिपोर्ट्स एवं निर्यात', Icon: BarChart3, chevron: true },
  { key: 'users', en: 'Users & Roles', hi: 'उपयोगकर्ता एवं भूमिकाएँ', Icon: UserCog, chevron: true },
  { key: 'settings', en: 'Settings', hi: 'सेटिंग्स', Icon: Settings },
];

export default function AdminDashboardPage() {
  const { lang, setLang, bi } = useLanguage();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState(null);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [regCategoryFilter, setRegCategoryFilter] = useState('All');
  const [quickTrigger, setQuickTrigger] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const [overview, setOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleUnauthorized = useCallback(() => {
    setAdminToken('');
    setAdminUser(null);
  }, []);

  const loadOverview = useCallback(async () => {
    setOverviewLoading(true);
    try {
      const data = await adminFetch('/api/admin/overview', {}, handleUnauthorized);
      setOverview(data);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setOverviewLoading(false);
    }
  }, [handleUnauthorized, showToast]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setAuthChecking(false);
      return;
    }
    (async () => {
      try {
        const data = await adminFetch('/api/admin/me', {}, handleUnauthorized);
        setAdminUser(data.user);
      } catch {
        setAdminToken('');
        setAdminUser(null);
      } finally {
        setAuthChecking(false);
      }
    })();
  }, [handleUnauthorized]);

  useEffect(() => {
    if (adminUser) {
      loadOverview();
    }
  }, [adminUser, loadOverview]);

  const handleLogout = () => {
    setAdminToken('');
    setAdminUser(null);
    setProfileMenuOpen(false);
  };

  const handleNavigateTab = (tabKey, categoryFilter = 'All') => {
    if (tabKey === 'registrations') {
      setRegCategoryFilter(categoryFilter);
    }
    setActiveTab(tabKey);
    setSidebarOpen(false);
  };

  const handleQuickAction = async (actionKey) => {
    if (actionKey === 'manage-forms') {
      setRegCategoryFilter('All');
      setActiveTab('registrations');
    } else if (actionKey === 'post-job') {
      setActiveTab('employment');
      setQuickTrigger('post-job');
    } else if (actionKey === 'publish-blog') {
      setActiveTab('blog');
      setQuickTrigger('publish-blog');
    } else if (actionKey === 'manage-events') {
      setActiveTab('events');
      setQuickTrigger('manage-events');
    } else if (actionKey === 'export-data') {
      try {
        await downloadAdminCsv('registrations');
        showToast(bi('Registrations CSV downloaded.', 'पंजीकरण CSV डाउनलोड हो गया।'), 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    } else if (actionKey === 'send-updates') {
      setActiveTab('reports');
      setQuickTrigger('send-updates');
    }
  };

  const handleQuickApproveVolunteer = async (vol) => {
    try {
      await adminFetch(
        `/api/admin/volunteers/${vol._id}/approve-login`,
        {
          method: 'POST',
          body: JSON.stringify({ status: 'Active' }),
        },
        handleUnauthorized
      );
      showToast(
        bi(
          `Approved volunteer login for ${vol.fullName} (${vol.volunteerId}).`,
          `${vol.fullName} (${vol.volunteerId}) का लॉगिन अनुमोदित किया गया।`
        ),
        'success'
      );
      await loadOverview();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#0B2C52] flex flex-col items-center justify-center text-white gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#F26522]" />
        <p className="text-xs font-semibold text-sky-200">
          {bi('Verifying Admin Session...', 'एडमिन सत्र सत्यापित किया जा रहा है...')}
        </p>
      </div>
    );
  }

  if (!adminUser) {
    return <AdminLoginView onLoginSuccess={(user) => setAdminUser(user)} />;
  }

  const activeNavMeta = SIDEBAR_ITEMS.find((i) => i.key === activeTab) || SIDEBAR_ITEMS[0];
  const headerTitle =
    activeTab === 'dashboard'
      ? bi('Admin Dashboard', 'एडमिन डैशबोर्ड')
      : bi(activeNavMeta.en, activeNavMeta.hi);

  const lastUpdatedText = overview?.lastUpdated
    ? new Date(overview.lastUpdated).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex flex-col">
      {/* Top White Brand Bar matching Screenshot Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle sidebar"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0B2C52] hover:bg-slate-50"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="ff-logo-badge bg-white rounded-lg p-0.5 shrink-0">
                <img
                  src="/assets/logo.png"
                  alt="Future Forge Foundation"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>
              <div className="leading-tight hidden sm:block">
                <span className="block text-sm font-black text-[#0B2C52] tracking-tight">
                  FUTURE FORGE
                </span>
                <span className="block text-[10px] font-bold text-[#F26522] tracking-wider uppercase">
                  Foundation Admin
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <div className="flex items-center gap-1.5 text-xs bg-slate-100 px-2.5 py-1.5 rounded-lg">
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`font-devanagari transition ${
                  lang === 'hi' ? 'font-extrabold text-[#0B2C52] underline underline-offset-4' : 'text-slate-600'
                }`}
              >
                हिंदी
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`transition ${
                  lang === 'en' ? 'font-extrabold text-[#0B2C52] underline underline-offset-4' : 'text-slate-600'
                }`}
              >
                English
              </button>
            </div>

            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0B2C52] transition"
            >
              <span>{bi('View Website', 'वेबसाइट देखें')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Split Workspace: Dark Navy Left Sidebar + Light Off-White Main Canvas */}
      <div className="flex-1 flex relative">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          />
        )}

        {/* Left Dark Navy Sidebar (#092140 -> #0B2C52) */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 top-16 lg:top-0 z-30 w-[248px] shrink-0 bg-gradient-to-b from-[#0A2344] via-[#0B2950] to-[#081C36] text-white flex flex-col transition-transform duration-200 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Sidebar Brand Header Box */}
          <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 shrink-0 shadow">
              <img src="/assets/logo.png" alt="" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <p className={`text-sm font-extrabold text-white truncate ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                {bi('Admin Dashboard', 'एडमिन डैशबोर्ड')}
              </p>
              <p className="text-[11px] text-sky-300/80 truncate">
                {bi('Management Console', 'प्रबंधन कंसोल')}
              </p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.Icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigateTab(item.key)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] font-semibold transition ${
                    isActive
                      ? 'bg-[#F26522] text-white shadow-md shadow-orange-950/30 font-bold'
                      : 'text-sky-100/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className={`truncate ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                      {bi(item.en, item.hi)}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    {item.key === 'volunteers' &&
                      Number(overview?.counts?.pendingVolunteerApprovals || 0) > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-[#0B2C52] text-[10px] font-black leading-none">
                          {overview.counts.pendingVolunteerApprovals}
                        </span>
                      )}
                    {item.chevron && (
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-sky-300/60'}`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Sign Out Button */}
          <div className="p-3 border-t border-white/10">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-rose-600/90 text-xs font-bold text-white transition"
            >
              <LogOut className="w-4 h-4" />
              <span>{bi('Sign Out', 'लॉगआउट करें')}</span>
            </button>
          </div>
        </aside>

        {/* Right Main Content Canvas */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5">
          {/* Sub-Header Bar: Title, Last Updated, Refresh, Admin User Dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-300/70">
            <div>
              <h1 className={`text-xl sm:text-2xl font-black text-[#0B2C52] leading-tight ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                {headerTitle}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {bi('Last Updated:', 'अंतिम अपडेट:')} {lastUpdatedText}
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={loadOverview}
                disabled={overviewLoading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0B2C52] shadow-xs transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${overviewLoading ? 'animate-spin' : ''}`} />
                <span>{bi('Refresh', 'रीफ्रेश')}</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((p) => !p)}
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-slate-200 hover:border-slate-300 shadow-xs transition"
                >
                  <img
                    src={adminUser.avatar || '/assets/founder-hariom3.png'}
                    alt={adminUser.name}
                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                  />
                  <span className="text-xs font-bold text-[#0B2C52] max-w-[120px] truncate">
                    {adminUser.name || 'Admin'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-40 text-xs">
                    <div className="px-3.5 py-2 border-b border-slate-100">
                      <p className="font-bold text-[#0B2C52] truncate">{adminUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{adminUser.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded bg-orange-50 text-[#F26522] text-[10px] font-bold">
                        {adminUser.role}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setActiveTab('settings');
                      }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 font-semibold text-slate-700"
                    >
                      {bi('Profile & Settings', 'प्रोफ़ाइल एवं सेटिंग्स')}
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-3.5 py-2 hover:bg-rose-50 font-bold text-rose-600 flex items-center gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{bi('Sign Out', 'लॉगआउट करें')}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Active Tab Viewport */}
          {activeTab === 'dashboard' && (
            <OverviewDashboardView
              overview={overview}
              loading={overviewLoading}
              onNavigateTab={handleNavigateTab}
              onQuickAction={handleQuickAction}
              onQuickApproveVolunteer={handleQuickApproveVolunteer}
            />
          )}

          {activeTab === 'volunteers' && (
            <VolunteerApprovalsTab
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'surveys' && (
            <AdminSurveysTab
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
            />
          )}

          {activeTab === 'village-outreach' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-xs font-semibold text-emerald-950">
                  {bi(
                    'Track Village Representative Registrations (Form 10) across Districts, Blocks & Villages alongside household surveys.',
                    'जिला, ब्लॉक और ग्राम स्तर पर ग्राम प्रतिनिधि पंजीकरण (फॉर्म 10) और ग्रामीण सर्वेक्षण डेटा का समन्वय करें।'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('surveys')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] hover:bg-[#14532D] px-3 py-1.5 text-xs font-bold text-white shadow-xs transition shrink-0"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>{bi('Open Gram Surveys', 'ग्राम सर्वेक्षण देखें')}</span>
                </button>
              </div>
              <RegistrationsManager
                key="village-outreach"
                lockCategory
                initialCategory="Village Representative Registration"
                customTitle={bi('Village Outreach Management', 'ग्राम संपर्क प्रबंधन')}
                customSubtitle={bi(
                  'Filter and verify District/Block/Village outreach forms (Form 10)',
                  'जिला / ब्लॉक / ग्राम के अनुसार ग्राम संपर्क एवं प्रतिनिधि रिकॉर्ड प्रबंधित करें'
                )}
                onNotify={showToast}
                onUnauthorized={handleUnauthorized}
                onDataChanged={loadOverview}
              />
            </div>
          )}

          {activeTab === 'registrations' && (
            <RegistrationsManager
              key={`registrations-${regCategoryFilter}`}
              membersOnly={false}
              initialCategory={regCategoryFilter}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'inquiries' && (
            <InquiriesSupportTab
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'members' && (
            <RegistrationsManager
              key="members"
              membersOnly
              initialCategory="All"
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'employment' && (
            <EmploymentTab
              autoOpenModal={quickTrigger === 'post-job'}
              onModalHandled={() => setQuickTrigger(null)}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'blog' && (
            <BlogTab
              autoOpenModal={quickTrigger === 'publish-blog'}
              onModalHandled={() => setQuickTrigger(null)}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'initiatives' && (
            <InitiativesTab
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'events' && (
            <EventsTab
              autoOpenModal={quickTrigger === 'manage-events'}
              onModalHandled={() => setQuickTrigger(null)}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
              onDataChanged={loadOverview}
            />
          )}

          {activeTab === 'media' && (
            <MediaTab onNotify={showToast} onUnauthorized={handleUnauthorized} />
          )}

          {activeTab === 'reports' && (
            <ReportsExportTab
              currentAdmin={adminUser}
              autoOpenUpdates={quickTrigger === 'send-updates'}
              onModalHandled={() => setQuickTrigger(null)}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
            />
          )}

          {activeTab === 'users' && (
            <UsersRolesTab
              currentAdmin={adminUser}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              currentAdmin={adminUser}
              onProfileUpdated={(updated) => setAdminUser((prev) => ({ ...prev, ...updated }))}
              onNotify={showToast}
              onUnauthorized={handleUnauthorized}
            />
          )}
        </main>
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-xl text-xs font-bold border ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white border-rose-700'
              : 'bg-[#0B2C52] text-white border-sky-700'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-200 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
