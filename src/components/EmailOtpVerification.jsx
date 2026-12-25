'use client';

import React, { useEffect, useRef, useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The parent compares the verified email with the current value before submission.
export default function EmailOtpVerification({ email, apiBase, verifiedEmail, onVerified, bi, isHi }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const currentEmail = useRef(normalizedEmail);
  currentEmail.current = normalizedEmail;
  const requestVersion = useRef(0);
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [pending, setPending] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const verified = Boolean(normalizedEmail && verifiedEmail === normalizedEmail);

  useEffect(() => {
    requestVersion.current += 1;
    setCode('');
    setCodeSent(false);
    setPending('');
    setMessage('');
    setError('');
    return () => { requestVersion.current += 1; };
  }, [normalizedEmail]);

  useEffect(() => {
    if (!verified) setMessage('');
  }, [verified]);

  const verificationError = (code) => {
    if (code === 'INVALID_CODE') return bi('The code is invalid or expired. Request a new code.', 'कोड गलत है या उसकी समय सीमा समाप्त हो गई है। नया कोड मंगाएं।');
    if (code === 'RESEND_TOO_SOON' || code === 'RATE_LIMITED') return bi('Please wait before requesting another code.', 'कृपया दूसरा कोड मंगाने से पहले थोड़ा इंतजार करें।');
    return bi('Email verification is unavailable. Please try again later.', 'ईमेल सत्यापन अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें।');
  };

  const sendCode = async () => {
    if (!EMAIL_RE.test(normalizedEmail) || normalizedEmail.length > 254) {
      setError(bi('Please enter a valid email address first.', 'कृपया पहले मान्य ईमेल पता दर्ज करें।'));
      return;
    }
    const requestedEmail = normalizedEmail;
    const version = ++requestVersion.current;
    setPending('send');
    setError('');
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/email-verification/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: requestedEmail }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(verificationError(data.code));
      if (version !== requestVersion.current || currentEmail.current !== requestedEmail) return;
      setCode('');
      setCodeSent(true);
      setMessage(bi('A verification code has been sent to your email.', 'आपके ईमेल पर सत्यापन कोड भेजा गया है।'));
    } catch (err) {
      if (version === requestVersion.current && currentEmail.current === requestedEmail) {
        setError(err instanceof TypeError ? verificationError('NETWORK') : err.message);
      }
    } finally {
      if (version === requestVersion.current) setPending('');
    }
  };

  const verifyCode = async () => {
    if (!/^\d{6}$/.test(code)) {
      setError(bi('Enter the 6-digit code.', '6 अंकों का कोड दर्ज करें।'));
      return;
    }
    const requestedEmail = normalizedEmail;
    const version = ++requestVersion.current;
    setPending('verify');
    setError('');
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/email-verification/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: requestedEmail, code }),
      });
      const data = await response.json();
      if (!response.ok || !data.verificationToken) throw new Error(verificationError(data.code));
      if (version !== requestVersion.current || currentEmail.current !== requestedEmail) return;
      setCode('');
      onVerified({ email: requestedEmail, token: data.verificationToken });
      setMessage(bi('Email verified successfully.', 'ईमेल सफलतापूर्वक सत्यापित हो गया।'));
    } catch (err) {
      if (version === requestVersion.current && currentEmail.current === requestedEmail) {
        setError(err instanceof TypeError ? verificationError('NETWORK') : err.message);
      }
    } finally {
      if (version === requestVersion.current) setPending('');
    }
  };

  return (
    <div className={'mt-2 space-y-2 ' + (isHi ? 'font-devanagari' : '')}>
      {!verified && (
        <button type="button" onClick={sendCode} disabled={Boolean(pending)} className="rounded-md bg-[#0F3D6E] px-3 py-2 text-xs font-bold text-white disabled:opacity-50">
          {pending === 'send' ? bi('Sending...', 'भेज रहे हैं...') : codeSent ? bi('Resend code', 'कोड फिर भेजें') : bi('Send verification code', 'सत्यापन कोड भेजें')}
        </button>
      )}
      {codeSent && !verified && (
        <div className="flex flex-wrap items-end gap-2">
          <label className="block flex-1 text-xs font-bold text-[#0B2C52]">
            {bi('Email verification code', 'ईमेल सत्यापन कोड')}
            <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0B2C52] focus:outline-none focus:ring-2 focus:ring-[#0B2C52]/15" />
          </label>
          <button type="button" onClick={verifyCode} disabled={Boolean(pending)} className="rounded-md bg-[#F26522] px-3 py-2 text-xs font-bold text-white disabled:opacity-50">
            {pending === 'verify' ? bi('Verifying...', 'सत्यापन हो रहा है...') : bi('Verify email', 'ईमेल सत्यापित करें')}
          </button>
        </div>
      )}
      {message && <p role="status" className="text-xs font-semibold text-emerald-700">{message}</p>}
      {error && <p role="alert" className="text-xs font-semibold text-rose-700">{error}</p>}
    </div>
  );
}