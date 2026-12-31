'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { courseBySlug, lessonsOf, courses } from '@/lib/data';
import { useStore, update, toast, notify } from '@/lib/store';
import { CourseCard, courseProgress } from '@/components/Cards';

export default function CourseDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const state = useStore();
  const course = courseBySlug(slug);
  if (!course) return (
    <div className="wrap section center" style={{ paddingTop: 200 }}>
      <h1 className="h-lg">Course not found</h1>
      <Link href="/courses" className="btn btn-primary mt-m">Browse Courses</Link>
    </div>
  );
  const lessons = lessonsOf(course);
  const p = courseProgress(state, course);
  const enrolled = state.enrolled.includes(course.slug);
  const bookmarked = state.bookmarks.includes(course.slug);
  const nextLesson = lessons.find((l) => !state.completed[`${course.slug}/${l.slug}`]) || lessons[0];
  const related = courses.filter((c) => c.slug !== course.slug && (c.world === course.world || c.category === course.category)).slice(0, 3);

  const enroll = () => {
    if (!state.user) { toast('Create a free account to enroll and track progress.'); router.push('/signup'); return; }
    update((s) => {
      if (!s.enrolled.includes(course.slug)) s.enrolled.push(course.slug);
      notify(s, 'Enrolled', `You joined ${course.title}. First lesson is ready.`);
      s.activity.unshift({ text: `Enrolled in ${course.title}`, at: new Date().toISOString() });
    });
    toast(`Enrolled in ${course.title}. Let's go!`);
  };
  const toggleBookmark = () => {
    update((s) => {
      s.bookmarks = bookmarked ? s.bookmarks.filter((b) => b !== course.slug) : [...s.bookmarks, course.slug];
    });
    toast(bookmarked ? 'Removed from bookmarks.' : 'Saved to your bookmarks.');
  };

  return (
    <>
      <section style={{ paddingTop: 150, paddingBottom: 50, position: 'relative' }}>
        <div className="wrap">
          <Link href="/courses" className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>← All Courses</Link>
          <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 44, marginTop: 26, alignItems: 'start' }}>
            <div>
              <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
                <span className="chip" style={{ color: course.color, borderColor: course.color + '77' }}>{course.world}</span>
                <span className="chip">{course.category}</span><span className="chip">{course.level}</span>
              </div>
              <h1 className="h-lg mt-m">{course.title}</h1>
              <p className="lead mt-s">{course.description}</p>
              <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', marginTop: 26, color: 'var(--muted)', fontSize: 14.5 }}>
                <span><b style={{ color: '#fff' }}>{lessons.length}</b> lessons</span>
                <span><b style={{ color: '#fff' }}>~{course.hours}h</b> of content</span>
                <span><b style={{ color: '#fff' }}>{lessons.reduce((n, l) => n + l.xp, 0)} XP</b> available</span>
                <span>English + Roman Urdu</span>
              </div>
              <h3 className="h-md mt-l" style={{ fontSize: 24 }}>What you will learn</h3>
              <ul style={{ listStyle: 'none', marginTop: 16, display: 'grid', gap: 11 }}>
                {course.outcomes.map((o) => (
                  <li key={o} style={{ display: 'flex', gap: 11 }}><span style={{ color: '#34d399', fontWeight: 800 }}>✓</span><span className="muted">{o}</span></li>
                ))}
              </ul>
              {course.prerequisites?.length > 0 && (
                <><h3 className="h-md mt-l" style={{ fontSize: 24 }}>Prerequisites</h3>
                <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginTop: 14 }}>
                  {course.prerequisites.map((x) => <span key={x} className="chip">{x}</span>)}
                </div></>
              )}
            </div>
            <aside className="glass card" style={{ padding: 30, position: 'sticky', top: 110,
              background: `radial-gradient(360px 220px at 50% -10%, ${course.color}33, transparent 65%),linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.012))` }}>
              <span className="icon-tile" style={{ '--c1': course.color, '--c2': '#3b82f6', width: 64, height: 64, fontSize: 20 }}>{course.icon}</span>
              <p className="stat-num mt-m">Free</p>
              <p className="muted small">Full access · certificate on completion</p>
              {enrolled && (
                <div className="mt-m">
                  <div className="progress"><i style={{ width: `${p.pct}%` }} /></div>
                  <p className="small muted" style={{ marginTop: 8 }}>{p.done}/{p.total} lessons complete · {p.pct}%</p>
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 24 }}>
                {enrolled
                  ? <Link href={`/learn/${course.slug}/${nextLesson.slug}`} className="btn btn-primary">{p.done ? 'Continue Learning' : 'Start First Lesson'} →</Link>
                  : <button className="btn btn-primary" onClick={enroll}>Enroll Free</button>}
                <button className="btn btn-ghost" onClick={toggleBookmark}>{bookmarked ? '★ Bookmarked' : '☆ Bookmark Course'}</button>
              </div>
              <ul className="small muted" style={{ listStyle: 'none', marginTop: 22, display: 'grid', gap: 9 }}>
                <li>✓ Interactive exercises &amp; quizzes</li>
                <li>✓ AI mentor inside every lesson</li>
                <li>✓ Roman Urdu summaries</li>
                <li>✓ XP, achievements &amp; certificate</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 70 }}>
        <h2 className="h-md" style={{ marginBottom: 24 }}>Curriculum</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {course.chapters.map((ch, ci) => (
            <div key={ch.title} className="glass" style={{ padding: '26px 28px', borderRadius: 20 }}>
              <p className="mono small" style={{ color: course.color, letterSpacing: '.18em' }}>CHAPTER {ci + 1}</p>
              <h3 style={{ fontSize: 21, marginTop: 5 }}>{ch.title}</h3>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column' }}>
                {ch.lessons.map((l) => {
                  const done = state.completed[`${course.slug}/${l.slug}`];
                  return (
                    <Link key={l.slug} href={`/learn/${course.slug}/${l.slug}`} className="lesson-link" style={{ borderTop: '1px solid rgba(148,163,184,.09)', borderRadius: 0, padding: '15px 6px' }}>
                      <span className={`lesson-dot ${done ? 'done' : ''}`}>{done ? '✓' : '▶'}</span>
                      <span style={{ flex: 1 }}><b style={{ color: '#fff', display: 'block', fontSize: 15.5 }}>{l.title}</b>
                        <span className="small">{l.minutes} min · exercise + quiz</span></span>
                      <span className="chip amber">{l.xp} XP</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap" style={{ paddingBottom: 100 }}>
          <h2 className="h-md" style={{ marginBottom: 24 }}>Continue your journey</h2>
          <div className="grid g3">{related.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
        </section>
      )}
      <style>{`@media(max-width:880px){section .grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
