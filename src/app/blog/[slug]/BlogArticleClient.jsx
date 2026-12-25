'use client';

import React, { useEffect, useState } from 'react';
import EmailOtpVerification from '@/components/EmailOtpVerification';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  Home,
  Mail,
  MessageSquare,
  Search,
  Send,
  Share2,
  Tag,
  User,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HomeNavbar from '@/components/HomeNavbar';
import HomeFooter from '@/components/HomeFooter';
import {
  formatBlogDate,
  getBlogCategoryMeta,
  splitArticleParagraphs,
} from '@/data/blogCategories';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

export default function BlogArticleClient({
  slug: propSlug = '',
  initialPost = null,
  initialRelated = [],
  initialComments = [],
}) {
  const params = useParams();
  const router = useRouter();
  const slug = String(propSlug || params?.slug || '');
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  const [post, setPost] = useState(initialPost);
  const [related, setRelated] = useState(Array.isArray(initialRelated) ? initialRelated : []);
  const [comments, setComments] = useState(Array.isArray(initialComments) ? initialComments : []);
  const [loading, setLoading] = useState(!initialPost);
  const [notFound, setNotFound] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

  // Share & copy feedback
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);

  // Comment form
  const [commentForm, setCommentForm] = useState({
    authorName: '',
    email: '',
    cityOrDistrict: '',
    comment: '',
  });
  const [commentSending, setCommentSending] = useState(false);
  const [commentStatus, setCommentStatus] = useState('');
  const [commentErr, setCommentErr] = useState('');

  // Inline newsletter
  const [newsEmail, setNewsEmail] = useState('');
  const [emailVerification, setEmailVerification] = useState(null);
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsDone, setNewsDone] = useState(false);
  const [newsErr, setNewsErr] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    if (initialPost && initialPost.slug === slug) {
      setPost(initialPost);
      setRelated(Array.isArray(initialRelated) ? initialRelated : []);
      setComments(Array.isArray(initialComments) ? initialComments : []);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setNotFound(false);
    fetch(`${API_BASE}/api/blog/${encodeURIComponent(slug)}`)
      .then((r) => {
        if (!r.ok) throw new Error('Not found');
        return r.json();
      })
      .then((data) => {
        if (!active) return;
        setPost(data.post);
        setRelated(Array.isArray(data.relatedPosts) ? data.relatedPosts : []);
        setComments(Array.isArray(data.comments) ? data.comments : []);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setNotFound(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, initialPost, initialRelated, initialComments]);

  useEffect(() => {
    if (typeof document === 'undefined' || !post) return;
    const headline = isHi ? post.titleHi || post.titleEn : post.titleEn || post.titleHi;
    if (headline) {
      document.title = isHi ? `फ्यूचर फोर्ज | ${headline}` : `Future Forge | ${headline}`;
    }
  }, [post, isHi]);

  const handleSearchRedirect = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    router.push(q ? `/blog?q=${encodeURIComponent(q)}` : '/blog');
  };

  const handleCopyLink = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl || window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // ignore
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    setCommentSending(true);
    setCommentErr('');
    setCommentStatus('');
    try {
      const res = await fetch(`${API_BASE}/api/blog/${encodeURIComponent(slug)}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not post comment');
      setCommentStatus(
        bi(
          'Thank you! Your comment has been sent for editorial approval.',
          'धन्यवाद! आपकी टिप्पणी संपादकीय समीक्षा के लिए प्राप्त हो गई है और अनुमोदन के बाद यहाँ दिखाई देगी।'
        )
      );
      setCommentForm({ authorName: '', email: '', cityOrDistrict: '', comment: '' });
    } catch (err) {
      setCommentErr(err.message || bi('Unable to submit comment.', 'टिप्पणी जमा नहीं हो सकी।'));
    } finally {
      setCommentSending(false);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    if (!emailVerification || emailVerification.email !== newsEmail.trim().toLowerCase()) {
      setNewsErr(bi('Please verify your email first.', 'कृपया पहले अपना ईमेल सत्यापित करें।'));
      return;
    }
    if (!newsConsent) {
      setNewsErr(bi('Please consent to receive email updates.', 'कृपया ईमेल अपडेट्स प्राप्त करने की सहमति दें।'));
      return;
    }
    setNewsErr('');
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED' || res.status >= 500) setEmailVerification(null);
        setNewsErr(data.message || bi('Subscription failed.', 'सदस्यता विफल रही।'));
        return;
      }
      setNewsDone(true);
      setNewsEmail('');
      setEmailVerification(null);
      setNewsConsent(false);
    } catch {
      setNewsErr(bi('Unable to subscribe right now.', 'अभी सदस्यता संभव नहीं है।'));
    }
  };

  const catMeta = getBlogCategoryMeta(post?.category);
  const CatIcon = catMeta.icon;
  const titleText = post ? (isHi ? post.titleHi || post.titleEn : post.titleEn || post.titleHi) : '';
  const excerptText = post ? (isHi ? post.excerptHi || post.excerptEn : post.excerptEn || post.excerptHi) : '';
  const paragraphs = post
    ? splitArticleParagraphs(isHi ? post.contentHi || post.contentEn : post.contentEn || post.contentHi)
    : [];

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(titleText);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <HomeNavbar />

      <main className="flex-1">
        {/* Breadcrumb + Search Bar */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F26522] shrink-0">
                <Home className="w-3.5 h-3.5 text-[#0B2C52]" />
                <span className={isHi ? 'font-devanagari' : ''}>{bi('Home', 'मुखपृष्ठ')}</span>
              </Link>
              <span className="text-slate-400">/</span>
              <Link href="/blog" className={`hover:text-[#F26522] shrink-0 ${isHi ? 'font-devanagari' : ''}`}>
                {bi('Blog', 'ब्लॉग')}
              </Link>
              {post && (
                <>
                  <span className="text-slate-400">/</span>
                  <span className={`font-bold text-[#0B2C52] truncate ${isHi ? 'font-devanagari' : ''}`}>
                    {titleText}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <form onSubmit={handleSearchRedirect} className="hidden sm:flex items-center rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 focus-within:border-[#F26522]">
                <Search className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={bi('Search blog articles...', 'ब्लॉग लेख खोजें...')}
                  className={`w-40 bg-transparent text-[11px] text-slate-800 outline-none ${isHi ? 'font-devanagari' : ''}`}
                />
              </form>
              <Link
                href="/blog"
                className={`inline-flex items-center gap-1 text-[#0B2C52] hover:text-[#F26522] font-bold shrink-0 ${isHi ? 'font-devanagari' : ''}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{bi('Back to Blog', 'ब्लॉग पर वापस')}</span>
              </Link>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="max-w-5xl mx-auto px-4 py-10 space-y-4">
            <div className="h-72 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            <div className="h-44 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          </div>
        ) : notFound || !post ? (
          <div className="max-w-3xl mx-auto px-4 py-14 text-center">
            <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm space-y-3">
              <h1 className="text-xl font-black text-[#0B2C52]">
                {bi('Article Not Found', 'लेख उपलब्ध नहीं है')}
              </h1>
              <p className="text-xs text-slate-600">
                {bi('The requested blog article may have been moved or is awaiting editorial publishing.', 'माँगा गया लेख हटाया गया हो सकता है या अभी प्रकाशित नहीं हुआ है।')}
              </p>
              <Link href="/blog" className="inline-flex items-center gap-1.5 rounded-full bg-[#F26522] px-5 py-2 text-xs font-extrabold text-white">
                <ArrowLeft className="w-3.5 h-3.5" />
                {bi('Browse All Articles', 'सभी लेख देखें')}
              </Link>
            </div>
          </div>
        ) : (
          <article className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-6">
            {/* Article Header + Hero Image */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="relative h-60 sm:h-80 bg-slate-200">
                <img
                  src={post.coverImage || '/assets/blog-1.jpg'}
                  alt={titleText}
                  className={`w-full h-full ${
                    post.coverImage?.includes('founder-hariom')
                      ? 'object-contain bg-[#46474A]'
                      : 'object-cover object-top'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/blog?category=${encodeURIComponent(catMeta.id)}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-white shadow hover:opacity-95 transition ${catMeta.badgeBg} ${isHi ? 'font-devanagari' : ''}`}
                  >
                    <CatIcon className="w-3.5 h-3.5" />
                    {bi(catMeta.en, catMeta.hi)}
                  </Link>
                  <div className="flex items-center gap-3 text-[11.5px] font-bold text-white/95">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      {post.readingTimeMinutes || 5} {bi('min read', 'मिनट पढ़ें')}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-amber-300" />
                      {Number(post.views || 0).toLocaleString()} {bi('views', 'पाठक')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-8">
                <h1 className={`text-2xl sm:text-3xl font-black text-[#0B2C52] leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                  {titleText}
                </h1>

                {excerptText && (
                  <p className={`mt-3 text-sm sm:text-base font-medium text-slate-600 leading-relaxed border-l-4 border-[#F26522] pl-3.5 ${isHi ? 'font-devanagari' : ''}`}>
                    {excerptText}
                  </p>
                )}

                {/* Meta Row */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0B2C52]">
                      <User className="w-4 h-4 text-[#F26522]" />
                      {post.author || 'Shri Hariom Verma'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                      {bi('Published:', 'प्रकाशित:')} {formatBlogDate(post.publishedAt || post.createdAt, isHi)}
                    </span>
                    {post.updatedAt && (
                      <span className="inline-flex items-center gap-1">
                        {bi('Updated:', 'अद्यतन:')} {formatBlogDate(post.updatedAt, isHi)}
                      </span>
                    )}
                  </div>

                  {/* Share Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 font-bold text-[#0B2C52] mr-1">
                      <Share2 className="w-3.5 h-3.5 text-[#F26522]" />
                      {bi('Share:', 'शेयर करें:')}
                    </span>
                    <a
                      href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white px-2.5 py-1 text-[11px] font-bold transition"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#1877F2] hover:opacity-90 text-white px-2.5 py-1 text-[11px] font-bold transition"
                    >
                      Facebook
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#0A66C2] hover:opacity-90 text-white px-2.5 py-1 text-[11px] font-bold transition"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-slate-800 hover:bg-black text-white px-2.5 py-1 text-[11px] font-bold transition"
                    >
                      X
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-2.5 py-1 text-[11px] font-bold text-[#0B2C52] hover:bg-slate-100"
                    >
                      <Copy className="w-3 h-3" />
                      {copied ? bi('Copied!', 'कॉपी हुआ') : bi('Copy', 'लिंक')}
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className={`mt-6 space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-800 ${isHi ? 'font-devanagari' : ''}`}>
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Clickable Tags */}
                {Array.isArray(post.tags) && post.tags.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-[#F26522]" />
                    {post.tags.map((t) => (
                      <Link
                        key={t}
                        href={`/blog?q=${encodeURIComponent(t)}`}
                        className="rounded-full bg-slate-100 border border-slate-200 hover:border-[#F26522] hover:text-[#F26522] px-2.5 py-0.5 text-[11px] font-bold text-[#0B2C52] transition"
                      >
                        #{t}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Author Bio Box */}
                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="h-11 w-11 rounded-full bg-[#0B2C52] text-white font-black text-sm flex items-center justify-center shrink-0">
                      {(post.author || 'F').charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2C52]">
                        {post.author || 'Future Forge Editorial Team'}
                        {post.authorRole && (
                          <span className="font-semibold text-[#F26522] ml-2">&bull; {post.authorRole}</span>
                        )}
                      </p>
                      <p className="text-[11.5px] text-slate-600 mt-0.5">
                        {post.authorBio || bi('Sharing practical career, skill, and community empowerment knowledge across rural and urban India.', 'ग्रामीण एवं शहरी युवाओं तक शिक्षा, कौशल एवं स्वावलंबन मार्गदर्शन पहुँचाने के लिए समर्पित।')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Registration CTA + Newsletter Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-r from-[#0B2C52] to-[#12427A] text-white p-5 shadow-sm flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-amber-300">
                    {bi('Take Action Today', 'अगला कदम बढ़ाएँ')}
                  </span>
                  <h2 className={`mt-1 text-base sm:text-lg font-black ${isHi ? 'font-devanagari' : ''}`}>
                    {bi(catMeta.regLabelEn, catMeta.regLabelHi)}
                  </h2>
                  <p className={`mt-1 text-xs text-sky-100 ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Connect directly with our coordinators and district programs in 2 minutes.', '2 मिनट में पंजीकरण करें और संबंधित अभियान व मार्गदर्शन से सीधे जुड़ें।')}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/registration?type=${encodeURIComponent(catMeta.regType)}`}
                    className={`inline-flex items-center gap-1.5 rounded-full bg-[#F26522] hover:bg-[#D95416] px-5 py-2 text-xs font-extrabold text-white transition ${isHi ? 'font-devanagari' : ''}`}
                  >
                    <span>{bi('Open Registration Form', 'पंजीकरण फॉर्म खोलें')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#ECFDF5] to-white p-5 shadow-sm flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wide text-[#15803D]">
                    <Mail className="w-3.5 h-3.5" />
                    {bi('Free Newsletter Alerts', 'निःशुल्क न्यूज़लेटर अलर्ट')}
                  </span>
                  <h2 className={`mt-1 text-base font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                    {bi('Get New Hindi & English Guides in Your Inbox', 'नए लेख एवं सरकारी योजना अपडेट्स सीधे पाएं')}
                  </h2>
                </div>
                {newsDone ? (
                  <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {bi('Subscribed successfully!', 'सदस्यता सफलतापूर्वक पूरी हुई!')}
                  </p>
                ) : (
                  <form onSubmit={handleNewsletter} className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="email"
                        required
                        value={newsEmail}
                        onChange={(e) => { setEmailVerification(null); setNewsEmail(e.target.value); }}
                        placeholder={bi('Enter email address', 'ईमेल पता दर्ज करें')}
                        className="flex-1 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#15803D]"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#15803D] hover:bg-[#14532D] px-4 py-2 text-xs font-extrabold text-white shrink-0"
                      >
                        {bi('Subscribe', 'जुड़ें')}
                      </button>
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
                    {newsErr && <p className="text-[11px] font-bold text-rose-600">{newsErr}</p>}
                  </form>
                )}
              </div>
            </div>

            {/* Related Articles */}
            {related.length > 0 && (
              <section className="space-y-3">
                <h2 className={`text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Related Articles', 'संबंधित लेख')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((rel) => (
                    <Link
                      key={rel._id || rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-[#F26522] transition flex flex-col justify-between"
                    >
                      <div className="h-32 bg-slate-200">
                        <img
                          src={rel.coverImage || '/assets/blog-1.jpg'}
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-3.5">
                        <span className="text-[10px] font-extrabold text-[#F26522]">{rel.category}</span>
                        <h3 className={`mt-1 text-xs font-extrabold text-[#0B2C52] line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                          {isHi ? (rel.titleHi || rel.titleEn) : (rel.titleEn || rel.titleHi)}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Moderated Reader Comments */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <MessageSquare className="w-5 h-5 text-[#F26522]" />
                <h2 className={`text-base sm:text-lg font-black text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Reader Comments', 'पाठकों की टिप्पणियाँ')} ({comments.length})
                </h2>
              </div>

              {comments.length === 0 ? (
                <p className={`text-xs text-slate-500 ${isHi ? 'font-devanagari' : ''}`}>
                  {bi(
                    'No approved comments yet. Share your thoughts below!',
                    'अभी कोई अनुमोदित टिप्पणी नहीं है। नीचे अपने विचार साझा करें!'
                  )}
                </p>
              ) : (
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c._id} className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-[#0B2C52]">
                          {c.authorName}
                          {c.cityOrDistrict && (
                            <span className="font-semibold text-slate-500 ml-1.5">({c.cityOrDistrict})</span>
                          )}
                        </span>
                        <span className="text-[10.5px] text-slate-400">{formatBlogDate(c.createdAt, isHi)}</span>
                      </div>
                      <p className={`mt-1.5 text-xs text-slate-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                        {c.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleCommentSubmit} className="pt-2 border-t border-slate-100 space-y-3">
                <h3 className={`text-sm font-extrabold text-[#0B2C52] ${isHi ? 'font-devanagari' : ''}`}>
                  {bi('Leave a Comment (Moderated)', 'अपनी टिप्पणी लिखें (समीक्षा उपरांत प्रकाशित)')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <input
                    type="text"
                    required
                    value={commentForm.authorName}
                    onChange={(e) => setCommentForm({ ...commentForm, authorName: e.target.value })}
                    placeholder={bi('Your Name *', 'आपका नाम *')}
                    className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#0B2C52]"
                  />
                  <input
                    type="email"
                    value={commentForm.email}
                    onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                    placeholder={bi('Email (Optional)', 'ईमेल (वैकल्पिक)')}
                    className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#0B2C52]"
                  />
                  <input
                    type="text"
                    value={commentForm.cityOrDistrict}
                    onChange={(e) => setCommentForm({ ...commentForm, cityOrDistrict: e.target.value })}
                    placeholder={bi('City / District', 'शहर / जिला')}
                    className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#0B2C52]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={commentForm.comment}
                  onChange={(e) => setCommentForm({ ...commentForm, comment: e.target.value })}
                  placeholder={bi('Share your feedback or question on this article...', 'इस लेख पर अपने विचार या प्रश्न लिखें...')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#0B2C52]"
                />
                {commentErr && <p className="text-xs font-bold text-rose-600">{commentErr}</p>}
                {commentStatus && (
                  <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{commentStatus}</span>
                  </p>
                )}
                <button
                  type="submit"
                  disabled={commentSending}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2C52] hover:bg-[#F26522] px-5 py-2 text-xs font-extrabold text-white transition disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{commentSending ? bi('Submitting...', 'भेजा जा रहा है...') : bi('Post Comment', 'टिप्पणी भेजें')}</span>
                </button>
              </form>
            </section>
          </article>
        )}
      </main>

      <HomeFooter />
    </div>
  );
}
