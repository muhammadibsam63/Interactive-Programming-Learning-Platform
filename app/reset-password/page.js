'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import AuthShell, { PasswordField } from '@/components/AuthShell';
import { toast } from '@/lib/store';
export default function Reset() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem('cvx-reset') || 'null');
      if (saved) { setEmail(saved.email); setCode(saved.code); }
    } catch {}
  }, []);
  async function submit(e) {
    e.preventDefault();
    if (password.length < 6) { toast('Password must be at least 6 characters.', 'error'); return; }
    if (password !== confirm) { toast('Passwords do not match.', 'error'); return; }
    setBusy(true);
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset', email, code, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed.');
      sessionStorage.removeItem('cvx-reset');
      toast('Password updated. Sign in with your new password.');
      router.push('/login');
    } catch (err) { toast(err.message, 'error'); }
    setBusy(false);
  }
  return (
    <AuthShell title="Set a new password" sub="Enter the reset code and choose a new password.">
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="r-email">Email Address</label>
          <input id="r-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="r-code">Reset Code</label>
          <input id="r-code" className="input mono" style={{ letterSpacing: '.35em', textAlign: 'center', fontSize: 20 }}
            value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="000000" inputMode="numeric" />
        </div>
        <PasswordField label="New Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
        <PasswordField label="Confirm New Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        <button className="btn btn-primary" style={{ width: '100%', padding: 16 }} disabled={busy}>
          {busy ? <><span className="spin" /> Updating…</> : 'Reset Password'}
        </button>
      </form>
      <p className="muted mt-m center">No code yet? <Link href="/forgot-password" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Request one</Link></p>
    </AuthShell>
  );
}
