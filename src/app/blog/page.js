'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  Clock,
  Eye,
  Flame,
  Mail,
  PenLine,
  Search,
  Star,
  Tag,
  User,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';
import WriteForUsModal from '@/components/WriteForUsModal';
import {
  BLOG_CATEGORIES_13,
  formatBlogDate,
  getBlogCategoryMeta,
} from '@/data/blogCategories';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

const TOPIC_TAGS = [
  { id: 'rural', match: ['rural', 'village', 'gram'], en: '#Rural Development', hi: '#ग्रामीण विकास' },
  { id: 'employment', match: ['employment', 'job', 'resume', 'interview'], en: '#Youth Employment', hi: '#युवा रोजगार' },
  { id: 'skills', match: ['skill', 'digital', 'ai', 'artificial intelligence'], en: '#Skill & Digital AI', hi: '#कौशल व AI' },
  { id: 'women', match: ['women', 'shg'], en: '#Women Empowerment', hi: '#महिला सशक्तिकरण' },
  { id: 'schemes', match: ['scheme', 'pmkvy', 'mudra', 'yojana'], en: '#Govt Schemes', hi: '#सरकारी योजनाएँ' },
  { id: 'vision2047', match: ['vision 2047', 'viksit', 'volunteer', 'future forge'], en: '#Vision 2047', hi: '#विज़न 2047' },
];

function BlogQuerySync({ onSync }) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get('category') || '';
  const qParam = searchParams.get('q') || '';

  useEffect(() => {
    onSync(catParam, qParam);
  }, [catParam, qParam, onSync]);

  return null;
}

export default function BlogPage() {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');

  const handleQuerySync = useCallback((catParam, qParam) => {
    setSelectedCategory(
      catParam ? (catParam === 'all' ? 'all' : getBlogCategoryMeta(catParam).id) : 'all'
    );
    if (catParam) {
      setSelectedTopic('');
    }
    const cleanQ = qParam.trim();
    setSearchInput(cleanQ);
    setActiveQuery(cleanQ.toLowerCase());
    if (catParam === '' && !cleanQ) {
      setSelectedTopic('');
    }
    if (typeof window !== 'undefined' && window.location.hash === '#blog-categories') {
      window.requestAnimationFrame(() => {
        document.getElementById('blog-categories')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);
  const [showAllPosts, setShowAllPosts] = useState(false);

  const [writeModalOpen, setWriteModalOpen] = useState(false);

  // Sidebar newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [emailVerification, setEmailVerification] = useState(null);
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsStatus, setNewsStatus] = useState('idle');
  const [newsMsg, setNewsMsg] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/blog`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setPosts(Array.isArray(data?.posts) ? data.posts : []);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim().toLowerCase());
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedTopic('');
    setSearchInput('');
    setActiveQuery('');
    setShowAllPosts(true);
  };

  const featuredArticle = useMemo(() => {
    if (!posts.length) return null;
    return posts.find((p) => p.featured) || posts[0];
  }, [posts]);

  const popularPosts = useMemo(() => {
    if (!posts.length) return [];
    return [...posts].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 4);
  }, [posts]);

  const categoryCounts = useMemo(() => {
    const map = {};
    for (const p of posts) {
      const meta = getBlogCategoryMeta(p.category);
      map[meta.id] = (map[meta.id] || 0) + 1;
    }
    return map;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = activeQuery || searchInput.trim().toLowerCase();
    const isFiltering = selectedCategory !== 'all' || Boolean(selectedTopic) || Boolean(q);
    const list = posts.filter((post) => {
      if (!isFiltering && featuredArticle && (post._id === featuredArticle._id || post.slug === featuredArticle.slug)) {
        return false;
      }
      const catMeta = getBlogCategoryMeta(post.category);
      if (selectedCategory !== 'all' && catMeta.id !== selectedCategory) return false;
      if (selectedTopic) {
        const tObj = TOPIC_TAGS.find((t) => t.id === selectedTopic);
        const hayTag = `${post.category} ${(post.tags || []).join(' ')} ${post.titleEn} ${post.titleHi}`.toLowerCase();
        if (tObj && !tObj.match.some((kw) => hayTag.includes(kw))) return false;
      }
      if (q) {
        const hay = `${post.titleEn} ${post.titleHi} ${post.excerptEn} ${post.excerptHi} ${post.category} ${(post.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!isFiltering && !showAllPosts) {
      return list.slice(0, 6);
    }
    return list;
  }, [posts, featuredArticle, selectedCategory, selectedTopic, activeQuery, searchInput, showAllPosts]);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    if (!emailVerification || emailVerification.email !== newsEmail.trim().toLowerCase()) {
      setNewsStatus('error');
      setNewsMsg(bi('Please verify your email first.', 'कृपया पहले अपना ईमेल सत्यापित करें।'));
      return;
    }
    if (!newsConsent) {
      setNewsStatus('error');
      setNewsMsg(bi('Please consent to receive newsletter emails.', 'कृपया न्यूज़लेटर ईमेल प्राप्त करने की सहमति दें।'));
      return;
    }
    setNewsStatus('loading');
    setNewsMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsEmail.trim(),
          emailVerificationToken: emailVerification.token,
          subscriptionSource: 'blog',
          consent: newsConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED' || res.status >= 500) setEmailVerification(null);
        throw new Error(data.message || 'Failed');
      }
      setNewsStatus('success');
      setNewsMsg(bi('Thank you for subscribing!', 'सदस्यता लेने के लिए धन्यवाद!'));
      setNewsEmail('');
      setEmailVerification(null);
      setNewsConsent(false);
    } catch (error) {
      setNewsStatus('error');
      setNewsMsg(error.message || bi('Please enter a valid email address.', 'कृपया मान्य ईमेल पता दर्ज करें।'));
    }
  };

  const featuredCat = featuredArticle ? getBlogCategoryMeta(featuredArticle.category) : BLOG_CATEGORIES_13[0];
  const FeaturedCatIcon = featuredCat.icon;

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Suspense fallback={null}>
        <BlogQuerySync onSync={handleQuerySync} />
      </Suspense>
      <HomeNavbar />

      <main>
        {/* 1. BLOG HERO BANNER */}
        <section className="relative mx-auto max-w-[1360px] overflow-hidden bg-[#0A2B52] text-white">
          <div
            className="absolute inset-0 lg:left-[35%]"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 8%, #000000 18%, #000000 100%)',
            }}
          >
            <img
              src="/assets/hero-youth.png"
              alt={bi('Future Forge Community Youth', 'फ्यूचर फोर्ज समुदाय के युवा')}
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,36,70,0.92) 0%, rgba(11,44,82,0.72) 55%, rgba(11,44,82,0.28) 100%)',
            }}
          />

          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -bottom-10 -right-10 h-28 w-44 -rotate-[22deg] bg-[#49A045]/90"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -bottom-4 -right-6 h-16 w-48 -rotate-[22deg] bg-[#F26522]"
          />

          <div className="relative z-10 px-5 py-7 sm:px-8 lg:px-10 min-h-[250px] flex items-center">
            <div className="max-w-[540px]">
              <div className="inline-flex items-center rounded-md bg-gradient-to-r from-[#E65100] via-[#F26522] to-[#FB8C00] px-4 py-1.5 shadow-md -rotate-[1deg] mb-3">
                <span className={`text-sm font-black text-white tracking-wide ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Future Forge Blog', 'फ्यूचर फोर्ज ब्लॉग')}
                </span>
              </div>

              <h1
                className={`text-2xl sm:text-3xl lg:text-[36px] font-black leading-[1.2] text-[#FACC15] drop-shadow ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'From Knowledge to Opportunity, From Opportunity to Self-Reliance',
                  'ज्ञान से अवसर तक, अवसर से आत्मनिर्भरता तक।'
                )}
              </h1>

              <p
                className={`mt-2.5 text-xs sm:text-sm font-extrabold tracking-wide text-sky-200 ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  '13 Knowledge Categories • Bilingual Articles • Ground Updates',
                  '13 ज्ञान श्रेणियाँ • हिंदी व अंग्रेजी लेख • ज़मीनी मार्गदर्शन'
                )}
              </p>

              <p
                className={`mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-100 max-w-[490px] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {bi(
                  'Trusted information, career roadmaps, government scheme guides, and community inspiration across education, skills, employment, health, and legal literacy.',
                  'शिक्षा, रोजगार, कौशल विकास, उद्यमिता, सरकारी योजनाओं, महिला सशक्तिकरण, स्वास्थ्य एवं कानूनी जागरूकता पर उपयोगी व विश्वसनीय मार्गदर्शन।'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* 2. ALL 13 BLOG CATEGORIES FILTER BAR */}
        <section
          id="blog-categories"
          className="mx-auto max-w-[1360px] px-4 pt-5 pb-3 sm:px-6 lg:px-8 scroll-mt-24 lg:scroll-mt-32 xl:scroll-mt-24"
        >
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F26522]" />
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('13 Blog Categories', '13 ब्लॉग श्रेणियाँ')} ({posts.length} {bi('Articles', 'लेख')})
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {(selectedCategory !== 'all' || selectedTopic || activeQuery) && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className={`text-xs font-extrabold text-[#F26522] hover:underline ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Show All Articles', 'सभी लेख दिखाएँ')}
                  </button>
                )}
                <span className={`text-xs italic font-semibold text-[#1D4ED8] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Explore insights by category', 'अपनी रुचि की श्रेणी चुनें')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition hover:-translate-y-0.5 hover:shadow-md ${
                  selectedCategory === 'all'
                    ? 'border-[#F26522] bg-[#FFF7ED] ring-2 ring-[#F26522]/30 shadow'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <BookOpen className="w-6 h-6 mb-1 text-[#0B2C52]" strokeWidth={2.2} />
                <span className={`text-[11px] font-extrabold leading-tight text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('All Topics', 'सभी श्रेणियाँ')} ({posts.length})
                </span>
              </button>

              {BLOG_CATEGORIES_13.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory((prev) => (prev === cat.id ? 'all' : cat.id))}
                    className={`ff-tint-card relative flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition hover:-translate-y-0.5 hover:shadow-md ${
                      isSelected ? 'border-[#F26522] ring-2 ring-[#F26522]/30 shadow' : 'border-slate-200'
                    }`}
                    style={{ '--ff-card-tint': cat.bg }}
                  >
                    {count > 0 && (
                      <span className="absolute top-1.5 right-1.5 text-[9.5px] font-black text-slate-500">
                        {count}
                      </span>
                    )}
                    <Icon className="w-6 h-6 mb-1" strokeWidth={2.2} style={{ color: cat.color }} />
                    <span
                      className={`text-[11px] font-extrabold leading-tight text-[#0B2C52] ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(cat.en, cat.hi)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. MAIN 12-COLUMN SPLIT (LEFT 8: Featured + Live Posts Grid | RIGHT 4: Search, Popular, Write CTA, Newsletter) */}
        <section className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT 8 COLUMNS */}
            <div className="lg:col-span-8 space-y-5">
              {/* Featured Article Card */}
              {loading && !featuredArticle ? (
                <div className="h-64 rounded-xl bg-white border border-slate-200 animate-pulse" />
              ) : featuredArticle && selectedCategory === 'all' && !selectedTopic && !activeQuery ? (
                <article className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 relative min-h-[220px] bg-slate-200">
                    <img
                      src={featuredArticle.coverImage || '/assets/about-hero.jpg'}
                      alt={bi(featuredArticle.titleEn, featuredArticle.titleHi || featuredArticle.titleEn)}
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F26522] px-3 py-1 text-[11px] font-extrabold text-white shadow ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-200 text-amber-200" />
                      {bi('Featured Article', 'प्रमुख लेख')}
                    </span>
                  </div>

                  <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-white via-white to-amber-50/40">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E40AF] ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <FeaturedCatIcon className="w-4 h-4" style={{ color: featuredCat.color }} />
                          {bi(featuredCat.en, featuredCat.hi)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                          <Eye className="w-3.5 h-3.5 text-[#F26522]" />
                          {Number(featuredArticle.views || 0).toLocaleString()}
                        </span>
                      </div>

                      <h2
                        className={`text-lg sm:text-[21px] font-black leading-snug text-[#0B2C52] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        <Link href={`/blog/${featuredArticle.slug}`} className="hover:text-[#F26522] transition">
                          {bi(featuredArticle.titleEn, featuredArticle.titleHi || featuredArticle.titleEn)}
                        </Link>
                      </h2>

                      <p
                        className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi(featuredArticle.excerptEn, featuredArticle.excerptHi || featuredArticle.excerptEn)}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex flex-wrap items-center gap-4 text-[11.5px] font-semibold text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#0B2C52]" />
                          {formatBlogDate(featuredArticle.publishedAt || featuredArticle.createdAt, isHi)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#0B2C52]" />
                          {featuredArticle.author || 'Shri Hariom Verma'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#0B2C52]" />
                          {featuredArticle.readingTimeMinutes || 5} {bi('min read', 'मिनट पढ़ें')}
                        </span>
                      </div>

                      <Link
                        href={`/blog/${featuredArticle.slug}`}
                        className={`inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs sm:text-[13px] font-extrabold text-white shadow-sm transition ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {bi('Read Full Article', 'पूरा लेख पढ़ें')} <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ) : null}

              {/* Recent Blog Posts Header */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#F26522]" />
                  <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {selectedCategory === 'all'
                      ? bi('Latest Articles & Career Guides', 'नवीनतम लेख एवं मार्गदर्शिका')
                      : bi(
                          getBlogCategoryMeta(selectedCategory).en,
                          getBlogCategoryMeta(selectedCategory).hi
                        )}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllPosts((prev) => !prev)}
                  className={`inline-flex items-center gap-1 text-xs font-extrabold text-[#F26522] hover:underline ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {showAllPosts
                    ? bi('Show Fewer Posts', 'कम लेख दिखाएँ')
                    : bi(`View All Articles (${posts.length})`, `सभी ${posts.length} लेख देखें`)}{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Blog Posts Grid */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="h-64 rounded-xl bg-white border border-slate-200 animate-pulse" />
                  ))}
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <p className={`text-sm font-bold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('No blog articles match the selected filter.', 'चयनित फ़िल्टर के अनुसार कोई लेख नहीं मिला।')}
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className={`mt-3 rounded-lg bg-[#0B2C52] px-4 py-2 text-xs font-bold text-white hover:bg-[#14447A] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {bi('Reset Filters', 'फ़िल्टर रीसेट करें')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredPosts.map((post) => {
                    const cat = getBlogCategoryMeta(post.category);
                    const CatIcon = cat.icon;
                    return (
                      <Link
                        key={post._id || post.slug}
                        href={`/blog/${post.slug}`}
                        className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#F26522] hover:shadow-md transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-36 bg-slate-200 overflow-hidden">
                            <img
                              src={post.coverImage || '/assets/blog-1.jpg'}
                              alt={bi(post.titleEn, post.titleHi || post.titleEn)}
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                            />
                            <span
                              className={`absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#0B2C52] shadow-sm ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              <CatIcon className="w-3 h-3 shrink-0" style={{ color: cat.color }} />
                              {bi(cat.en, cat.hi)}
                            </span>
                          </div>

                          <div className="p-3.5">
                            <h3
                              className={`text-[13.5px] font-black leading-snug text-[#0B2C52] group-hover:text-[#F26522] transition ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(post.titleEn, post.titleHi || post.titleEn)}
                            </h3>
                            <p
                              className={`mt-1.5 text-[11.5px] leading-relaxed text-slate-600 line-clamp-3 ${
                                isHi ? 'font-devanagari' : ''
                              }`}
                            >
                              {bi(post.excerptEn, post.excerptHi || post.excerptEn)}
                            </p>
                          </div>
                        </div>

                        <div className="mx-3.5 mb-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#0B2C52]" />
                            {formatBlogDate(post.publishedAt || post.createdAt, isHi)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#0B2C52]" />
                            {post.readingTimeMinutes || 5} {bi('min', 'मि.')}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {selectedCategory === 'all' && !selectedTopic && !activeQuery && !showAllPosts && posts.length > 7 && (
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllPosts(true)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 border-[#0B2C52] bg-white hover:bg-[#0B2C52] hover:text-white text-[#0B2C52] px-6 py-2 text-xs font-extrabold transition ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    <span>{bi(`Load All ${posts.length} Articles`, `सभी ${posts.length} लेख देखें`)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT 4 COLUMNS SIDEBAR */}
            <aside className="lg:col-span-4 space-y-4">
              {/* 1. Search Blog Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                  <Search className="w-4 h-4 text-[#F26522]" />
                  <h3 className={`text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Search Blog', 'ब्लॉग खोजें')}
                  </h3>
                </div>
                <form onSubmit={handleSearchSubmit} className="flex items-stretch">
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      if (!e.target.value.trim()) setActiveQuery('');
                    }}
                    placeholder={bi('Search articles, topics, schemes...', 'लेख, विषय या योजना खोजें...')}
                    className={`min-w-0 flex-1 rounded-l-lg border border-r-0 border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0B2C52] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label={bi('Search articles', 'लेख खोजें')}
                    className="rounded-r-lg bg-[#F26522] hover:bg-[#D95416] px-3.5 text-white transition"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* 2. Popular Posts Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                  <Flame className="w-4 h-4 text-[#F26522] fill-orange-400" />
                  <h3 className={`text-sm font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Popular Posts', 'लोकप्रिय लेख')}
                  </h3>
                </div>
                <div className="space-y-3">
                  {popularPosts.map((pop) => (
                    <Link
                      key={pop._id || pop.slug}
                      href={`/blog/${pop.slug}`}
                      className="w-full text-left flex items-start gap-3 group"
                    >
                      <img
                        src={pop.coverImage || '/assets/blog-1.jpg'}
                        alt={bi(pop.titleEn, pop.titleHi || pop.titleEn)}
                        className="w-16 h-12 rounded-md object-cover object-top shrink-0 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <h4
                          className={`text-xs font-extrabold leading-snug text-[#0B2C52] group-hover:text-[#F26522] transition line-clamp-2 ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {bi(pop.titleEn, pop.titleHi || pop.titleEn)}
                        </h4>
                        <p className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                          <span className="inline-flex items-center gap-0.5">
                            <Calendar className="w-2.5 h-2.5" />
                            {formatBlogDate(pop.publishedAt || pop.createdAt, isHi)}
                          </span>
                          <span>&bull;</span>
                          <span className="inline-flex items-center gap-0.5">
                            <Eye className="w-2.5 h-2.5" />
                            {Number(pop.views || 0).toLocaleString()}
                          </span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 3. Write for Future Forge Card */}
              <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-[#FFF9ED] to-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-[#0B2C52] font-black text-sm">
                      <Users className="w-4 h-4 text-[#F26522]" />
                      <h3 className={isHi ? 'font-devanagari' : ''}>
                        {bi('Write for Future Forge', 'हमारे साथ लिखें')}
                      </h3>
                    </div>
                    <p
                      className={`mt-2 text-[11.5px] leading-relaxed text-slate-700 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {bi(
                        'Share your thoughts and field experiences on education, skills, employment, rural development or social change on our blog.',
                        'शिक्षा, कौशल, रोजगार, ग्रामीण विकास या सामाजिक बदलाव से जुड़े अपने विचार और अनुभव हमारे ब्लॉग पर साझा करें।'
                      )}
                    </p>
                  </div>

                  <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                    <rect x="10" y="10" width="38" height="46" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                    <line x1="16" y1="22" x2="40" y2="22" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="16" y1="30" x2="40" y2="30" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="16" y1="38" x2="34" y2="38" stroke="#94A3B8" strokeWidth="2" />
                    <g transform="translate(46 14) rotate(26)">
                      <rect x="0" y="0" width="6" height="32" rx="2" fill="#1E3A8A" />
                      <polygon points="0,32 6,32 3,40" fill="#F26522" />
                    </g>
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => setWriteModalOpen(true)}
                  className={`mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5" />
                  {bi('Write for Us', 'लेख भेजें')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 4. Subscribe to Our Newsletter Card (Live /api/newsletter) */}
              <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
                <div className="relative bg-gradient-to-r from-[#14532D] to-[#1D7A46] px-4 py-3 text-white">
                  <div className="flex items-center gap-2.5 pr-8">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#15803D] shadow-xs">
                      <Mail className="h-4 w-4" />
                    </span>
                    <h3 className={`text-xs sm:text-[13px] font-extrabold leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                      {bi('Subscribe to Our Newsletter', 'हमारा न्यूज़लेटर सब्सक्राइब करें')}
                    </h3>
                  </div>
                  <Mail
                    className="pointer-events-none absolute right-2 bottom-1 h-10 w-10 text-amber-300/35 -rotate-12"
                    aria-hidden="true"
                  />
                </div>

                <form onSubmit={handleNewsletterSubmit} className="p-4 space-y-2.5">
                  <p className={`text-[11.5px] leading-relaxed text-slate-600 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(
                      'Get new blog updates, government scheme guides, events and inspiring stories directly in your email.',
                      'नए ब्लॉग, सरकारी योजनाओं की अपडेट, इवेंट्स और प्रेरक कहानियाँ सीधे आपके ईमेल में पाएँ।'
                    )}
                  </p>
                  <div className="flex items-center rounded-lg border border-slate-300 px-3 py-2 focus-within:border-[#15803D]">
                    <Mail className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="email"
                      required
                      value={newsEmail}
                      onChange={(e) => { setEmailVerification(null); setNewsEmail(e.target.value); }}
                      placeholder={bi('Enter your email', 'अपना ईमेल दर्ज करें')}
                      className={`w-full text-xs text-slate-800 outline-none ${isHi ? 'font-devanagari' : ''}`}
                    />
                  </div>
                  <EmailOtpVerification email={newsEmail} apiBase={API_BASE} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={isHi} />
                  <label className={`flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer leading-tight ${isHi ? 'font-devanagari' : ''}`}>
                    <input
                      type="checkbox"
                      required
                      checked={newsConsent}
                      onChange={(e) => setNewsConsent(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 accent-[#15803D] shrink-0"
                    />
                    <span>
                      {bi('I consent to receive Future Forge email updates.', 'मैं फ्यूचर फोर्ज के ईमेल अपडेट्स प्राप्त करने की सहमति देता/देती हूँ।')}
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={newsStatus === 'loading'}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95416] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition disabled:opacity-60 ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {newsStatus === 'loading'
                      ? bi('Subscribing...', 'सब्सक्राइब हो रहा है...')
                      : bi('Subscribe', 'सब्सक्राइब करें')}{' '}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {newsMsg && (
                    <p
                      className={`text-[11px] font-bold text-center ${
                        newsStatus === 'success' ? 'text-emerald-700' : 'text-rose-600'
                      } ${isHi ? 'font-devanagari' : ''}`}
                    >
                      {newsMsg}
                    </p>
                  )}
                </form>
              </div>
            </aside>
          </div>
        </section>

        {/* 4. POPULAR TOPICS TAG STRIP */}
        <section className="mx-auto max-w-[1360px] px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className={`inline-flex items-center gap-1.5 text-xs font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
              <Tag className="w-4 h-4 text-[#F26522]" />
              {bi('Popular Topics:', 'लोकप्रिय विषय:')}
            </span>

            {TOPIC_TAGS.map((tag) => {
              const active = selectedTopic === tag.id;
              return (
                <button
                  type="button"
                  key={tag.id}
                  onClick={() => setSelectedTopic((prev) => (prev === tag.id ? '' : tag.id))}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#0B2C52] text-white border-[#0B2C52]'
                      : 'bg-slate-50 text-[#0B2C52] border-slate-200 hover:border-[#F26522]'
                  } ${isHi ? 'font-devanagari' : ''}`}
                >
                  {bi(tag.en, tag.hi)}
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <WriteForUsModal
        open={writeModalOpen}
        onClose={() => setWriteModalOpen(false)}
        apiBase={API_BASE}
        isHi={isHi}
        bi={bi}
      />

      <HomeFooter />
    </div>
  );
}
