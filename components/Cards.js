'use client';
import Link from 'next/link';
import { lessonsOf } from '@/lib/data';
import { useStore } from '@/lib/store';

export function courseProgress(state, course) {
  const lessons = lessonsOf(course);
  const done = lessons.filter((l) => state.completed[`${course.slug}/${l.slug}`]).length;
  return { done, total: lessons.length, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0 };
}

export function CourseCard({ course }) {
  const state = useStore();
  const p = courseProgress(state, course);
  const enrolled = state.enrolled.includes(course.slug);
  return (
    <Link href={`/courses/${course.slug}`} className="glass card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`); }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span className="icon-tile" style={{ '--c1': course.color, '--c2': '#3b82f6' }}>{course.icon}</span>
        <span className="chip">{course.level}</span>
      </div>
      <div>
        <p className="mono small" style={{ color: course.color, letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 11 }}>{course.world}</p>
        <h3 style={{ fontSize: 22, marginTop: 5 }}>{course.title}</h3>
        <p className="muted small mt-s">{course.tagline}</p>
      </div>
      <div style={{ display: 'flex', gap: 14, color: 'var(--dim)', fontSize: 13, marginTop: 'auto' }}>
        <span>{lessonsOf(course).length} lessons</span><span>·</span><span>~{course.hours}h</span><span>·</span><span>{course.category}</span>
      </div>
      {enrolled && (
        <div>
          <div className="progress"><i style={{ width: `${p.pct}%` }} /></div>
          <p className="small muted" style={{ marginTop: 7 }}>{p.done}/{p.total} lessons · {p.pct}% complete</p>
        </div>
      )}
    </Link>
  );
}

export function PageHead({ eyebrow, title, lead, children }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="h-lg mt-s fade-up" style={{ animationDelay: '.08s', maxWidth: 860 }}>{title}</h1>
        {lead && <p className="lead mt-s fade-up" style={{ animationDelay: '.16s' }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function CodeBlock({ code, lang }) {
  return (
    <div className="code-window">
      <div className="bar">
        <i style={{ background: '#f43f5e' }} /><i style={{ background: '#f59e0b' }} /><i style={{ background: '#34d399' }} />
        <span className="mono small muted" style={{ marginLeft: 8 }}>{lang || 'code'}</span>
        <button className="small" style={{ marginLeft: 'auto', color: 'var(--cyan)', fontWeight: 600 }}
          onClick={() => { navigator.clipboard?.writeText(code); }}>Copy</button>
      </div>
      <pre>{code}</pre>
    </div>
  );
}
