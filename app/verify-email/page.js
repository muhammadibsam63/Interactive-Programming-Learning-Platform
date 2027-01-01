'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import AuthShell from '@/components/AuthShell';
import { useStore, update, toast } from '@/lib/store';
export default function VerifyEmail() {
  const router = useRouter();
  const state = useStore();
  const [code, setCode] = useState('');
  const [demoCode, setDemoCode] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { setDemoCode(sessionStorage.getItem('cvx-demo-code')); }, []);
  const email = state.user?.email;
  async function submit(e) {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) { toast('Enter the 6-digit code.', 'error'); return; }
    setBusy(true);
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', email, code }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Verification failed.');
      update((s) => { if (s.user) s.verified[s.user.email] = true; });
      sessionStorage.removeItem('cvx-demo-code');
      toast('Email verified. Welcome to the universe!');
      router.push('/onboarding');
    } catch (err) { toast(err.message, 'error'); }
    setBusy(false);
  }
  async function resend() {
    const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'resend', email }) });
    const data = await res.json();
    if (res.ok) {
      if (data.demoCode) { setDemoCode(data.demoCode); sessionStorage.setItem('cvx-demo-code', data.demoCode); }
      toast(data.emailSent ? 'New code sent to your email.' : 'New demo code generated below.');
    } else toast(data.error || 'Could not resend.', 'error');
  }
  return (
    <AuthShell title="Verify your email" sub={email ? `We issued a 6-digit code for ${email}.` : 'Sign in first, then verify your email.'}>
      {demoCode && (
        <div className="glass" style={{ padding: 18, borderRadius: 14, marginBottom: 22, borderColor: 'rgba(251,191,36,.4)' }}>
          <p className="small" style={{ color: '#fcd34d', fontWeight: 700 }}>Demo mode — email service not configured yet</p>
          <p className="small muted mt-s">Your verification code is shown here instead of being emailed:</p>
          <p className="mono" style={{ fontSize: 30, letterSpacing: '.35em', marginTop: 8 }}>{demoCode}</p>
        </div>
      )}
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="v-code">Verification Code</label>
          <input id="v-code" className="input mono" style={{ fontSize: 22, letterSpacing: '.4em', textAlign: 'center' }}
            value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000" inputMode="numeric" autoComplete="one-time-code" />
        </div>
        <button className="btn btn-primary" style={{ width: '100%', padding: 16 }} disabled={busy}>
          {busy ? <><span className="spin" /> Verifying…</> : 'Verify & Continue →'}
        </button>
      </form>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22 }}>
        <button className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }} onClick={resend}>Resend code</button>
        <Link href="/onboarding" className="small muted">Skip for now →</Link>
      </div>
    </AuthShell>
  );
}
