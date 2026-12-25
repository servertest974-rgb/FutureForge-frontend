'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import EmailOtpVerification from '@/components/EmailOtpVerification';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

export default function HomeFooter() {
  const { lang, bi } = useLanguage();
  const [email, setEmail] = useState('');
  const [emailVerification, setEmailVerification] = useState(null);
  const [footerConsent, setFooterConsent] = useState(false);
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');
  const [siteInfo, setSiteInfo] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/site-settings`)
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.settings) setSiteInfo(data.settings);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!emailVerification || emailVerification.email !== email.trim().toLowerCase()) {
      setStatus('error');
      setMsg(bi('Please verify your email first.', 'कृपया पहले अपना ईमेल सत्यापित करें।'));
      return;
    }
    if (!footerConsent) {
      setStatus('error');
      setMsg(bi('Please confirm your email update consent.', 'कृपया ईमेल अपडेट्स प्राप्त करने की सहमति दें।'));
      return;
    }
    setStatus('loading');
    setMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), emailVerificationToken: emailVerification.token, subscriptionSource: 'footer', consent: footerConsent }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_VERIFICATION_REQUIRED' || res.status >= 500) setEmailVerification(null);
        throw new Error(data.message || bi('Subscription failed', 'सदस्यता विफल रही'));
      }
      setStatus('success');
      setMsg(
        lang === 'hi'
          ? 'न्यूज़लेटर की सदस्यता सफलतापूर्वक पूरी हुई!'
          : data.message || 'Subscribed successfully!'
      );
      setEmail('');
      setEmailVerification(null);
      setFooterConsent(false);
    } catch (err) {
      setStatus('error');
      setMsg(err.message || bi('Unable to subscribe right now.', 'अभी सदस्यता संभव नहीं है।'));
    }
  };

  return (
    <footer id="footer" className="bg-[#0B2C52] text-slate-200">
      <div className="max-w-[1360px] mx-auto px-4 pt-8 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {/* Column 1: Logo + Mission */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="flex items-center gap-3.5">
              <div className="ff-logo-badge shrink-0 rounded-xl bg-white p-1 shadow-md">
                <img
                  src="/assets/logo.png"
                  alt={bi('Future Forge', 'फ्यूचर फोर्ज')}
                  className="h-24 w-24 sm:h-28 sm:w-28 lg:h-[116px] lg:w-[116px] object-contain"
                />
              </div>
              <div className="min-w-0">
                <span
                  className={`block text-[16px] sm:text-[18px] font-black text-white ${
                    lang === 'hi'
                      ? 'font-devanagari leading-[1.35] pt-0.5 tracking-normal'
                      : 'leading-tight tracking-tight'
                  }`}
                >
                  {bi('FUTURE FORGE', 'फ्यूचर फोर्ज')}
                </span>
                <span className={`block text-[10.5px] font-bold text-[#FACC15] mt-0.5 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                  {bi('Empowering People | Building Skills | Creating Futures', 'सशक्त लोग | कौशल निर्माण | भविष्य निर्माण')}
                </span>
              </div>
            </div>
            <p className={`text-[11px] font-semibold text-sky-200 leading-snug pt-1 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi(
                'Education | Skill Development | Employment | Women Empowerment | Rural Development',
                'शिक्षा | कौशल | रोजगार | महिला सशक्तिकरण | ग्रामीण विकास'
              )}
            </p>
            <p className={`text-[11px] text-slate-300 leading-relaxed pt-1 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi(
                'A people-centric initiative for an inclusive, self-reliant and empowered India.',
                'एक समावेशी, आत्मनिर्भर और सशक्त भारत के निर्माण के लिए समर्पित सामाजिक पहल।'
              )}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className={`text-white font-bold text-sm leading-tight mb-3 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Quick Links', 'त्वरित लिंक')}
            </h4>
            <ul className={`space-y-1.5 text-[11.5px] text-slate-200 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              <li><Link href="/" className="hover:text-[#F26522] transition">&bull; {bi('Home', 'मुखपृष्ठ')}</Link></li>
              <li><Link href="/about" className="hover:text-[#F26522] transition">&bull; {bi('About Us', 'हमारे बारे में')}</Link></li>
              <li><Link href="/initiatives" className="hover:text-[#F26522] transition">&bull; {bi('Our Programs', 'हमारे कार्यक्रम')}</Link></li>
              <li><Link href="/employment-portal" className="hover:text-[#F26522] transition">&bull; {bi('Employment', 'रोजगार पोर्टल')}</Link></li>
              <li><Link href="/registration" className="hover:text-[#F26522] transition">&bull; {bi('Registration', 'पंजीकरण')}</Link></li>
              <li><Link href="/join-us" className="hover:text-[#F26522] transition">&bull; {bi('Join Us', 'हमसे जुड़ें')}</Link></li>
              <li><Link href="/government-schemes" className="hover:text-[#F26522] transition">&bull; {bi('Govt Schemes', 'सरकारी योजनाएँ')}</Link></li>
              <li><Link href="/blog" className="hover:text-[#F26522] transition">&bull; {bi('Blog & Articles', 'ब्लॉग एवं लेख')}</Link></li>
              <li><Link href="/media-centre" className="hover:text-[#F26522] transition">&bull; {bi('Media Centre', 'मीडिया केंद्र')}</Link></li>
              <li><Link href="/support-us" className="hover:text-[#F26522] transition">&bull; {bi('Donate / Support', 'सहयोग एवं दान')}</Link></li>
              <li><Link href="/contact-us" className="hover:text-[#F26522] transition">&bull; {bi('Contact Us', 'संपर्क करें')}</Link></li>
              <li><Link href="/master-admin" className="hover:text-[#F26522] transition">&bull; {bi('Admin Portal', 'एडमिन पोर्टल')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Support Us */}
          <div className="lg:col-span-2">
            <h4 className={`text-white font-bold text-sm leading-tight mb-3 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Support Us', 'हमारा समर्थन करें')}
            </h4>
            <ul className={`space-y-1.5 text-[11.5px] text-slate-200 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              <li><Link href="/registration?type=Volunteer" className="hover:text-[#F26522] transition">&bull; {bi('Become a Volunteer', 'स्वयंसेवक बनें')}</Link></li>
              <li><Link href="/support-us?action=csr" className="hover:text-[#F26522] transition">&bull; {bi('Partner with Us', 'साझेदारी करें')}</Link></li>
              <li><Link href="/support-us?action=donate" className="hover:text-[#F26522] transition">&bull; {bi('Donate Now', 'दान करें')}</Link></li>
              <li><Link href="/support-us?action=sponsor" className="hover:text-[#F26522] transition">&bull; {bi('Support a Program', 'कार्यक्रम सहयोग')}</Link></li>
              <li><Link href="/employment-portal" className="hover:text-[#F26522] transition">&bull; {bi('Career at Future Forge', 'फ्यूचर फोर्ज में करियर')}</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-2">
            <h4 className={`text-white font-bold text-sm leading-tight mb-3 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Contact Us', 'संपर्क करें')}
            </h4>
            <div className="space-y-2 text-[11.5px] text-slate-200">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-200 shrink-0 mt-0.5" />
                <span className={lang === 'hi' ? 'font-devanagari' : ''}>
                  {bi(
                    siteInfo?.addressEn ||
                      'Ward 12, Chand Road, In front of Shriram Engineering, Chourai, Dist. Chhindwara, Madhya Pradesh, 489115',
                    siteInfo?.addressHi ||
                      'वार्ड 12, चाँद रोड, श्रीराम इंजीनियरिंग के सामने, चौरई, जिला छिंदवाड़ा, मध्य प्रदेश - 489115'
                  )}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span>{siteInfo?.contactPhone || '+91 62669 09267'}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span className="truncate">{siteInfo?.contactEmail || 'hariom@futureforge.in'}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span className="truncate">
                  {(siteInfo?.siteUrl || 'https://www.futureforge.in').replace(/^https?:\/\//, '')}
                </span>
              </p>
            </div>
          </div>

          {/* Column 5: Subscribe & Socials */}
          <div className="lg:col-span-3">
            <h4 className={`text-white font-bold text-sm leading-tight mb-3 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Subscribe to Our Updates', 'अपडेट्स के लिए सदस्य बनें')}
            </h4>
            <form onSubmit={handleNewsletter} className="space-y-2 mb-3">
              <div className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => { setEmailVerification(null); setEmail(e.target.value); }}
                  placeholder={bi('Enter your email', 'अपना ईमेल दर्ज करें')}
                  className="flex-1 min-w-0 px-3 py-2 rounded-l bg-white text-slate-900 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  aria-label={bi('Subscribe', 'सदस्यता लें')}
                  className="px-3.5 py-2 rounded-r bg-[#F26522] hover:bg-[#D95416] text-white inline-flex items-center justify-center transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="rounded bg-white px-2 py-1"><EmailOtpVerification email={email} apiBase={API_BASE} verifiedEmail={emailVerification?.email} onVerified={setEmailVerification} bi={bi} isHi={lang === 'hi'} /></div>
              <label className={`flex items-start gap-1.5 text-[10.5px] text-slate-300 cursor-pointer leading-tight ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                <input
                  type="checkbox"
                  required
                  checked={footerConsent}
                  onChange={(e) => setFooterConsent(e.target.checked)}
                  className="mt-0.5 h-3 w-3 accent-[#F26522] shrink-0"
                />
                <span>
                  {bi('I consent to receive Future Forge email updates.', 'मैं फ्यूचर फोर्ज के ईमेल अपडेट्स प्राप्त करने की सहमति देता/देती हूँ।')}
                </span>
              </label>
            </form>
            {status === 'success' && (
              <p className="mb-2 text-[11px] text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{msg}</span>
              </p>
            )}
            {status === 'error' && <p className="mb-2 text-[11px] text-rose-300">{msg}</p>}

            <p className={`text-xs font-bold text-white mb-2 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {bi('Follow Us', 'हमें फॉलो करें')}
            </p>
            <div className="flex items-center gap-2">
              {[
                { key: 'youtubeUrl', fallback: 'https://www.youtube.com/@future_forge_001', placeholders: ['https://www.youtube.com', 'https://youtube.com'], label: 'YouTube', cls: 'bg-[#DC2626] text-xs font-bold', symbol: '▶' },
                { key: 'facebookUrl', fallback: 'https://www.facebook.com/profile.php?id=61597252374355', placeholders: ['https://www.facebook.com', 'https://facebook.com'], label: 'Facebook', cls: 'bg-[#1877F2] text-sm font-black', symbol: 'f' },
                { key: 'instagramUrl', fallback: 'https://www.instagram.com', label: 'Instagram', cls: 'bg-gradient-to-tr from-[#F59E0B] via-[#EC4899] to-[#8B5CF6] text-[11px] font-black', symbol: 'IG' },
                { key: 'twitterUrl', fallback: 'https://x.com/future_forge001', placeholders: ['https://x.com', 'https://twitter.com'], label: 'X', cls: 'bg-[#111827] border border-white/20 text-xs font-black', symbol: '𝕏' },
              ].map((soc) => {
                const rawUrl = String(siteInfo?.[soc.key] || '').trim();
                const normalizedUrl = rawUrl.replace(/\/+$/, '').toLowerCase();
                const isBarePlaceholder = Array.isArray(soc.placeholders) && soc.placeholders.includes(normalizedUrl);
                const href = !rawUrl || isBarePlaceholder ? soc.fallback : rawUrl;
                return (
                  <a
                    key={soc.key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className={`w-8 h-8 rounded-full ${soc.cls} text-white flex items-center justify-center hover:opacity-90`}
                  >
                    {soc.symbol}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Green Bar (#15803D) */}
      <div className="bg-[#15803D] text-white">
        <div className={`max-w-[1360px] mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
          <p>
            {bi(
              '© 2026 Future Forge Foundation. All Rights Reserved.',
              '© 2026 फ्यूचर फोर्ज फाउंडेशन — सर्वाधिकार सुरक्षित।'
            )}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/privacy-policy" className="hover:underline">{bi('Privacy Policy', 'गोपनीयता नीति')}</Link>
            <span>|</span>
            <Link href="/terms-and-conditions" className="hover:underline">{bi('Terms & Conditions', 'नियम एवं शर्तें')}</Link>
            <span>|</span>
            <Link href="/disclaimer" className="hover:underline">{bi('Disclaimer', 'अस्वीकरण')}</Link>
            <span>|</span>
            <Link href="/registration" className="hover:underline">{bi('Sitemap & Forms', 'साइटमैप एवं फॉर्म')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
