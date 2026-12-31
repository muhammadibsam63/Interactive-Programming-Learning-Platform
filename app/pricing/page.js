import Link from 'next/link';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export const metadata = { title: 'Pricing', description: 'CODEVERSE X pricing — core learning is free.' };
const PLANS = [
  { name: 'Explorer', price: 'Free', per: 'forever', cta: 'Start Free', href: '/signup', hot: false,
    feats: ['All courses & lessons', 'AI Mentor (Basic mode)', 'Code Lab & simulations', 'Missions & arena games', 'XP, levels & leaderboard', 'Course certificates'] },
  { name: 'Voyager', price: 'Coming soon', per: 'pro tier in development', cta: 'Join the Waitlist', href: '/contact', hot: true,
    feats: ['Everything in Explorer', 'Full AI mentor (priority models)', 'Advanced project reviews', 'Interview simulation sessions', 'Verified certificates', 'Priority support'] },
  { name: 'Academy', price: 'Custom', per: 'for schools & bootcamps', cta: 'Talk to Us', href: '/contact', hot: false,
    feats: ['Everything in Voyager', 'Class dashboards & cohorts', 'Custom curricula', 'Admin analytics & reports', 'Teacher controls', 'Onboarding support'] },
];
export default function Pricing() {
  return (<>
    <PageHead eyebrow="Pricing" title={<>Core learning is <span className="grad-text">free. Really.</span></>}
      lead="Every course, lesson, mission and game is free today. A pro tier is in development — no fake prices, no surprise charges." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="grid g3" style={{ alignItems: 'stretch' }}>
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div className="glass card" style={{ height: '100%', display: 'flex', flexDirection: 'column', borderColor: p.hot ? 'rgba(168,85,247,.55)' : undefined, padding: 36 }}>
              {p.hot && <span className="chip purple" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>In Development</span>}
              <h3 style={{ fontSize: 22 }}>{p.name}</h3>
              <p className="stat-num mt-s" style={{ fontSize: 40 }}>{p.price}</p>
              <p className="muted small">{p.per}</p>
              <ul style={{ listStyle: 'none', margin: '26px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {p.feats.map((f) => <li key={f} style={{ display: 'flex', gap: 10 }}><span style={{ color: '#34d399', fontWeight: 800 }}>✓</span><span className="muted">{f}</span></li>)}
              </ul>
              <Link href={p.href} className={`btn ${p.hot ? 'btn-primary' : 'btn-ghost'}`} style={{ marginTop: 'auto' }}>{p.cta}</Link>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="muted center mt-l">Questions about plans for your institute? <Link href="/contact" style={{ color: 'var(--cyan)', fontWeight: 600 }}>Contact us</Link>.</p>
    </section>
  </>);
}
