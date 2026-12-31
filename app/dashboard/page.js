'use client';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { useStore, update, toast, levelOf, titleOf, awardXP, fmtDate } from '@/lib/store';
import { courses, courseBySlug, lessonsOf, missions, achievements } from '@/lib/data';
import { courseProgress } from '@/components/Cards';

const DAILY = [
  'Complete one lesson in any world', 'Win a game in the Arena', 'Pass a mission test suite',
  'Ask the AI Mentor a question', 'Run a project in the Code Lab', 'Finish a simulation',
];

export default function Dashboard() {
  const state = useStore();
  const lv = levelOf(state.xp);
  const name = state.user?.name?.split(' ')[0] || 'Explorer';
  const enrolledCourses = state.enrolled.map(courseBySlug).filter(Boolean);
  const recommended = courses.filter((c) => !state.enrolled.includes(c.slug)).slice(0, 3);
  const todayKey = new Date().toISOString().slice(0, 10);
  const dailyIdx = [...todayKey].reduce((a, c) => a + c.charCodeAt(0), 0) % DAILY.length;
  const dailyDone = !!state.dailyClaimed[todayKey];
  const week = [...Array(7)].map((_, i) => {
    const d = new Date(Date.now() - (6 - i) * 864e5);
    const key = d.toISOString().slice(0, 10);
    const xp = state.xpLog.filter((x) => x.at.slice(0, 10) === key).reduce((n, x) => n + x.amount, 0);
    return { label: d.toLocaleDateString('en', { weekday: 'short' }), xp };
  });
  const maxWeek = Math.max(50, ...week.map((w) => w.xp));
  const ring = 2 * Math.PI * 52;

  const claimDaily = () => {
    let gained = false;
    update((s) => {
      if (!s.dailyClaimed[todayKey]) {
        s.dailyClaimed[todayKey] = true;
        gained = awardXP(s, 30, 'Daily challenge', `daily:${todayKey}`);
      }
    });
    toast(gained ? 'Daily challenge claimed. +30 XP' : 'Already claimed today. Come back tomorrow.', gained ? 'success' : 'error');
  };

  return (
    <Shell kind="student" title={`Welcome back, ${name}`} sub="Your developer operating system — progress, missions and momentum at a glance.">
      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 22 }}>
        <div className="glass card" style={{ padding: 32, display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap',
          background: 'radial-gradient(480px 260px at 8% 0%,rgba(139,92,246,.32),transparent 62%),linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.012))' }}>
          <div className="ring-wrap">
            <svg width="118" height="118">
              <circle cx="59" cy="59" r="52" fill="none" stroke="rgba(148,163,184,.18)" strokeWidth="9" />
              <circle cx="59" cy="59" r="52" fill="none" stroke="url(#lvg)" strokeWidth="9" strokeLinecap="round"
                strokeDasharray={ring} strokeDashoffset={ring - (ring * lv.pct) / 100} style={{ transition: 'stroke-dashoffset 1s' }} />
              <defs><linearGradient id="lvg"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
            </svg>
            <div className="ring-center"><div><p className="stat-num">{lv.level}</p><p className="small muted">Level</p></div></div>
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.2em' }}>{titleOf(state.xp).toUpperCase()}</p>
            <h2 style={{ fontSize: 27, marginTop: 6 }}>{state.xp.toLocaleString()} XP earned</h2>
            <p className="muted small mt-s">{lv.into} / {lv.need} XP toward Level {lv.level + 1} · {state.streak.count}-day streak</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <Link href="/courses" className="btn btn-primary btn-sm">Continue Learning</Link>
              <Link href="/missions" className="btn btn-ghost btn-sm">Today&apos;s Mission</Link>
            </div>
          </div>
        </div>
        <div className="glass card" style={{ padding: 28 }}>
          <p className="mono small" style={{ color: '#fcd34d', letterSpacing: '.2em' }}>DAILY CHALLENGE · +30 XP</p>
          <h3 style={{ fontSize: 21, marginTop: 10 }}>{DAILY[dailyIdx]}</h3>
          <p className="muted small mt-s">{dailyDone ? 'Claimed for today. A new challenge arrives tomorrow.' : 'Do it, then claim your reward. One claim per day.'}</p>
          <button className="btn btn-primary btn-sm mt-m" onClick={claimDaily} disabled={dailyDone}>
            {dailyDone ? '✓ Claimed Today' : 'Claim +30 XP'}
          </button>
        </div>
      </div>

      <div className="grid g4 mt-m" style={{ marginTop: 22 }}>
        {[
          [Object.keys(state.completed).length, 'Lessons completed'],
          [Object.keys(state.missionsDone).length + ' / ' + missions.length, 'Missions conquered'],
          [state.achievements.length + ' / ' + achievements.length, 'Achievements'],
          [state.streak.count + ' days', 'Learning streak'],
        ].map(([n, l]) => (
          <div key={l} className="glass card"><p className="stat-num">{n}</p><p className="muted small mt-s">{l}</p></div>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 22, marginTop: 22 }}>
        <div className="glass card" style={{ padding: 30 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 21 }}>Active courses</h3>
            <Link href="/dashboard/learning" className="small" style={{ color: 'var(--cyan)', fontWeight: 700 }}>View all →</Link>
          </div>
          {enrolledCourses.length === 0 ? (
            <div className="empty" style={{ padding: '36px 10px' }}>
              <div className="big">No expeditions yet</div>
              <p>Enroll in your first course and start earning XP.</p>
              <Link href="/courses" className="btn btn-primary btn-sm mt-m">Browse Courses</Link>
            </div>
          ) : enrolledCourses.slice(0, 4).map((c) => {
            const p = courseProgress(state, c);
            const next = lessonsOf(c).find((l) => !state.completed[`${c.slug}/${l.slug}`]);
            return (
              <div key={c.slug} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '18px 0', borderBottom: '1px solid rgba(148,163,184,.09)' }}>
                <span className="icon-tile" style={{ '--c1': c.color, '--c2': '#3b82f6' }}>{c.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <b>{c.title}</b>
                  <div className="progress" style={{ marginTop: 8 }}><i style={{ width: `${p.pct}%` }} /></div>
                  <p className="small muted" style={{ marginTop: 6 }}>{p.done}/{p.total} lessons · {p.pct}%</p>
                </div>
                {next
                  ? <Link href={`/learn/${c.slug}/${next.slug}`} className="btn btn-ghost btn-sm">Continue</Link>
                  : <span className="chip green">✓ Done</span>}
              </div>
            );
          })}
          <h3 style={{ fontSize: 19, marginTop: 28, marginBottom: 14 }}>Recommended next</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {recommended.map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="chip" style={{ padding: '10px 16px', fontSize: 13.5, color: c.color, borderColor: c.color + '66' }}>
                {c.icon} · {c.title}
              </Link>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="glass card" style={{ padding: 28 }}>
            <h3 style={{ fontSize: 19 }}>XP this week</h3>
            <div className="chart-bars">
              {week.map((w) => (
                <div key={w.label} className="col">
                  <span className="small muted">{w.xp || ''}</span>
                  <div className="bar" style={{ height: `${Math.max(4, (w.xp / maxWeek) * 78)}%` }} />
                  <span className="small muted">{w.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass card" style={{ padding: 28 }}>
            <h3 style={{ fontSize: 19, marginBottom: 14 }}>Recent activity</h3>
            {state.activity.length === 0
              ? <p className="muted small">Your wins will appear here — complete a lesson to start the log.</p>
              : state.activity.slice(0, 6).map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 11, padding: '9px 0', borderBottom: '1px solid rgba(148,163,184,.08)' }}>
                  <span className="notif-dot" />
                  <div><p className="small">{a.text}</p><p className="small" style={{ color: 'var(--dim)' }}>{fmtDate(a.at)}</p></div>
                </div>
              ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:980px){.shell-main .grid{grid-template-columns:1fr!important}}`}</style>
    </Shell>
  );
}
