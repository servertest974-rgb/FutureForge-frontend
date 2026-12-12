'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import ThemeToggle from '@/components/ThemeToggle';
import { API_BASE, setAdminToken } from './adminApi';

export default function AdminLoginView({ onLoginSuccess }) {
  const { lang, setLang, bi } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        throw new Error(
          data.message || bi('Invalid admin credentials.', 'अमान्य एडमिन लॉगिन विवरण।')
        );
      }
      setAdminToken(data.token);
      onLoginSuccess(data.user);
    } catch (err) {
      setError(err.message || bi('Unable to sign in right now.', 'अभी लॉगिन संभव नहीं है।'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071D38] via-[#0B2C52] to-[#123D72] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-100 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className={lang === 'hi' ? 'font-devanagari' : ''}>
            {bi('Back to Website', 'मुख्य वेबसाइट पर जाएँ')}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle variant="dark" />
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1.5 rounded-full text-xs text-white">
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`font-devanagari transition ${lang === 'hi' ? 'font-extrabold text-[#FACC15]' : 'text-white/75 hover:text-white'}`}
          >
            हिंदी
          </button>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`transition ${lang === 'en' ? 'font-extrabold text-[#FACC15]' : 'text-white/75 hover:text-white'}`}
          >
            English
          </button>
          </div>
        </div>
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0B2C52] px-6 py-6 text-center border-b-4 border-[#F26522]">
          <div className="ff-logo-badge inline-flex items-center justify-center bg-white rounded-xl p-2 shadow-md mb-3">
            <img
              src="/assets/logo.png"
              alt="Future Forge Foundation"
              className="h-14 w-auto object-contain"
            />
          </div>
          <h1 className={`text-xl font-black text-white ${lang === 'hi' ? 'font-devanagari' : ''}`}>
            {bi('Admin Dashboard', 'एडमिन डैशबोर्ड')}
          </h1>
          <p className={`text-xs text-sky-200 mt-1 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
            {bi('Future Forge Foundation Control Panel', 'फ्यूचर फोर्ज फाउंडेशन प्रबंधन पोर्टल')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          {error && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 text-xs font-medium">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className={`block text-xs font-bold text-slate-700 mb-1.5 ${lang === 'hi' ? 'font-devanagari' : ''}`}
            >
              {bi('Admin Email Address', 'एडमिन ईमेल पता')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@futureforge.in"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2C52] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className={`block text-xs font-bold text-slate-700 mb-1.5 ${lang === 'hi' ? 'font-devanagari' : ''}`}
            >
              {bi('Password', 'पासवर्ड')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2C52] focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                aria-label={bi('Toggle password visibility', 'पासवर्ड दिखाएँ/छुपाएँ')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-[#F26522] hover:bg-[#D95416] disabled:opacity-60 text-white font-bold text-sm shadow-md transition inline-flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span className={lang === 'hi' ? 'font-devanagari' : ''}>
              {loading
                ? bi('Signing in...', 'लॉगिन हो रहा है...')
                : bi('Sign In to Dashboard', 'डैशबोर्ड में लॉगिन करें')}
            </span>
          </button>

          <p className={`text-[11px] text-center text-slate-500 pt-1 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
            {bi(
              'Protected administrative access. Unauthorized sign-ins are logged.',
              'सुरक्षित प्रशासनिक प्रवेश। केवल अधिकृत प्रशासकों के लिए।'
            )}
          </p>
        </form>
      </div>

      <p className="text-center text-xs text-sky-200/80">
        © {new Date().getFullYear()} Future Forge Foundation
      </p>
    </div>
  );
}
