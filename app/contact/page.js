'use client';
import { apiFetch } from '@/lib/api';
import { useState } from 'react';
import { PageHead } from '@/components/Cards';
import { update, toast } from '@/lib/store';
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General', message: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) er.message = 'Message must be at least 10 characters.';
    setErrors(er);
    if (Object.keys(er).length) { toast('Please fix the highlighted fields.', 'error'); return; }
    setBusy(true);
    try {
      const res = await apiFetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send.');
      update((s) => { s.contact.unshift({ ...form, at: new Date().toISOString(), status: 'open' }); });
      setSent(true);
      toast('Message sent. We will reply to your email.');
    } catch (err) { toast(err.message, 'error'); }
    setBusy(false);
  }
  return (<>
    <PageHead eyebrow="Contact" title={<>Transmit a <span className="grad-text">signal</span></>}
      lead="Feedback, partnerships, academy plans or a bug report — every message is read." />
    <section className="wrap grid g2" style={{ paddingBottom: 100, gap: 40, alignItems: 'start' }}>
      <div className="glass card" style={{ padding: 36 }}>
        {sent ? (
          <div className="center" style={{ padding: '40px 0' }}>
            <p style={{ fontSize: 46, color: '#34d399' }}>✓</p>
            <h3 className="h-md mt-s">Signal received</h3>
            <p className="muted mt-s">Thanks {form.name.split(' ')[0]} — we will reply to {form.email}.</p>
            <button className="btn btn-ghost mt-m" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: 'General', message: '' }); }}>Send Another</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="field"><label htmlFor="c-name">Your Name</label>
              <input id="c-name" className={`input ${errors.name ? 'err' : ''}`} value={form.name} onChange={set('name')} placeholder="Full name" />
              {errors.name && <p className="error">{errors.name}</p>}</div>
            <div className="field"><label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" className={`input ${errors.email ? 'err' : ''}`} value={form.email} onChange={set('email')} placeholder="you@example.com" />
              {errors.email && <p className="error">{errors.email}</p>}</div>
            <div className="field"><label htmlFor="c-subject">Subject</label>
              <select id="c-subject" className="input" value={form.subject} onChange={set('subject')}>
                {['General', 'Feedback', 'Bug Report', 'Academy / Institute', 'Partnership', 'Account Help'].map((s) => <option key={s}>{s}</option>)}
              </select></div>
            <div className="field"><label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows={6} className={`input ${errors.message ? 'err' : ''}`} value={form.message} onChange={set('message')} placeholder="How can we help?" />
              {errors.message && <p className="error">{errors.message}</p>}</div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={busy}>
              {busy ? <><span className="spin" /> Sending…</> : 'Send Message →'}
            </button>
          </form>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {[['Email', 'muhammadibsam63@gmail.com', 'mailto:muhammadibsam63@gmail.com'],
          ['WhatsApp', '+92 322 8742404', 'https://wa.me/923228742404'],
          ['Instagram', '@muhammad_ibsam_09', 'https://instagram.com/muhammad_ibsam_09']].map(([t, v, href]) => (
          <a key={t} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass card" style={{ display: 'block' }}>
            <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.2em' }}>{t.toUpperCase()}</p>
            <p style={{ fontSize: 19, fontWeight: 700, marginTop: 6 }}>{v}</p>
          </a>
        ))}
        <div className="glass card">
          <h3 style={{ fontSize: 19 }}>Designed &amp; Engineered by Md. Ibsam</h3>
          <p className="muted small mt-s">CODEVERSE X is built and maintained by Md. Ibsam. For institute deployments or custom learning platforms, reach out on any channel above.</p>
        </div>
      </div>
    </section>
  </>);
}
