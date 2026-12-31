'use client';
import Link from 'next/link';
import { useState } from 'react';
import { courses, worlds, missions, games, blogPosts } from '@/lib/data';
import { PageHead, CourseCard } from '@/components/Cards';
export default function Explore() {
  const [q, setQ] = useState('');
  const t = q.trim().toLowerCase();
  const fc = courses.filter((c) => !t || (c.title + c.tagline + c.world + c.category).toLowerCase().includes(t));
  const fw = worlds.filter((w) => !t || (w.name + w.skills.join(' ')).toLowerCase().includes(t));
  const fm = missions.filter((m) => !t || (m.title + m.category).toLowerCase().includes(t));
  const fg = games.filter((g) => !t || (g.name + g.skill).toLowerCase().includes(t));
  const fb = blogPosts.filter((p) => !t || (p.title + p.category).toLowerCase().includes(t));
  const none = !fc.length && !fw.length && !fm.length && !fg.length && !fb.length;
  return (<>
    <PageHead eyebrow="Explore" title={<>Search the <span className="grad-text">whole universe</span></>}
      lead="Courses, worlds, missions, games and articles — one search across everything.">
      <input className="input mt-m" style={{ maxWidth: 560, padding: '16px 20px', borderRadius: 999 }} placeholder="Try: react, python, flexbox, debugging…"
        value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search CODEVERSE X" />
    </PageHead>
    <section className="wrap" style={{ paddingBottom: 100 }}>
      {none && <div className="glass empty"><div className="big">No signals found</div><p>Nothing matches “{q}”. Try a technology name like JavaScript or CSS.</p></div>}
      {fw.length > 0 && <><h2 className="h-md" style={{ margin: '10px 0 20px' }}>Worlds</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 44 }}>
          {fw.map((w) => <Link key={w.slug} href={`/universe#${w.slug}`} className="chip" style={{ padding: '10px 18px', fontSize: 14, color: w.color, borderColor: w.color + '66' }}>{w.name}</Link>)}
        </div></>}
      {fc.length > 0 && <><h2 className="h-md" style={{ marginBottom: 20 }}>Courses</h2>
        <div className="grid g3" style={{ marginBottom: 48 }}>{fc.map((c) => <CourseCard key={c.slug} course={c} />)}</div></>}
      {fm.length > 0 && <><h2 className="h-md" style={{ marginBottom: 20 }}>Missions</h2>
        <div className="grid g3" style={{ marginBottom: 48 }}>{fm.map((m) => (
          <Link key={m.slug} href={`/missions/${m.slug}`} className="glass card"><span className="chip purple">{m.category}</span>
            <h3 style={{ fontSize: 20, marginTop: 14 }}>{m.title}</h3><p className="muted small mt-s">{m.brief}</p>
            <p className="small mt-s" style={{ color: 'var(--cyan)', fontWeight: 700 }}>{m.difficulty} · {m.xp} XP</p></Link>))}</div></>}
      {fg.length > 0 && <><h2 className="h-md" style={{ marginBottom: 20 }}>Arena Games</h2>
        <div className="grid g4" style={{ marginBottom: 48 }}>{fg.map((g) => (
          <Link key={g.slug} href={`/arena/${g.slug}`} className="glass card"><span className="icon-tile" style={{ '--c1': g.color, '--c2': '#3b82f6' }}>{g.icon}</span>
            <h3 style={{ fontSize: 18, marginTop: 14 }}>{g.name}</h3><p className="muted small mt-s">{g.desc}</p></Link>))}</div></>}
      {fb.length > 0 && <><h2 className="h-md" style={{ marginBottom: 20 }}>Articles</h2>
        <div className="grid g3">{fb.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="glass card"><span className="chip cyan">{p.category}</span>
            <h3 style={{ fontSize: 19, marginTop: 14 }}>{p.title}</h3><p className="muted small mt-s">{p.excerpt}</p></Link>))}</div></>}
    </section>
  </>);
}
