'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';
import AuthShell from '@/components/AuthShell';
import { toast } from '@/lib/store';
export default function Forgot() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  async function submit(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Enter a valid email address.', 'error'); return; }
    setBusy(true);
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'forgot', email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed.');
      if (data.demoCode) sessionStorage.setItem('cvx-reset', JSON.stringify({ email, code: data.demoCode }));
      setResult(data);
      toast(data.note || 'Reset code issued.');
    } catch (err) { toast(err.message, 'error'); }
    setBusy(false);
  }
  return (
    <AuthShell title="Forgot your password?" sub="Enter your account email and we will issue a secure reset code.">
      {result ? (
        <div>
          <div className="glass" style={{ padding: 22, borderRadius: 16 }}>
            <p style={{ color: '#6ee7b7', fontWeight: 700 }}>✓ {result.note}</p>
            {result.demoCode && <>
              <p className="small muted mt-s">Demo mode: your reset code is</p>
              <p className="mono" style={{ fontSize: 30, letterSpacing: '.35em', marginTop: 8 }}>{result.demoCode}</p>
            </>}
          </div>
          <Link href="/reset-password" className="btn btn-primary mt-m" style={{ width: '100%', padding: 16 }}>Continue to Reset →</Link>
        </div>
      ) : (
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="f-email">Email Address</label>
            <input id="f-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" autoComplete="email" />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: 16 }} disabled={busy}>
            {busy ? <><span className="spin" /> Sending…</> : 'Send Reset Code'}
          </button>
        </form>
      )}
      <p className="muted mt-m center">Remembered it? <Link href="/login" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Sign in</Link></p>
    </AuthShell>
  );
}
