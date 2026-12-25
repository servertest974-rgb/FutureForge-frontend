'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import PortalBrandHeader from '@/components/PortalBrandHeader';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5000';

export default function ResetPasswordPage() {
  const { lang, bi } = useLanguage();
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const linkRead = useRef(false);

  useEffect(() => {
    if (linkRead.current) return;
    linkRead.current = true;
    const params = new URLSearchParams(window.location.hash.slice(1));
    const value = params.get('token') || '';
    window.history.replaceState(window.history.state, '', window.location.pathname);
    setToken(/^[a-f0-9]{64}$/.test(value) ? value : '');
    setReady(true);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (password.length < 6 || password.length > 128) {
      setError(bi('Password must be between 6 and 128 characters.', 'पासवर्ड 6 से 128 अक्षरों का होना चाहिए।'));
      return;
    }
    if (password !== confirmation) {
      setError(bi('The passwords do not match.', 'पासवर्ड मेल नहीं खाते।'));
      return;
    }
    setPending(true);
    try {
      const response = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({ token, newPassword: password }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.code === 'INVALID_RESET') {
          setToken('');
          throw new Error(bi('This reset link is invalid or expired. Please request a new one.', 'यह रीसेट लिंक अमान्य है या समाप्त हो गया है। कृपया नया लिंक मंगाएँ।'));
        }
        throw new Error(bi('Unable to reset your password. Please try again later.', 'पासवर्ड रीसेट नहीं हो सका। कृपया बाद में प्रयास करें।'));
      }
      setToken('');
      setPassword('');
      setConfirmation('');
      setDone(true);
    } catch (err) {
      setError(err instanceof TypeError ? bi('Unable to connect. Please try again.', 'कनेक्ट नहीं हो सका। कृपया फिर प्रयास करें।') : err.message);
    } finally {
      setPending(false);
    }
  };

  const inputClass = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B2C52]';
  return (
    <div className={`min-h-screen bg-[#F4F7FA] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
      <PortalBrandHeader />
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-black text-[#0B2C52]">{bi('Reset your password', 'अपना पासवर्ड रीसेट करें')}</h1>
          {done ? (
            <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{bi('Your password has been reset. Please sign in.', 'आपका पासवर्ड रीसेट हो गया है। कृपया लॉगिन करें।')}</p>
          ) : ready && !token ? (
            <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error || bi('This reset link is invalid or expired. Please request a new one.', 'यह रीसेट लिंक अमान्य है या समाप्त हो गया है। कृपया नया लिंक मंगाएँ।')}</p>
          ) : ready ? (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="new-password" className="mb-1 block text-sm font-bold text-[#0B2C52]">{bi('New password', 'नया पासवर्ड')}</label>
                <input id="new-password" type="password" autoComplete="new-password" minLength={6} maxLength={128} required value={password} onChange={(event) => setPassword(event.target.value)} className={inputClass} />
              </div>
              <div>
                <label htmlFor="confirm-password" className="mb-1 block text-sm font-bold text-[#0B2C52]">{bi('Confirm password', 'पासवर्ड की पुष्टि करें')}</label>
                <input id="confirm-password" type="password" autoComplete="new-password" minLength={6} maxLength={128} required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className={inputClass} />
              </div>
              {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
              <button type="submit" disabled={pending} className="w-full rounded-lg bg-[#F26522] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#D95416] disabled:opacity-60">{pending ? bi('Resetting...', 'रीसेट हो रहा है...') : bi('Reset password', 'पासवर्ड रीसेट करें')}</button>
            </form>
          ) : null}
          <Link href="/login" className="mt-5 inline-block text-sm font-bold text-[#0B2C52] underline">{bi('Back to login', 'लॉगिन पर वापस जाएँ')}</Link>
        </div>
      </main>
    </div>
  );
}
