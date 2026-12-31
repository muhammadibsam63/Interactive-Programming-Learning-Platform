import Link from 'next/link';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
import { courses, worlds, totalLessons, missions, games } from '@/lib/data';
export const metadata = { title: 'About', description: 'Why CODEVERSE X exists and how it teaches programming.' };
export default function About() {
  return (<>
    <PageHead eyebrow="About CODEVERSE X" title={<>Programming education, <span className="grad-text">rebuilt as a universe.</span></>}
      lead="Most platforms hand you a playlist and wish you luck. CODEVERSE X gives you worlds to explore, a mentor that answers in your language, a lab to build in, and missions that prove your skill." />
    <section className="wrap" style={{ paddingBottom: 60 }}>
      <div className="grid g4">
        {[[worlds.length, 'Learning Worlds'], [courses.length, 'Courses'], [totalLessons, 'Interactive Lessons'], [missions.length + games.length, 'Missions & Games']].map(([n, l]) => (
          <div key={l} className="glass card center"><p className="stat-num grad-text">{n}</p><p className="muted small mt-s">{l}</p></div>
        ))}
      </div>
      <div className="grid g2 mt-l" style={{ gap: 26 }}>
        {[
          ['Learn by doing', 'Every lesson ends with an exercise and a quiz. Simulations let you step through the event loop, closures and React rendering frame by frame — concepts you can see are concepts you keep.'],
          ['Your language, respected', 'Explanations in clear English with Roman Urdu summaries, and an AI mentor that replies in the language you ask in. No student should be blocked by language.'],
          ['Honest technology', 'No fake statistics, no pretend AI. When a service is not configured, the platform says so and still teaches you with its built-in tutor. Everything you see works.'],
          ['Proof of skill', 'XP, levels, streaks, achievements and certificates are earned through real work: completed lessons, passed mission tests and arena victories.'],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.07}><div className="glass card" style={{ height: '100%' }}>
            <h3 style={{ fontSize: 23 }}>{t}</h3><p className="muted mt-s">{d}</p></div></Reveal>
        ))}
      </div>
      <div className="glass card mt-l center" style={{ padding: 'clamp(36px,6vw,64px)' }}>
        <h2 className="h-md">Designed &amp; Engineered by Md. Ibsam</h2>
        <p className="lead" style={{ margin: '14px auto 26px' }}>Built for the next generation of developers — starting with Karachi, reaching the universe.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/signup" className="btn btn-primary">Start Learning Free</Link>
          <Link href="/contact" className="btn btn-ghost">Contact</Link>
        </div>
      </div>
    </section>
  </>);
}
