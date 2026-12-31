'use client';
import Link from 'next/link';
import { games } from '@/lib/data';
import { useStore } from '@/lib/store';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export default function Arena() {
  const state = useStore();
  return (<>
    <PageHead eyebrow="Developer Arena" title={<>Play. Score. <span className="grad-text">Level up.</span></>}
      lead="Eight games that train real developer skills — debugging, syntax, layout, code reading and speed. Every victory earns XP." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="grid g4">
        {games.map((g, i) => {
          const best = state.games[g.slug];
          return (
            <Reveal key={g.slug} delay={(i % 4) * 0.07}>
              <Link href={`/arena/${g.slug}`} className="glass card" style={{ display: 'flex', flexDirection: 'column', height: '100%',
                background: `radial-gradient(320px 200px at 50% -10%, ${g.color}2e, transparent 65%),linear-gradient(160deg,rgba(255,255,255,.045),rgba(255,255,255,.012))` }}>
                <span className="icon-tile" style={{ '--c1': g.color, '--c2': '#3b82f6', width: 60, height: 60, fontSize: 17 }}>{g.icon}</span>
                <h3 style={{ fontSize: 21, marginTop: 18 }}>{g.name}</h3>
                <p className="muted small mt-s">{g.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 20 }}>
                  <span className="chip">{g.skill}</span>
                  {best ? <span className="chip green">Best: {best.best}</span> : <span className="small" style={{ color: 'var(--cyan)', fontWeight: 700 }}>Play →</span>}
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  </>);
}
