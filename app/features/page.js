import Link from 'next/link';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export const metadata = { title: 'Features', description: 'Everything inside CODEVERSE X: 3D worlds, AI mentor, Code Lab, simulations, missions, arena and gamification.' };
const F = [
  ['3D', 'Interactive 3D Galaxy', 'A real-time WebGL universe with a procedural planet, orbital rings and eight hoverable learning worlds — adaptive quality for every device.', '/universe'],
  ['AI', 'AI Coding Mentor', 'Seven mentor modes — Teach, Explain, Debug, Review, Challenge, Project and Interview — in English and Roman Urdu.', '/ai-mentor'],
  ['</>', 'Professional Code Lab', 'Monaco editor with multiple files, tabs, live preview, console output and project saving in your browser.', '/code-lab'],
  ['▶', 'Programming Simulations', 'Step through the event loop, call stack, closures, React rendering and the HTTP lifecycle with play, pause and speed controls.', '/simulations'],
  ['◎', 'Developer Missions', 'Challenges with starter code and automated tests. Your solution is really executed and verified.', '/missions'],
  ['VS', 'Coding Gaming Arena', 'Bug Hunter, Speed Coding, Flexbox Challenge, Output Predictor and more — scored, timed, replayable.', '/arena'],
  ['XP', 'Gamification Engine', 'XP, levels, streaks, achievements, daily challenges, leaderboards and certificates — all earned, never faked.', '/leaderboard'],
  ['▦', 'Student Dashboard', 'Your personal developer OS: progress, analytics, projects, bookmarks, notifications and recommendations.', '/dashboard'],
  ['⚙', 'Admin Control Center', 'Full content management for courses, worlds, lessons, missions, games, users, blog and platform settings.', '/admin'],
];
export default function Features() {
  return (<>
    <PageHead eyebrow="Platform Features" title={<>One universe. <span className="grad-text">Every tool you need.</span></>}
      lead="Learning, building, competing and progressing — connected in a single product instead of scattered across ten websites." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="grid g3">
        {F.map(([icon, t, d, href], i) => (
          <Reveal key={t} delay={(i % 3) * 0.08}>
            <Link href={href} className="glass card" style={{ display: 'block', height: '100%' }}>
              <span className="icon-tile" style={{ marginBottom: 18 }}>{icon}</span>
              <h3 style={{ fontSize: 21 }}>{t}</h3><p className="muted small mt-s">{d}</p>
              <span className="small" style={{ color: 'var(--cyan)', fontWeight: 700, display: 'block', marginTop: 16 }}>Open →</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  </>);
}
