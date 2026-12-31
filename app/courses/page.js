'use client';
import { useMemo, useState } from 'react';
import { courses, categories } from '@/lib/data';
import { PageHead, CourseCard } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export default function Courses() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('All'); const [level, setLevel] = useState('All');
  const list = useMemo(() => courses.filter((c) =>
    (cat === 'All' || c.category === cat) && (level === 'All' || c.level === level) &&
    (!q || (c.title + c.tagline + c.world).toLowerCase().includes(q.toLowerCase()))), [q, cat, level]);
  return (<>
    <PageHead eyebrow="Course Catalog" title={<>Expeditions across <span className="grad-text">every world</span></>}
      lead="Real curricula with explanations, code, exercises and quizzes — in English with Roman Urdu summaries. Enroll free and start earning XP." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="toolbar">
        <input className="input" placeholder="Search courses…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search courses" />
        <select className="input" style={{ flex: 'none', width: 170 }} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Difficulty">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div className="tabs" style={{ marginBottom: 34 }}>
        {categories.map((c) => <button key={c} className={`tab ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {list.length === 0
        ? <div className="glass empty"><div className="big">No courses match</div><p>Try a different search or category.</p>
            <button className="btn btn-ghost mt-m" onClick={() => { setQ(''); setCat('All'); setLevel('All'); }}>Reset Filters</button></div>
        : <div className="grid g3">{list.map((c, i) => <Reveal key={c.slug} delay={(i % 3) * 0.07}><CourseCard course={c} /></Reveal>)}</div>}
    </section>
  </>);
}
