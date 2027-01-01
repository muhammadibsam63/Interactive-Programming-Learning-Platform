'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { courseBySlug, lessonsOf } from '@/lib/data';
import { useStore, update, toast, awardXP, notify } from '@/lib/store';
import { CodeBlock, courseProgress } from '@/components/Cards';

export default function Learn() {
  const { course: courseSlug, lesson: lessonSlug } = useParams();
  const router = useRouter();
  const state = useStore();
  const course = courseBySlug(courseSlug);
  const [lang, setLang] = useState('en');
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [ask, setAsk] = useState('');
  const [answer, setAnswer] = useState('');
  const [asking, setAsking] = useState(false);
  useEffect(() => { setPicked(null); setShowHint(false); setAnswer(''); }, [lessonSlug]);

  if (!course) return <div className="wrap section center" style={{ paddingTop: 200 }}><h1 className="h-lg">Course not found</h1><Link href="/courses" className="btn btn-primary mt-m">Browse Courses</Link></div>;
  const lessons = lessonsOf(course);
  const idx = lessons.findIndex((l) => l.slug === lessonSlug);
  const lesson = lessons[idx] || lessons[0];
  const key = `${course.slug}/${lesson.slug}`;
  const done = !!state.completed[key];
  const p = courseProgress(state, course);
  const quiz = lesson.quiz;

  const complete = () => {
    if (!state.user) { toast('Sign in free to save progress and earn XP.'); router.push('/signup'); return; }
    let gained = false;
    update((s) => {
      if (!s.enrolled.includes(course.slug)) s.enrolled.push(course.slug);
      if (!s.completed[key]) {
        s.completed[key] = new Date().toISOString();
        gained = awardXP(s, lesson.xp, `Lesson: ${lesson.title}`, `lesson:${key}`);
        const all = lessonsOf(course).every((l) => s.completed[`${course.slug}/${l.slug}`]);
        if (all && !s.certs.some((c) => c.courseSlug === course.slug)) {
          s.certs.push({ courseSlug: course.slug, title: course.title, at: new Date().toISOString(), code: 'CVX-' + Math.random().toString(36).slice(2, 8).toUpperCase() });
          notify(s, 'Certificate earned', `You completed ${course.title}. Your certificate is in the dashboard.`);
          awardXP(s, 150, `Course completed: ${course.title}`, `course:${course.slug}`);
        }
      }
    });
    toast(gained ? `Lesson complete. +${lesson.xp} XP earned!` : 'Already completed — XP was claimed before.');
    const next = lessons[idx + 1];
    if (next) setTimeout(() => router.push(`/learn/${course.slug}/${next.slug}`), 650);
  };

  const pick = (i) => {
    setPicked(i);
    if (i === quiz.answer) {
      let gained = false;
      update((s) => { if (!s.quizDone[key]) { s.quizDone[key] = true; gained = awardXP(s, 15, `Quiz: ${lesson.title}`, `quiz:${key}`); } });
      toast(gained ? 'Correct! +15 XP' : 'Correct!');
    } else toast('Not quite — read the explanation and try again.', 'error');
  };

  const askMentor = async () => {
    const q = ask.trim() || `Explain "${lesson.title}" in simple words with an example`;
    setAsking(true); setAnswer('');
    try {
      const res = await apiFetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `In the lesson "${lesson.title}" (${course.title}): ${q}`, mode: 'teach' }) });
      const data = await res.json();
      setAnswer(data.reply || data.error || 'No answer received.');
    } catch { setAnswer('Mentor is unreachable right now. Please try again.'); }
    setAsking(false);
  };

  return (
    <div className="learn-shell">
      <aside className="learn-side">
        <Link href={`/courses/${course.slug}`} className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>← {course.title}</Link>
        <div className="mt-m">
          <div className="progress"><i style={{ width: `${p.pct}%` }} /></div>
          <p className="small muted" style={{ marginTop: 8 }}>{p.done}/{p.total} lessons · {p.pct}%</p>
        </div>
        {course.chapters.map((ch) => (
          <div key={ch.title} style={{ marginTop: 24 }}>
            <p className="mono small" style={{ color: 'var(--dim)', letterSpacing: '.16em', textTransform: 'uppercase', fontSize: 11 }}>{ch.title}</p>
            <div style={{ marginTop: 8 }}>
              {ch.lessons.map((l) => (
                <Link key={l.slug} href={`/learn/${course.slug}/${l.slug}`}
                  className={`lesson-link ${l.slug === lesson.slug ? 'active' : ''}`}>
                  <span className={`lesson-dot ${state.completed[`${course.slug}/${l.slug}`] ? 'done' : ''}`}>
                    {state.completed[`${course.slug}/${l.slug}`] ? '✓' : '·'}</span>
                  <span>{l.title}<span className="small" style={{ display: 'block' }}>{l.minutes} min · {l.xp} XP</span></span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </aside>

      <article className="learn-main">
        <p className="mono small" style={{ color: course.color, letterSpacing: '.2em' }}>{lesson.chapter?.toUpperCase()} · LESSON {idx + 1} OF {lessons.length}</p>
        <h1 className="h-md mt-s" style={{ fontSize: 'clamp(30px,4vw,44px)' }}>{lesson.title}</h1>
        <div style={{ display: 'flex', gap: 9, marginTop: 18, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="chip">{lesson.minutes} minutes</span>
          <span className="chip amber">{lesson.xp} XP</span>
          {done && <span className="chip green">✓ Completed</span>}
          <span style={{ marginLeft: 'auto', display: 'flex', gap: 7 }}>
            <button className={`tab ${lang === 'en' ? 'active' : ''}`} style={{ padding: '7px 15px' }} onClick={() => setLang('en')}>English</button>
            <button className={`tab ${lang === 'ur' ? 'active' : ''}`} style={{ padding: '7px 15px' }} onClick={() => setLang('ur')}>Roman Urdu</button>
          </span>
        </div>

        <div className="prose mt-l">
          {lang === 'ur'
            ? <div className="glass" style={{ padding: 24, borderRadius: 16, marginBottom: 22 }}>
                <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.18em' }}>ROMAN URDU SUMMARY</p>
                <p style={{ marginTop: 10, marginBottom: 0 }}>{lesson.urdu}</p>
              </div>
            : null}
          <p>{lesson.intro}</p>
          <ul>{lesson.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
        </div>

        <h3 style={{ fontSize: 20, margin: '30px 0 14px' }}>Code example</h3>
        <CodeBlock code={lesson.code} lang={lesson.codeLang} />
        <div style={{ display: 'flex', gap: 11, marginTop: 14, flexWrap: 'wrap' }}>
          <Link href="/code-lab" className="btn btn-ghost btn-sm">Try it in Code Lab</Link>
          <button className="btn btn-ghost btn-sm" onClick={() => { navigator.clipboard?.writeText(lesson.code); toast('Code copied. Paste it in the Code Lab.'); }}>Copy Code</button>
        </div>

        <div className="glass" style={{ padding: 26, borderRadius: 18, marginTop: 32 }}>
          <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.18em' }}>HANDS-ON EXERCISE</p>
          <p style={{ marginTop: 10 }}>{lesson.exercise}</p>
          <button className="small" style={{ color: 'var(--cyan)', fontWeight: 700, marginTop: 14 }} onClick={() => setShowHint(!showHint)}>
            {showHint ? 'Hide hint' : 'Need a hint?'}
          </button>
          {showHint && <p className="muted small mt-s">Start from the code example above, change one value at a time, and run it after every change. Small steps reveal exactly what each line does.</p>}
        </div>

        {quiz && (
          <div className="glass" style={{ padding: 26, borderRadius: 18, marginTop: 22 }}>
            <p className="mono small" style={{ color: '#fcd34d', letterSpacing: '.18em' }}>KNOWLEDGE CHECK · +15 XP</p>
            <h3 style={{ fontSize: 19, margin: '12px 0 18px' }}>{quiz.q}</h3>
            {quiz.options.map((o, i) => (
              <button key={i} className={`quiz-opt ${picked !== null && i === quiz.answer ? 'correct' : ''} ${picked === i && i !== quiz.answer ? 'wrong' : ''}`}
                onClick={() => pick(i)}>
                <b className="mono" style={{ color: 'var(--cyan)', marginRight: 10 }}>{'ABCD'[i]}</b>{o}
              </button>
            ))}
            {picked !== null && <p className="muted small mt-s">{picked === quiz.answer ? '✓ ' : ''}{quiz.explain}</p>}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {idx > 0
            ? <Link href={`/learn/${course.slug}/${lessons[idx - 1].slug}`} className="btn btn-ghost">← Previous</Link>
            : <span />}
          <button className="btn btn-primary" onClick={complete}>
            {done ? (idx < lessons.length - 1 ? 'Completed ✓ — Next Lesson' : 'Completed ✓') : `Mark Complete · +${lesson.xp} XP`}
          </button>
        </div>
      </article>

      <aside className="learn-right">
        <div className="glass" style={{ padding: 22, borderRadius: 18 }}>
          <div style={{ display: 'flex', gap: 11, alignItems: 'center' }}>
            <span className="icon-tile" style={{ '--c1': '#a855f7', '--c2': '#22d3ee', width: 42, height: 42, fontSize: 14 }}>AI</span>
            <div><b>AI Mentor</b><p className="small muted">Ask about this lesson</p></div>
          </div>
          <textarea className="input mt-m" rows={3} placeholder={`e.g. Explain ${lesson.title} with a real-life example…`}
            value={ask} onChange={(e) => setAsk(e.target.value)} aria-label="Ask the AI mentor" />
          <button className="btn btn-primary btn-sm mt-s" style={{ width: '100%' }} onClick={askMentor} disabled={asking}>
            {asking ? <><span className="spin" /> Thinking…</> : 'Ask Mentor'}
          </button>
          {answer && <div className="small" style={{ marginTop: 16, whiteSpace: 'pre-wrap', color: '#dbe4f3', maxHeight: 380, overflowY: 'auto' }}>{answer}</div>}
          <Link href="/ai-mentor" className="small" style={{ color: 'var(--cyan)', fontWeight: 600, display: 'block', marginTop: 16 }}>Open full AI Mentor →</Link>
        </div>
        <div className="glass" style={{ padding: 22, borderRadius: 18, marginTop: 18 }}>
          <b>Your progress</b>
          <p className="stat-num mt-s" style={{ fontSize: 30 }}>{state.xp.toLocaleString()} <span className="small muted">XP total</span></p>
          <div className="progress mt-s"><i style={{ width: `${p.pct}%` }} /></div>
          <p className="small muted mt-s">{course.title}: {p.pct}% complete</p>
          <Link href="/dashboard" className="small" style={{ color: 'var(--cyan)', fontWeight: 600, display: 'block', marginTop: 12 }}>Open Dashboard →</Link>
        </div>
      </aside>
    </div>
  );
}
