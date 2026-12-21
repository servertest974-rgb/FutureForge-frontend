'use client';

import React from 'react';
import {
  Users,
  GraduationCap,
  Briefcase,
  Building2,
  UserCheck,
  HeartHandshake,
  Award,
  Home,
  FileSpreadsheet,
  PenSquare,
  CalendarDays,
  BarChart3,
  Mail,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { RegistrationTrendsChart, RegistrationsCategoryDonut } from './AdminCharts';

const KPI_CONFIG = [
  {
    key: 'totalRegistrations',
    en: 'Total Registrations',
    hi: 'कुल पंजीकरण',
    filterCat: 'All',
    Icon: Users,
    iconColor: '#16A34A',
    iconBg: '#DCFCE7',
  },
  {
    key: 'members',
    en: 'Total Members',
    hi: 'कुल सदस्य',
    filterCat: 'Member',
    Icon: Users,
    iconColor: '#0F766E',
    iconBg: '#CCFBF1',
  },
  {
    key: 'students',
    en: 'Students',
    hi: 'विद्यार्थी',
    filterCat: 'Student',
    Icon: GraduationCap,
    iconColor: '#6D28D9',
    iconBg: '#EDE9FE',
  },
  {
    key: 'jobSeekers',
    en: 'Job Seekers',
    hi: 'रोज़गार इच्छुक',
    filterCat: 'Job Seeker',
    Icon: Briefcase,
    iconColor: '#EA580C',
    iconBg: '#FFEDD5',
  },
  {
    key: 'employers',
    en: 'Employers',
    hi: 'नियोक्ता',
    filterCat: 'Employer',
    Icon: Building2,
    iconColor: '#2563EB',
    iconBg: '#DBEAFE',
  },
  {
    key: 'womenRegistered',
    en: 'Women Registered',
    hi: 'महिला पंजीकरण',
    filterCat: 'Women',
    Icon: UserCheck,
    iconColor: '#DB2777',
    iconBg: '#FCE7F3',
  },
  {
    key: 'volunteers',
    en: 'Volunteers',
    hi: 'स्वयंसेवक',
    filterCat: 'Volunteer',
    Icon: HeartHandshake,
    iconColor: '#D97706',
    iconBg: '#FEF3C7',
  },
  {
    key: 'villageReps',
    en: 'Village Representatives',
    hi: 'ग्राम प्रतिनिधि',
    filterCat: 'Village',
    Icon: Home,
    iconColor: '#CA8A04',
    iconBg: '#FEF9C3',
  },
  {
    key: 'mentors',
    en: 'Mentors',
    hi: 'मेंटर्स / विशेषज्ञ',
    filterCat: 'Mentor',
    Icon: Award,
    iconColor: '#0D9488',
    iconBg: '#CCFBF1',
  },
  {
    key: 'publishedBlogs',
    source: 'counts',
    targetTab: 'blog',
    en: 'Blog Articles',
    hi: 'ब्लॉग लेख',
    Icon: PenSquare,
    iconColor: '#7C3AED',
    iconBg: '#F3E8FF',
  },
  {
    key: 'totalEvents',
    source: 'counts',
    targetTab: 'events',
    en: 'Events & Camps',
    hi: 'कार्यक्रम एवं शिविर',
    Icon: CalendarDays,
    iconColor: '#2563EB',
    iconBg: '#DBEAFE',
  },
  {
    key: 'openJobs',
    source: 'counts',
    targetTab: 'employment',
    en: 'Open Job Listings',
    hi: 'सक्रिय नौकरियाँ',
    Icon: BarChart3,
    iconColor: '#16A34A',
    iconBg: '#DCFCE7',
  },
];

const QUICK_ACTIONS = [
  {
    key: 'manage-forms',
    en: 'Manage Forms',
    hi: 'फॉर्म प्रबंधित करें',
    Icon: FileSpreadsheet,
    color: '#7C3AED',
    bg: '#F3E8FF',
  },
  {
    key: 'post-job',
    en: 'Post Job',
    hi: 'नौकरी पोस्ट करें',
    Icon: Briefcase,
    color: '#EA580C',
    bg: '#FFEDD5',
  },
  {
    key: 'publish-blog',
    en: 'Publish Blog',
    hi: 'ब्लॉग प्रकाशित करें',
    Icon: PenSquare,
    color: '#2563EB',
    bg: '#DBEAFE',
  },
  {
    key: 'manage-events',
    en: 'Manage Events',
    hi: 'कार्यक्रम प्रबंधन',
    Icon: CalendarDays,
    color: '#DB2777',
    bg: '#FCE7F3',
  },
  {
    key: 'export-data',
    en: 'Export Data',
    hi: 'डेटा निर्यात करें',
    Icon: BarChart3,
    color: '#16A34A',
    bg: '#DCFCE7',
  },
  {
    key: 'send-updates',
    en: 'Send Updates',
    hi: 'अपडेट भेजें',
    Icon: Mail,
    color: '#0D9488',
    bg: '#CCFBF1',
  },
];

export default function OverviewDashboardView({
  overview,
  loading,
  onNavigateTab,
  onQuickAction,
  onQuickApproveVolunteer,
}) {
  const { lang, bi } = useLanguage();
  const stats = overview?.stats || {};
  const counts = overview?.counts || {};
  const recent = overview?.recentRegistrations || [];
  const pendingVolunteers = overview?.pendingVolunteers || [];
  const pendingApprovalCount = Number(counts.pendingVolunteerApprovals || 0);

  return (
    <div className="space-y-4">
      {/* 1. Primary KPI Stat Cards (4 cols x 3 rows) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {KPI_CONFIG.map((kpi) => {
          const Icon = kpi.Icon;
          const val = Number((kpi.source === 'counts' ? counts[kpi.key] : stats[kpi.key]) || 0);
          return (
            <button
              key={kpi.key}
              type="button"
              onClick={() =>
                kpi.targetTab
                  ? onNavigateTab(kpi.targetTab)
                  : kpi.key === 'volunteers'
                  ? onNavigateTab('volunteers')
                  : onNavigateTab('registrations', kpi.filterCat)
              }
              className="text-left bg-white rounded-xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#0B2C52]/30 transition p-4 flex items-center gap-3.5 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                style={{ backgroundColor: kpi.iconBg }}
              >
                <Icon className="w-6 h-6" style={{ color: kpi.iconColor }} />
              </div>
              <div className="min-w-0">
                <p className="text-2xl font-black text-[#0B2C52] leading-none">
                  {loading ? '...' : val.toLocaleString('en-IN')}
                </p>
                <p
                  className={`text-xs font-semibold text-slate-600 mt-1.5 truncate ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(kpi.en, kpi.hi)}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 1B. Pending Volunteer Login Approvals Queue */}
      {pendingApprovalCount > 0 && (
        <div className="bg-amber-50/80 rounded-xl border border-amber-300 shadow-sm p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-amber-100 text-amber-800">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <h3 className={`text-sm font-extrabold text-[#0B2C52] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                  {bi(
                    `Volunteer Login Approvals Waiting (${pendingApprovalCount})`,
                    `स्वयंसेवक लॉगिन अनुमोदन प्रतीक्षारत (${pendingApprovalCount})`
                  )}
                </h3>
                <p className="text-xs text-amber-900">
                  {bi(
                    'Review newly registered volunteers and approve their portal login access.',
                    'नए पंजीकृत स्वयंसेवकों की समीक्षा करें और लॉगिन अनुमति स्वीकृत करें।'
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('volunteers')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B2C52] hover:bg-[#14447A] text-white text-xs font-bold self-start sm:self-auto"
            >
              <span>{bi('Open Approval Queue', 'सभी अनुमोदन देखें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {pendingVolunteers.slice(0, 3).map((vol) => (
              <div
                key={vol._id}
                className="bg-white rounded-lg border border-amber-200 p-3 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-mono font-bold text-[#0B2C52]">{vol.volunteerId}</p>
                  <p className="font-bold text-slate-800 truncate">{vol.fullName}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {vol.cityBlock}, {vol.district} &bull; +91 {vol.mobile}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickApproveVolunteer?.(vol)}
                  className="shrink-0 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition"
                >
                  {bi('Approve', 'स्वीकृत करें')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Charts Row (Registration Trends Line/Area Chart + Category Donut Chart) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7">
          <RegistrationTrendsChart trends={overview?.trends30Days || []} />
        </div>
        <div className="xl:col-span-5">
          <RegistrationsCategoryDonut
            breakdown={overview?.categoryBreakdown || []}
            total={Number(stats.totalRegistrations || 0)}
          />
        </div>
      </div>

      {/* 3. Quick Actions Strip (Matching Screenshot Bottom Action Tiles) */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-3 sm:p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.Icon;
            return (
              <button
                key={action.key}
                type="button"
                onClick={() => onQuickAction(action.key)}
                className="flex flex-col items-center justify-center gap-2 py-3.5 px-2.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] hover:bg-white hover:shadow-md hover:border-[#F26522]/40 transition group"
              >
                <span
                  className="w-10 h-10 rounded-lg flex items-center justify-center shadow-sm transition-transform group-hover:-translate-y-0.5"
                  style={{ backgroundColor: action.bg }}
                >
                  <Icon className="w-5 h-5" style={{ color: action.color }} />
                </span>
                <span
                  className={`text-xs font-bold text-[#0B2C52] text-center ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {bi(action.en, action.hi)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Operational Snapshot & Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 space-y-2.5">
          <h3 className={`text-sm font-bold text-[#0B2C52] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
            {bi('Live Portal Summary', 'लाइव पोर्टल सारांश')}
          </h3>
          {[
            { labelEn: 'Open Job Listings', labelHi: 'सक्रिय रोज़गार पद', val: counts.openJobs || 0, tab: 'employment' },
            { labelEn: 'Published Articles', labelHi: 'प्रकाशित ब्लॉग लेख', val: counts.publishedBlogs || 0, tab: 'blog' },
            { labelEn: 'Active Initiatives', labelHi: 'सक्रिय पहलें', val: counts.activeInitiatives || 0, tab: 'initiatives' },
            { labelEn: 'Upcoming Events', labelHi: 'आगामी कार्यक्रम', val: counts.upcomingEvents || 0, tab: 'events' },
            { labelEn: 'Newsletter Subscribers', labelHi: 'न्यूज़लेटर सदस्य', val: counts.newsletterSubscribers || 0, tab: 'reports' },
          ].map((row) => (
            <button
              key={row.tab}
              type="button"
              onClick={() => onNavigateTab(row.tab)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs transition"
            >
              <span className={`font-semibold text-slate-700 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                {bi(row.labelEn, row.labelHi)}
              </span>
              <span className="font-black text-[#0B2C52] bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                {row.val}
              </span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/90 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className={`text-sm font-bold text-[#0B2C52] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Recent Registrations & Inquiries', 'नवीनतम पंजीकरण एवं पूछताछ')}
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('registrations')}
              className="text-xs font-bold text-[#F26522] hover:underline inline-flex items-center gap-1"
            >
              <span>{bi('View All', 'सभी देखें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recent.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              {bi('No registrations recorded yet.', 'अभी कोई पंजीकरण दर्ज नहीं हुआ है।')}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                    <th className="py-2 pr-3 font-bold">ID</th>
                    <th className="py-2 pr-3 font-bold">{bi('Name', 'नाम')}</th>
                    <th className="py-2 pr-3 font-bold">{bi('Category', 'श्रेणी')}</th>
                    <th className="py-2 pr-3 font-bold">{bi('Mobile', 'मोबाइल')}</th>
                    <th className="py-2 font-bold">{bi('Status', 'स्थिति')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recent.slice(0, 6).map((item) => (
                    <tr key={`${item.source}-${item._id}`} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 font-mono font-bold text-[#0B2C52] whitespace-nowrap">
                        {item.registrationId}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold text-slate-800 whitespace-nowrap">
                        {item.fullName}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600">{item.category}</td>
                      <td className="py-2.5 pr-3 text-slate-600 whitespace-nowrap">{item.mobile}</td>
                      <td className="py-2.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            ['Approved', 'Verified', 'Active'].includes(item.status)
                              ? 'bg-emerald-50 text-emerald-700'
                              : item.status === 'Rejected'
                              ? 'bg-rose-50 text-rose-700'
                              : item.status === 'Reviewed'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {['Approved', 'Verified', 'Active'].includes(item.status) ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
