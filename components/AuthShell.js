'use client';
import { useState } from 'react';
import { Logo } from './Chrome';

export default function AuthShell({ title, sub, children }) {
  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <div className="auth-planet" aria-hidden="true"><i className="auth-ring r1" /><i className="auth-ring r2" /><i className="auth-moon m1" /><i className="auth-moon m2" /></div>
        <span className="auth-float-chip c1 mono">const future = await learn()</span>
        <span className="auth-float-chip c2 mono">&lt;Universe /&gt;</span>
        <span className="auth-float-chip c3 mono">+120 XP</span>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Logo />
          <h2 className="h-lg" style={{ marginTop: 26, maxWidth: 480 }}>
            Your universe of code <span className="grad-text">is waiting.</span>
          </h2>
          <p className="lead mt-s" style={{ maxWidth: 460 }}>
            Eight learning worlds, an AI mentor in your language, missions, games and a professional Code Lab — free to start.
          </p>
          <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginTop: 24 }}>
            {['3D Worlds', 'AI Mentor', 'Code Lab', 'Missions', 'Arena', 'Certificates'].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card fade-up">
          <h1 style={{ fontSize: 'clamp(30px,4vw,40px)' }}>{title}</h1>
          <p className="muted mt-s" style={{ marginBottom: 30 }}>{sub}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
export function PasswordField({ label, value, onChange, error, autoComplete, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label>{label}</label>
      <div className="pw-wrap">
        <input type={show ? 'text' : 'password'} className={`input ${error ? 'err' : ''}`} value={value}
          onChange={onChange} autoComplete={autoComplete} placeholder={placeholder || '••••••••'} />
        <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
export const strengthOf = (pw) => {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s; // 0..5
};
export const STRENGTH_LABEL = ['Too weak', 'Weak', 'Okay', 'Good', 'Strong', 'Excellent'];
export const STRENGTH_COLOR = ['#f43f5e', '#f43f5e', '#f59e0b', '#eab308', '#34d399', '#22d3ee'];
