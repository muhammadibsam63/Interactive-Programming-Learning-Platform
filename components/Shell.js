'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useStore, update, toast, levelOf } from '@/lib/store';
import { Logo } from './Chrome';

export const STUDENT_NAV = [
  ['/dashboard', 'Overview', '⌂'], ['/dashboard/learning', 'My Learning', '▦'],
  ['/dashboard/progress', 'Progress', '↗'], ['/dashboard/achievements', 'Achievements', '★'],
  ['/dashboard/projects', 'Projects', '</>'], ['/dashboard/certificates', 'Certificates', '✦'],
  ['/dashboard/bookmarks', 'Bookmarks', '☆'], ['/dashboard/notifications', 'Notifications', '◉'],
  ['/dashboard/settings', 'Settings', '⚙'],
];
export const ADMIN_NAV = [
  ['/admin', 'Overview', '⌂'], ['/admin/users', 'Users', '◉'], ['/admin/courses', 'Courses', '▦'],
  ['/admin/worlds', 'Worlds', '◎'], ['/admin/lessons', 'Lessons', '≡'], ['/admin/questions', 'Questions', '?'],
  ['/admin/missions', 'Missions', '◎'], ['/admin/games', 'Games', 'VS'], ['/admin/achievements', 'Achievements', '★'],
  ['/admin/certificates', 'Certificates', '✦'], ['/admin/blog', 'Blog', '✎'], ['/admin/analytics', 'Analytics', '↗'],
  ['/admin/ai-settings', 'AI Settings', 'AI'], ['/admin/reports', 'Reports', '⚑'],
  ['/admin/activity-logs', 'Activity Logs', '☰'], ['/admin/settings', 'Settings', '⚙'],
];

export default function Shell({ kind, title, sub, children, action }) {
  const path = usePathname();
  const router = useRouter();
  const state = useStore();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { setOpen(false); }, [path]);

  const nav = kind === 'admin' ? ADMIN_NAV : STUDENT_NAV;
  const unread = state.notifications.filter((n) => !n.read).length;

  if (!ready) return <div className="wrap" style={{ paddingTop: 160 }}><div className="skeleton" style={{ height: 44, width: 320 }} /><div className="skeleton mt-m" style={{ height: 260 }} /></div>;
  if (!state.user) return (
    <div className="wrap section center" style={{ paddingTop: 200 }}>
      <p className="eyebrow" style={{ justifyContent: 'center' }}>Restricted Sector</p>
      <h1 className="h-lg mt-s">Sign in to enter.</h1>
      <p className="lead" style={{ margin: '16px auto 30px' }}>This area needs an account. Use a one-tap demo or create your free account.</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/login" className="btn btn-primary">Sign In / Demo Access</Link>
        <Link href="/signup" className="btn btn-ghost">Create Free Account</Link>
      </div>
    </div>
  );
  if (kind === 'admin' && state.user.role !== 'admin') return (
    <div className="wrap section center" style={{ paddingTop: 200 }}>
      <p className="eyebrow" style={{ justifyContent: 'center' }}>Admin Only</p>
      <h1 className="h-lg mt-s">This sector needs admin clearance.</h1>
      <p className="lead" style={{ margin: '16px auto 30px' }}>You are signed in as {state.user.email} ({state.user.role}). Use the Demo Admin account to explore the control center.</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/dashboard" className="btn btn-primary">My Dashboard</Link>
        <Link href="/login" className="btn btn-ghost">Switch Account</Link>
      </div>
    </div>
  );

  const logout = async () => {
    await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) }).catch(() => {});
    update((s) => { s.user = null; });
    toast('Logged out.');
    router.push('/');
  };
  const lv = levelOf(state.xp);

  return (
    <div className="shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Logo />
        <p className="side-label">{kind === 'admin' ? 'CONTROL CENTER' : 'DEVELOPER OS'}</p>
        {nav.map(([href, label, icon]) => (
          <Link key={href} href={href} className={`side-link ${path === href ? 'active' : ''}`}>
            <span className="side-ico">{icon}</span>{label}
            {href.endsWith('notifications') && unread > 0 && <span className="chip cyan" style={{ marginLeft: 'auto', padding: '1px 9px' }}>{unread}</span>}
          </Link>
        ))}
        <p className="side-label">UNIVERSE</p>
        {[['/courses', 'Courses', '▦'], ['/ai-mentor', 'AI Mentor', 'AI'], ['/code-lab', 'Code Lab', '</>'], ['/missions', 'Missions', '◎'], ['/arena', 'Arena', 'VS']].map(([href, label, icon]) => (
          <Link key={href} href={href} className="side-link"><span className="side-ico">{icon}</span>{label}</Link>
        ))}
        <div className="glass" style={{ padding: 16, borderRadius: 15, marginTop: 'auto' }}>
          <div style={{ display: 'flex', gap: 11, alignItems: 'center' }}>
            <span className="avatar">{state.user.name[0]}</span>
            <div style={{ minWidth: 0 }}>
              <b className="small" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{state.user.name}</b>
              <span className="small muted">{state.user.role} · Lv {lv.level}</span>
            </div>
          </div>
          <div className="progress" style={{ marginTop: 12 }}><i style={{ width: `${lv.pct}%` }} /></div>
          <p className="small muted" style={{ marginTop: 7 }}>{state.xp.toLocaleString()} XP · {lv.need - lv.into} to Level {lv.level + 1}</p>
          <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 13 }} onClick={logout}>Logout</button>
        </div>
      </aside>
      <div className="shell-main">
        <div className="topbar">
          <button className="burger" style={{ display: 'grid' }} aria-label="Open sidebar" onClick={() => setOpen(!open)}><i /><i /><i /></button>
          <div style={{ flex: 1, minWidth: 220 }}>
            <h1 style={{ fontSize: 'clamp(26px,3.4vw,38px)' }}>{title}</h1>
            {sub && <p className="muted small mt-s">{sub}</p>}
          </div>
          {action}
          <Link href="/dashboard/notifications" className="btn btn-ghost btn-sm" aria-label="Notifications">
            ◉{unread > 0 ? ` ${unread}` : ''}
          </Link>
          <span className="chip purple">◆ {state.xp.toLocaleString()} XP</span>
        </div>
        {children}
      </div>
    </div>
  );
}
