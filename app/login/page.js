'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthShell, { PasswordField } from '@/components/AuthShell';
import { update, toast, DEMO_STUDENT, DEMO_ADMIN, hashPw } from '@/lib/store';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const finish = (user) => {
    update((s) => {
      s.user = user;
      s.activity.unshift({ text: `Signed in as ${user.name}`, at: new Date().toISOString() });
    });
    toast(`Welcome back, ${user.name.split(' ')[0]}!`);
    router.push(user.role === 'admin' ? '/admin' : '/dashboard');
  };

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Enter a valid email address.';
    if (!password) er.password = 'Enter your password.';
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password }) });
      const data = await res.json();
      if (res.ok) { finish(data.user); return; }
      // Demo-layer fallback: accounts registered in this browser.
      let local = null;
      update((s) => { local = s.users.find((u) => u.email === email.trim().toLowerCase() && u.pw === hashPw(password)); });
      if (local) { finish({ id: local.id, name: local.name, email: local.email, username: local.username, role: local.role }); return; }
      throw new Error(data.error || 'Sign in failed.');
    } catch (err) {
      toast(err.message, 'error');
      setErrors({ password: err.message });
    }
    setBusy(false);
  }

  const demo = async (kind) => {
    setBusy(true);
    const creds = kind === 'admin'
      ? { email: 'admin@codeverse.demo', password: 'admin123' }
      : { email: 'student@codeverse.demo', password: 'student123' };
    try {
      const res = await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', ...creds }) });
      const data = await res.json();
      if (res.ok) { finish(data.user); return; }
      throw new Error(data.error || 'Demo login failed');
    } catch {
      finish(kind === 'admin' ? DEMO_ADMIN : DEMO_STUDENT);
    }
    setBusy(false);
  };

  return (
    <AuthShell title="Welcome back, Explorer" sub="Sign in to continue your journey through the universe.">
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="li-email">Email Address</label>
          <input id="li-email" type="email" className={`input ${errors.email ? 'err' : ''}`} value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <PasswordField label="Password" value={password} onChange={(e) => setPassword(e.target.value)}
          error={errors.password} autoComplete="current-password" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <label className="check" style={{ fontSize: 14 }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me
          </label>
          <Link href="/forgot-password" className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>Forgot password?</Link>
        </div>
        <button className="btn btn-primary" style={{ width: '100%', padding: 16 }} disabled={busy}>
          {busy ? <><span className="spin" /> Signing in…</> : 'Sign In →'}
        </button>
      </form>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '28px 0 4px' }}>
        <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        <span className="small muted">One-tap demo access</span>
        <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>
      <div className="demo-cards">
        <button className="demo-card" onClick={() => demo('student')} disabled={busy}>
          <b>Demo Student</b>
          <p className="small muted mt-s">Explore courses, missions, arena and your dashboard instantly.</p>
          <p className="mono small mt-s" style={{ color: 'var(--cyan)' }}>student@codeverse.demo</p>
        </button>
        <button className="demo-card" onClick={() => demo('admin')} disabled={busy}>
          <b>Demo Admin</b>
          <p className="small muted mt-s">Open the full Admin Control Center and manage content.</p>
          <p className="mono small mt-s" style={{ color: 'var(--cyan)' }}>admin@codeverse.demo</p>
        </button>
      </div>
      <p className="small muted mt-s">Demo accounts are public for testing — anyone can sign in with them. Create your own account for private progress.</p>
      <p className="muted mt-m center">New to CODEVERSE X? <Link href="/signup" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Create free account</Link></p>
    </AuthShell>
  );
}
