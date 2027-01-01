'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Shell from '@/components/Shell';
import { useStore, update, fmtDate } from '@/lib/store';
import { ensureAdmin } from '@/lib/adminData';
import { courses, totalLessons } from '@/lib/data';

export default function AdminHome() {
  const state = useStore();
  const [health, setHealth] = useState(null);
  useEffect(() => {
    update((s) => ensureAdmin(s));
    apiFetch('/api/health').then((r) => r.json()).then(setHealth).catch(() => {});
  }, []);
  const a = state.adminData;
  const stats = a ? [
    [a.users.length, 'Registered users', '/admin/users'],
    [a.courses.length, 'Courses', '/admin/courses'],
    [totalLessons, 'Lessons', '/admin/lessons'],
    [a.missions.length, 'Missions', '/admin/missions'],
    [a.games.length, 'Arena games', '/admin/games'],
    [a.blog.length, 'Blog posts', '/admin/blog'],
    [Object.keys(state.missionsDone).length, 'Mission completions (this browser)', '/admin/analytics'],
    [state.xp.toLocaleString(), 'XP issued (this browser)', '/admin/analytics'],
  ] : [];
  return (
    <Shell kind="admin" title="Admin Control Center" sub="Platform overview — content, users and system status.">
      {health && (
        <div className="glass" style={{ padding: '16px 22px', borderRadius: 16, marginBottom: 22, display: 'flex', gap: 22, flexWrap: 'wrap' }}>
          <span className="small"><b>Database:</b> <span className={health.database === 'mongodb' ? 'chip green' : 'chip amber'}>{health.database === 'mongodb' ? 'MongoDB connected' : 'Demo data layer (set MONGODB_URI)'}</span></span>
          <span className="small"><b>AI Mentor:</b> <span className={health.ai === 'openrouter' ? 'chip green' : 'chip amber'}>{health.ai === 'openrouter' ? 'OpenRouter connected' : 'Basic mode (set OPENROUTER_API_KEY)'}</span></span>
          <span className="small"><b>Email:</b> <span className={health.email === 'brevo' ? 'chip green' : 'chip amber'}>{health.email === 'brevo' ? 'Brevo connected' : 'Demo codes (set BREVO_*)'}</span></span>
        </div>
      )}
      <div className="grid g4">
        {stats.map(([n, l, href]) => (
          <Link key={l} href={href} className="glass card">
            <p className="stat-num">{n}</p><p className="muted small mt-s">{l}</p>
            <span className="small" style={{ color: 'var(--cyan)', fontWeight: 700, display: 'block', marginTop: 12 }}>Manage →</span>
          </Link>
        ))}
      </div>
      <div className="grid g2" style={{ gap: 22, marginTop: 22, alignItems: 'start' }}>
        <div className="glass card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 20, marginBottom: 16 }}>Quick actions</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[['/admin/courses', '+ Course'], ['/admin/lessons', '+ Lesson'], ['/admin/missions', '+ Mission'],
              ['/admin/blog', '+ Blog Post'], ['/admin/users', 'Manage Users'], ['/admin/analytics', 'Analytics'],
              ['/admin/ai-settings', 'AI Settings'], ['/admin/settings', 'Platform Settings']].map(([href, label]) => (
              <Link key={href} href={href} className="btn btn-ghost btn-sm">{label}</Link>
            ))}
          </div>
          <h3 style={{ fontSize: 20, margin: '28px 0 14px' }}>Courses by world</h3>
          {[...new Set(courses.map((c) => c.world))].map((w) => {
            const n = courses.filter((c) => c.world === w).length;
            return (
              <div key={w} style={{ marginBottom: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="small">{w}</span><span className="small muted">{n} course{n > 1 ? 's' : ''}</span>
                </div>
                <div className="progress"><i style={{ width: `${(n / courses.length) * 100 * 2.4}%` }} /></div>
              </div>
            );
          })}
        </div>
        <div className="glass card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: 20 }}>Recent admin activity</h3>
            <Link href="/admin/activity-logs" className="small" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Full log →</Link>
          </div>
          {state.audit.length === 0
            ? <p className="muted small">No admin actions yet. Create, edit or delete content and it will be audited here.</p>
            : state.audit.slice(0, 8).map((x) => (
              <div key={x.id} style={{ display: 'flex', gap: 11, padding: '10px 0', borderBottom: '1px solid rgba(148,163,184,.08)' }}>
                <span className="notif-dot" />
                <div><p className="small"><b>{x.action}</b> — {x.detail}</p>
                  <p className="small" style={{ color: 'var(--dim)' }}>{x.by} · {fmtDate(x.at)}</p></div>
              </div>
            ))}
        </div>
      </div>
    </Shell>
  );
}
