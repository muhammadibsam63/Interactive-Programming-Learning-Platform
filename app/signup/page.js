'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthShell, { PasswordField, strengthOf, STRENGTH_LABEL, STRENGTH_COLOR } from '@/components/AuthShell';
import { update, toast, hashPw } from '@/lib/store';

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const strength = strengthOf(form.password);

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email address.';
    if (form.username && !/^[a-z0-9_]{3,20}$/i.test(form.username)) er.username = '3–20 letters, numbers or underscores.';
    if (form.password.length < 6) er.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) er.confirm = 'Passwords do not match.';
    if (!form.terms) er.terms = 'Please accept the Terms to continue.';
    setErrors(er);
    if (Object.keys(er).length) { toast('Please fix the highlighted fields.', 'error'); return; }
    setBusy(true);
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'signup', name: form.name, email: form.email, username: form.username, password: form.password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed.');
      update((s) => {
        s.user = data.user;
        if (!s.users.some((u) => u.email === data.user.email)) {
          s.users.push({ ...data.user, pw: hashPw(form.password) });
        }
        s.notifications.unshift({ id: Date.now(), title: 'Welcome to CODEVERSE X', body: 'Pick your first world and earn your first XP.', read: false, at: new Date().toISOString() });
      });
      if (data.demoCode) sessionStorage.setItem('cvx-demo-code', data.demoCode);
      toast(data.note || 'Account created!');
      router.push('/verify-email');
    } catch (err) {
      toast(err.message, 'error');
      setErrors({ email: err.message });
    }
    setBusy(false);
  }

  return (
    <AuthShell title="Begin your journey" sub="Create your free account and enter the universe in under a minute.">
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="su-name">Full Name</label>
          <input id="su-name" className={`input ${errors.name ? 'err' : ''}`} value={form.name} onChange={set('name')}
            placeholder="Your full name" autoComplete="name" />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="grid g2" style={{ gap: 14 }}>
          <div className="field">
            <label htmlFor="su-email">Email Address</label>
            <input id="su-email" type="email" className={`input ${errors.email ? 'err' : ''}`} value={form.email} onChange={set('email')}
              placeholder="you@example.com" autoComplete="email" />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="su-user">Username <span className="muted">(optional)</span></label>
            <input id="su-user" className={`input ${errors.username ? 'err' : ''}`} value={form.username} onChange={set('username')}
              placeholder="explorer_01" autoComplete="username" />
            {errors.username && <p className="error">{errors.username}</p>}
          </div>
        </div>
        <PasswordField label="Password" value={form.password} onChange={set('password')} error={errors.password} autoComplete="new-password" />
        {form.password && (
          <div style={{ marginTop: -8, marginBottom: 16 }}>
            <div className="strength"><i style={{ width: `${(strength / 5) * 100}%`, background: STRENGTH_COLOR[strength] }} /></div>
            <p className="small" style={{ color: STRENGTH_COLOR[strength], marginTop: 6 }}>{STRENGTH_LABEL[strength]}</p>
          </div>
        )}
        <PasswordField label="Confirm Password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />
        <label className="check" style={{ marginBottom: 6 }}>
          <input type="checkbox" checked={form.terms} onChange={set('terms')} />
          <span>I agree to the Terms of Service and Privacy Policy of CODEVERSE X.</span>
        </label>
        {errors.terms && <p className="error" style={{ color: '#fda4af', fontSize: 12.5, marginBottom: 12 }}>{errors.terms}</p>}
        <button className="btn btn-primary" style={{ width: '100%', padding: 16, marginTop: 14 }} disabled={busy}>
          {busy ? <><span className="spin" /> Creating your universe…</> : 'Create Free Account →'}
        </button>
      </form>
      <p className="muted mt-m center">Already an explorer? <Link href="/login" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Sign in</Link></p>
    </AuthShell>
  );
}
