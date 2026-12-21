'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  ChevronRight,
  Film,
  FileText,
  Home,
  Images,
  MapPin,
  Megaphone,
  Newspaper,
  Play,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const MEDIA_TABS = [
  { key: 'All', en: 'All Highlights', hi: 'सभी मीडिया', icon: Images },
  { key: 'News', en: 'Latest News & Press', hi: 'ताज़ा समाचार एवं प्रेस', icon: Newspaper },
  { key: 'Press', en: 'Press Coverage', hi: 'प्रेस कवरेज', icon: Newspaper },
  { key: 'Photo', en: 'Photo Gallery', hi: 'फ़ोटो गैलरी', icon: Camera },
  { key: 'Video', en: 'Video Gallery', hi: 'वीडियो गैलरी', icon: Film },
  { key: 'Banner', en: 'Campaign Banners', hi: 'अभियान बैनर', icon: Sparkles },
];

const isVideoAssetUrl = (url = '') =>
  /\.(mp4|webm|ogg)(\?.*)?$/i.test(url) ||
  /youtube\.com|youtu\.be|vimeo\.com/i.test(url);

const toEmbedVideoUrl = (url = '') => {
  const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;
  return url;
};

function MediaTabQuerySync({ onTab }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && MEDIA_TABS.some((t) => t.key === tab)) {
      onTab(tab);
    }
  }, [searchParams, onTab]);
  return null;
}

export default function MediaCentrePage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [mediaItems, setMediaItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API_BASE}/api/media`).then((r) => r.json()).catch(() => ({ items: [] })),
      fetch(`${API_BASE}/api/events`).then((r) => r.json()).catch(() => ({ events: [] })),
      fetch(`${API_BASE}/api/updates`).then((r) => r.json()).catch(() => ({ updates: [] })),
      fetch(`${API_BASE}/api/blog`).then((r) => r.json()).catch(() => ({ posts: [] })),
    ]).then(([mData, eData, uData, bData]) => {
      if (!active) return;
      setMediaItems(Array.isArray(mData?.items) ? mData.items : []);
      setEvents(Array.isArray(eData?.events) ? eData.events : []);
      setUpdates(Array.isArray(uData?.updates) ? uData.updates : []);
      setRecentBlogs(Array.isArray(bData?.posts) ? bData.posts.slice(0, 4) : []);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredMedia = useMemo(() => {
    if (activeTab === 'All') return mediaItems;
    if (activeTab === 'News') return mediaItems.filter((item) => item.type === 'News' || item.type === 'Press');
    return mediaItems.filter((item) => item.type === activeTab);
  }, [mediaItems, activeTab]);

  const counts = useMemo(() => ({
    Photo: mediaItems.filter((i) => i.type === 'Photo').length,
    Video: mediaItems.filter((i) => i.type === 'Video').length,
    Press: mediaItems.filter((i) => i.type === 'Press').length,
    Events: events.length,
  }), [mediaItems, events]);

  const formatDate = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Suspense fallback={null}>
        <MediaTabQuerySync onTab={setActiveTab} />
      </Suspense>
      <HomeNavbar />

      <main className="flex-1">
        {/* 1. HERO BANNER */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#0B2C52] via-[#12427A] to-[#0E3967] text-white">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-amber-200">
                <Megaphone className="w-4 h-4 text-[#F26522]" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {bi('Future Forge Foundation — Official Media Hub', 'फ्यूचर फोर्ज फाउंडेशन — आधिकारिक मीडिया केंद्र')}
                </span>
              </div>
              <h1 className={`text-3xl sm:text-4xl xl:text-[42px] font-black leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Media Centre & Newsroom', 'मीडिया केंद्र एवं समाचार प्रकोष्ठ')}
              </h1>
              <p className={`text-xs sm:text-sm text-sky-100 max-w-2xl leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {bi(
                  'Stay updated with Future Forge field photographs, awareness camp videos, press releases, upcoming community events, and official foundation bulletins.',
                  'संस्था की जमीनी गतिविधियों, जागरूकता शिविरों की झलकियाँ, प्रेस कवरेज, आगामी कार्यक्रमों और आधिकारिक घोषणाओं की ताज़ा जानकारी प्राप्त करें।'
                )}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/blog"
                  className={`inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs sm:text-sm font-extrabold text-white shadow transition ${isHi ? 'font-devanagari' : ''}`}
                >
                  <span>{bi('Read All Blog Articles', 'ब्लॉग लेख पढ़ें')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact-us"
                  className={`inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-5 py-2 text-xs sm:text-sm font-bold text-white transition ${isHi ? 'font-devanagari' : ''}`}
                >
                  <span>{bi('Press & Media Enquiry', 'मीडिया संपर्क करें')}</span>
                </Link>
              </div>
            </div>

            {/* Live Count Mini Bento */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { labelEn: 'Field Photos', labelHi: 'फ़ोटो गैलरी', value: counts.Photo, color: 'bg-sky-500/20 border-sky-300/30', icon: Camera },
                { labelEn: 'Program Videos', labelHi: 'वीडियो गैलरी', value: counts.Video, color: 'bg-orange-500/20 border-orange-300/30', icon: Film },
                { labelEn: 'Press Coverage', labelHi: 'प्रेस कवरेज', value: counts.Press, color: 'bg-emerald-500/20 border-emerald-300/30', icon: Newspaper },
                { labelEn: 'Scheduled Events', labelHi: 'आयोजित कार्यक्रम', value: counts.Events, color: 'bg-purple-500/20 border-purple-300/30', icon: Calendar },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.labelEn} className={`rounded-xl border p-3.5 backdrop-blur-xs ${stat.color}`}>
                    <Icon className="w-5 h-5 text-amber-300 mb-1.5" />
                    <p className="text-2xl font-black text-white">{loading ? '—' : stat.value}</p>
                    <p className={`text-[11px] font-bold text-sky-100 ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(stat.labelEn, stat.labelHi)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border-b border-slate-200">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F26522]">
                <Home className="w-3.5 h-3.5 text-[#0B2C52]" />
                <span className={isHi ? 'font-devanagari' : ''}>{bi('Home', 'मुखपृष्ठ')}</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className={`font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Media Centre', 'मीडिया केंद्र')}
              </span>
            </div>
          </div>
        </section>

        {/* 2. ANNOUNCEMENTS TICKER / OFFICIAL BULLETINS */}
        <section id="announcements" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 scroll-mt-24">
          <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-[#FFF7ED] to-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F26522] text-white">
                  <Bell className="w-4 h-4" />
                </span>
                <h2 className={`text-sm sm:text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Latest News, Bulletins & Announcements', 'ताज़ा घोषणाएँ, समाचार एवं आधिकारिक बुलेटिन')}
                </h2>
              </div>
              <Link href="/registration?type=Newsletter" className={`text-xs font-extrabold text-[#F26522] hover:underline ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Get Updates (Form 19)', 'अपडेट्स पाएँ')} &rarr;
              </Link>
            </div>
            {updates.length === 0 ? (
              <p className={`text-xs text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Official bulletins and latest foundation news will appear here.', 'आधिकारिक सूचनाएँ एवं ताज़ा समाचार यहाँ प्रकाशित किए जाते हैं।')}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {updates.slice(0, 4).map((u) => (
                  <div key={u._id} className="rounded-lg border border-orange-100 bg-white p-3">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-[#F26522] mb-1">
                      <span>{u.audience || 'All Subscribers'}</span>
                      <span className="text-slate-400">{formatDate(u.createdAt)}</span>
                    </div>
                    <h3 className={`text-xs sm:text-[13px] font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(u.subjectEn, u.subjectHi || u.subjectEn)}
                    </h3>
                    <p className={`text-[11.5px] text-slate-600 mt-1 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(u.messageEn, u.messageHi || u.messageEn)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. FILTERABLE PHOTO, VIDEO & PRESS GALLERY */}
        <section id="media-gallery" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className={`text-xl sm:text-2xl font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Gallery & Press Coverage', 'गैलरी एवं प्रेस कवरेज')}
              </h2>
              <p className={`text-xs text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Synced directly from Admin Media Management', 'सीधे एडमिन मीडिया प्रबंधन से जुड़ा हुआ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MEDIA_TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold border transition ${
                      active
                        ? 'bg-[#0B2C52] text-white border-[#0B2C52] shadow-sm'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-[#F26522]'
                    } ${isHi ? 'font-devanagari' : ''}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{bi(t.en, t.hi)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-60 rounded-xl bg-white border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-500">
              {bi('No media items found in this category yet.', 'इस श्रेणी में अभी कोई मीडिया सामग्री उपलब्ध नहीं है।')}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredMedia.map((item) => (
                <article
                  key={item._id}
                  onClick={() => setLightboxItem(item)}
                  className="group cursor-pointer rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#F26522] hover:shadow-md overflow-hidden flex flex-col justify-between transition"
                >
                  <div className="relative h-44 bg-slate-200 overflow-hidden">
                    <img
                      src={item.url || '/assets/hero-youth.png'}
                      alt={bi(item.titleEn, item.titleHi || item.titleEn)}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#0B2C52]/90 text-white px-2.5 py-0.5 text-[10px] font-bold">
                      {item.type}
                    </span>
                    {item.type === 'Video' && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F26522] text-white shadow-lg">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#F26522]">
                        {item.category || 'General'}
                      </p>
                      <h3 className={`mt-0.5 text-xs sm:text-[13px] font-extrabold text-[#0B2C52] line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                        {bi(item.titleEn, item.titleHi || item.titleEn)}
                      </h3>
                      {(item.captionEn || item.captionHi) && (
                        <p className={`mt-1 text-[11px] text-slate-600 line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                          {bi(item.captionEn, item.captionHi || item.captionEn)}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 4. UPCOMING & RECENT EVENTS + LATEST BLOG HIGHLIGHTS */}
        <section id="events-section" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24">
          {/* Events */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#15803D]" />
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Events, Camps & Workshops', 'आगामी कार्यक्रम एवं शिविर')}
                </h2>
              </div>
              <Link
                href="/registration?type=Event"
                className={`text-xs font-extrabold text-[#F26522] hover:underline ${isHi ? 'font-devanagari' : ''}`}
              >
                {bi('Register for Event', 'कार्यक्रम पंजीकरण')} &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              {events.length === 0 ? (
                <p className={`text-xs text-slate-500 py-6 text-center ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('No scheduled events found right now.', 'अभी कोई आगामी कार्यक्रम निर्धारित नहीं है।')}
                </p>
              ) : events.map((ev) => (
                <div key={ev._id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10.5px]">
                      <span className={`rounded-full px-2.5 py-0.5 font-extrabold ${
                        ev.status === 'Upcoming'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}>
                        {ev.status}
                      </span>
                      <span className="font-bold text-[#0B2C52]">{formatDate(ev.eventDate)}</span>
                      <span className="text-slate-500">&bull; {ev.category}</span>
                    </div>
                    <h3 className={`text-xs sm:text-sm font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(ev.titleEn, ev.titleHi || ev.titleEn)}
                    </h3>
                    <p className={`text-[11px] text-slate-600 flex items-center gap-1 ${isHi ? 'font-devanagari' : ''}`}>
                      <MapPin className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                      <span>{bi(ev.locationEn, ev.locationHi || ev.locationEn)}</span>
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-3">
                    <span className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#0B2C52]" />
                      {ev.attendeesExpected || 100}+
                    </span>
                    <Link
                      href={`/registration?type=Event&event=${encodeURIComponent(bi(ev.titleEn, ev.titleHi || ev.titleEn))}`}
                      className={`rounded-full bg-[#0B2C52] hover:bg-[#F26522] px-3.5 py-1.5 text-[11px] font-bold text-white transition ${isHi ? 'font-devanagari' : ''}`}
                    >
                      {bi('Join', 'जुड़ें')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Blogs Snapshot */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#F26522]" />
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Latest Knowledge Articles', 'ताज़ा ब्लॉग एवं लेख')}
                </h2>
              </div>
              <Link href="/blog" className={`text-xs font-extrabold text-[#F26522] hover:underline ${isHi ? 'font-devanagari' : ''}`}>
                {bi('All Articles', 'सभी लेख')} &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              {recentBlogs.length === 0 ? (
                <p className={`text-xs text-slate-500 py-6 text-center ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Explore all articles on Future Forge Blog.', 'फ्यूचर फोर्ज ब्लॉग पर सभी ज्ञान लेख पढ़ें।')}
                </p>
              ) : recentBlogs.map((b) => (
                <Link
                  key={b._id || b.slug}
                  href={`/blog/${b.slug}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 p-2.5 hover:border-[#F26522] hover:bg-[#FFFDFB] transition"
                >
                  <img
                    src={b.coverImage || '/assets/blog-1.jpg'}
                    alt=""
                    className="h-14 w-16 rounded-lg object-cover shrink-0 bg-slate-200"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold text-[#F26522]">{b.category}</span>
                    <h3 className={`text-xs font-extrabold text-[#0B2C52] line-clamp-2 leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                      {bi(b.titleEn, b.titleHi || b.titleEn)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Media Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
            <div className="shrink-0 flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F26522]">
                  {lightboxItem.type} &bull; {lightboxItem.category}
                </span>
                <h3 className={`text-sm sm:text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(lightboxItem.titleEn, lightboxItem.titleHi || lightboxItem.titleEn)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={bi('Close preview', 'बंद करें')}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <div className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                {lightboxItem.type === 'Video' && isVideoAssetUrl(lightboxItem.url) ? (
                  /\.(mp4|webm|ogg)(\?.*)?$/i.test(lightboxItem.url) ? (
                    <video src={lightboxItem.url} controls className="w-full max-h-[55vh] mx-auto bg-black" />
                  ) : (
                    <iframe
                      src={toEmbedVideoUrl(lightboxItem.url)}
                      title={bi(lightboxItem.titleEn, lightboxItem.titleHi || lightboxItem.titleEn)}
                      className="w-full aspect-video"
                      allowFullScreen
                    />
                  )
                ) : (
                  <img
                    src={lightboxItem.url || '/assets/hero-youth.png'}
                    alt={bi(lightboxItem.titleEn, lightboxItem.titleHi || lightboxItem.titleEn)}
                    className="w-full max-h-[55vh] object-contain mx-auto"
                  />
                )}
              </div>
              {(lightboxItem.captionEn || lightboxItem.captionHi) && (
                <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(lightboxItem.captionEn, lightboxItem.captionHi || lightboxItem.captionEn)}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <HomeFooter />
    </div>
  );
}
