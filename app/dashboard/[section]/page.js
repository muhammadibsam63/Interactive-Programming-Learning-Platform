'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Shell from '@/components/Shell';
import { useStore, update, toast, levelOf, titleOf, fmtDate, notify } from '@/lib/store';
import { courses, courseBySlug, lessonsOf, achievements, missions, games } from '@/lib/data';
import { CourseCard, courseProgress } from '@/components/Cards';
import { Empty } from '@/components/Chrome';

const TITLES = {
  learning: ['My Learning', 'Your enrolled expeditions and where you left off.'],
  progress: ['Progress & Analytics', 'XP history, streaks and completion across the universe.'],
  achievements: ['Achievements', 'Badges earned through real work.'],
  projects: ['My Projects', 'Projects saved from the Code Lab.'],
  certificates: ['Certificates', 'Proof of every course you conquered.'],
  bookmarks: ['Bookmarks', 'Courses you saved for later.'],
  notifications: ['Notifications', 'Signals from across the universe.'],
  settings: ['Settings', 'Profile, preferences and account.'],
};

export default function DashboardSection() {
  const { section } = useParams();
  const router = useRouter();
  const state = useStore();
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [lang, setLang] = useState('');
  const meta = TITLES[section];
  if (!meta) return (
    <Shell kind="student" title="Unknown sector">
      <Empty title="This dashboard page does not exist" body="Head back to your overview."
        action={<Link href="/dashboard" className="btn btn-primary">Overview</Link>} />
    </Shell>
  );

  let body = null;
  if (section === 'learning') {
    const enrolled = state.enrolled.map(courseBySlug).filter(Boolean);
    body = enrolled.length === 0
      ? <Empty title="No courses yet" body="Enroll in a course to begin your expedition."
          action={<Link href="/courses" className="btn btn-primary">Browse Courses</Link>} />
      : <div className="grid g3">{enrolled.map((c) => <CourseCard key={c.slug} course={c} />)}</div>;
  }

  if (section === 'progress') {
    const lv = levelOf(state.xp);
    const totalDone = Object.keys(state.completed).length;
    const totalLessons = courses.reduce((n, c) => n + lessonsOf(c).length, 0);
    body = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div className="grid g4">
          {[[state.xp.toLocaleString(), 'Total XP'], [`Level ${lv.level}`, titleOf(state.xp)],
            [`${totalDone}/${totalLessons}`, 'Lessons done'], [`${state.streak.count} days`, 'Current streak']].map(([n, l]) => (
            <div key={l} className="glass card"><p className="stat-num" style={{ fontSize: 28 }}>{n}</p><p className="muted small mt-s">{l}</p></div>
          ))}
        </div>
        <div className="glass card" style={{ padding: 30 }}>
          <h3 style={{ fontSize: 20, marginBottom: 18 }}>Course completion</h3>
          {courses.map((c) => {
            const p = courseProgress(state, c);
            if (!state.enrolled.includes(c.slug) && p.done === 0) return null;
            return (
              <div key={c.slug} style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                  <Link href={`/courses/${c.slug}`} style={{ fontWeight: 600 }}>{c.title}</Link>
                  <span className="small muted">{p.done}/{p.total} · {p.pct}%</span>
                </div>
                <div className="progress"><i style={{ width: `${p.pct}%` }} /></div>
              </div>
            );
          })}
          {state.enrolled.length === 0 && <p className="muted">Enroll in a course and your completion chart will light up here.</p>}
        </div>
        <div className="glass card" style={{ padding: 30 }}>
          <h3 style={{ fontSize: 20, marginBottom: 14 }}>XP ledger</h3>
          {state.xpLog.length === 0 ? <p className="muted">No XP earned yet — your first lesson is waiting.</p> : (
            <div className="table-wrap" style={{ border: 'none' }}><table>
              <thead><tr><th>Reward</th><th>Date</th><th style={{ textAlign: 'right' }}>XP</th></tr></thead>
              <tbody>{state.xpLog.slice(0, 20).map((x, i) => (
                <tr key={i}><td>{x.reason}</td><td className="muted">{fmtDate(x.at)}</td>
                  <td style={{ textAlign: 'right', color: '#6ee7b7', fontWeight: 700 }}>+{x.amount}</td></tr>
              ))}</tbody>
            </table></div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'achievements') {
    body = (
      <div className="badge-grid">
        {achievements.map((a) => {
          const got = state.achievements.includes(a.id);
          return (
            <div key={a.id} className={`glass card center ${got ? '' : 'locked'}`} style={{ padding: 28 }}>
              <span className="icon-tile" style={{ '--c1': got ? '#f59e0b' : '#475569', '--c2': got ? '#f43f5e' : '#334155', marginInline: 'auto', width: 58, height: 58 }}>{a.icon}</span>
              <h3 style={{ fontSize: 17, marginTop: 16 }}>{a.name}</h3>
              <p className="muted small mt-s">{a.desc}</p>
              <span className={`chip ${got ? 'green' : ''}`} style={{ marginTop: 14 }}>{got ? '✓ Unlocked' : 'Locked'}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (section === 'projects') {
    body = state.projects.length === 0
      ? <Empty title="No saved projects" body="Build something in the Code Lab and press Save Project."
          action={<Link href="/code-lab" className="btn btn-primary">Open Code Lab</Link>} />
      : <div className="grid g3">{state.projects.map((p) => (
          <div key={p.id} className="glass card">
            <span className="icon-tile">{'</>'}</span>
            <h3 style={{ fontSize: 19, marginTop: 16 }}>{p.name}</h3>
            <p className="muted small mt-s">{Object.keys(p.files).length} files · updated {fmtDate(p.updatedAt)}</p>
            <div style={{ display: 'flex', gap: 9, marginTop: 18 }}>
              <Link href="/code-lab" className="btn btn-ghost btn-sm">Open in Lab</Link>
              <button className="btn btn-danger btn-sm" onClick={() => {
                if (confirm(`Delete project "${p.name}"?`)) {
                  update((s) => { s.projects = s.projects.filter((x) => x.id !== p.id); });
                  toast('Project deleted.');
                }
              }}>Delete</button>
            </div>
          </div>
        ))}</div>;
  }

  if (section === 'certificates') {
    body = state.certs.length === 0
      ? <Empty title="No certificates yet" body="Complete every lesson in a course to earn its certificate."
          action={<Link href="/courses" className="btn btn-primary">Start a Course</Link>} />
      : <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {state.certs.map((c) => (
            <div key={c.code} className="cert">
              <p className="mono small" style={{ color: '#fcd34d', letterSpacing: '.34em' }}>CODEVERSE X · CERTIFICATE OF COMPLETION</p>
              <h3 className="h-md" style={{ marginTop: 20 }}>{state.user?.name}</h3>
              <p className="muted mt-s">has successfully completed</p>
              <h4 style={{ fontSize: 26, marginTop: 8 }} className="grad-text">{c.title}</h4>
              <p className="small muted mt-m">Issued {fmtDate(c.at)} · Verification code <span className="mono" style={{ color: '#fff' }}>{c.code}</span></p>
              <button className="btn btn-ghost btn-sm mt-m" onClick={() => window.print()}>Print / Save PDF</button>
            </div>
          ))}
        </div>;
  }

  if (section === 'bookmarks') {
    const saved = state.bookmarks.map(courseBySlug).filter(Boolean);
    body = saved.length === 0
      ? <Empty title="Nothing bookmarked" body="Tap Bookmark on any course page to save it here."
          action={<Link href="/courses" className="btn btn-primary">Browse Courses</Link>} />
      : <div className="grid g3">{saved.map((c) => <CourseCard key={c.slug} course={c} />)}</div>;
  }

  if (section === 'notifications') {
    body = (
      <div className="glass card" style={{ padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 12px' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => {
            update((s) => s.notifications.forEach((n) => { n.read = true; }));
            toast('All notifications marked as read.');
          }}>Mark all read</button>
        </div>
        {state.notifications.length === 0
          ? <p className="muted center" style={{ padding: 34 }}>All quiet in this sector. Achievements and course updates will land here.</p>
          : state.notifications.map((n) => (
            <div key={n.id} style={{ display: 'flex', gap: 14, padding: '16px 14px', borderTop: '1px solid rgba(148,163,184,.09)', opacity: n.read ? 0.62 : 1 }}>
              {!n.read && <span className="notif-dot" />}
              <div style={{ flex: 1 }}>
                <b>{n.title}</b>
                <p className="muted small mt-s">{n.body}</p>
                <p className="small" style={{ color: 'var(--dim)' }}>{fmtDate(n.at)}</p>
              </div>
              <button className="small" style={{ color: 'var(--dim)' }} aria-label="Delete notification" onClick={() => {
                update((s) => { s.notifications = s.notifications.filter((x) => x.id !== n.id); });
                toast('Notification removed.');
              }}>✕</button>
            </div>
          ))}
      </div>
    );
  }

  if (section === 'settings') {
    const u = state.user;
    body = (
      <div className="grid g2" style={{ gap: 22, alignItems: 'start' }}>
        <div className="glass card" style={{ padding: 30 }}>
          <h3 style={{ fontSize: 20, marginBottom: 20 }}>Profile</h3>
          <div style={{ display: 'flex', gap: 15, alignItems: 'center', marginBottom: 22 }}>
            <span className="avatar" style={{ width: 58, height: 58, fontSize: 22 }}>{u?.name?.[0]}</span>
            <div><b style={{ fontSize: 18 }}>{u?.name}</b><p className="muted small">{u?.email} · {u?.role}{u?.demo ? ' · demo account' : ''}</p></div>
          </div>
          <div className="field"><label>Display Name</label>
            <input className="input" value={name} placeholder={u?.name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="field"><label>Learning Goal</label>
            <select className="input" value={goal || state.prefs.goal} onChange={(e) => setGoal(e.target.value)}>
              <option value="">Select a goal…</option>
              {['Get a Job', 'Freelancing', 'Build My Product', 'University / School', 'Just for Fun'].map((g) => <option key={g}>{g}</option>)}
            </select></div>
          <div className="field"><label>Preferred Lesson Language</label>
            <select className="input" value={lang || state.prefs.lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">English</option><option value="ur">Roman Urdu summaries</option>
            </select></div>
          <button className="btn btn-primary" onClick={() => {
            update((s) => {
              if (name.trim() && s.user) s.user = { ...s.user, name: name.trim() };
              if (goal) s.prefs.goal = goal;
              if (lang) s.prefs.lang = lang;
              notify(s, 'Settings saved', 'Your preferences were updated.');
            });
            toast('Settings saved.');
          }}>Save Changes</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="glass card" style={{ padding: 30 }}>
            <h3 style={{ fontSize: 20, marginBottom: 12 }}>Data &amp; storage</h3>
            <p className="muted small">Your progress currently lives in this browser&apos;s demo data layer. When the production database (MongoDB Atlas) is connected, progress syncs to your account across devices.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => {
                const blob = new Blob([JSON.stringify({ xp: state.xp, completed: state.completed, enrolled: state.enrolled, missions: state.missionsDone }, null, 2)], { type: 'application/json' });
                const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'codeverse-progress.json'; a.click();
                toast('Progress exported.');
              }}>Export My Progress</button>
              <Link href="/onboarding" className="btn btn-ghost btn-sm">Redo Onboarding</Link>
            </div>
          </div>
          <div className="glass card" style={{ padding: 30, borderColor: 'rgba(244,63,94,.35)' }}>
            <h3 style={{ fontSize: 20, marginBottom: 12 }}>Danger zone</h3>
            <p className="muted small">Reset all local progress, XP and projects in this browser. This cannot be undone.</p>
            <button className="btn btn-danger btn-sm mt-m" onClick={() => {
              if (confirm('Reset ALL local progress? This cannot be undone.')) {
                localStorage.removeItem('codeverse-x-v1');
                toast('Progress reset. Fresh universe loaded.');
                setTimeout(() => location.href = '/', 600);
              }
            }}>Reset Local Progress</button>
          </div>
        </div>
      </div>
    );
  }

  return <Shell kind="student" title={meta[0]} sub={meta[1]}>{body}</Shell>;
}
