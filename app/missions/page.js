'use client';
import Link from 'next/link';
import { useState } from 'react';
import { missions } from '@/lib/data';
import { useStore } from '@/lib/store';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export default function Missions() {
  const state = useStore();
  const [cat, setCat] = useState('All');
  const cats = ['All', ...new Set(missions.map((m) => m.category))];
  const list = missions.filter((m) => cat === 'All' || m.category === cat);
  const diffChip = (d) => d === 'Easy' ? 'green' : d === 'Medium' ? 'amber' : 'rose';
  return (<>
    <PageHead eyebrow="Developer Missions" title={<>Real challenges. <span className="grad-text">Real tests.</span></>}
      lead="Write the solution, run the automated test suite in your browser, and earn XP only when every test passes. No fake completions." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <div className="tabs" style={{ marginBottom: 32 }}>
        {cats.map((c) => <button key={c} className={`tab ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid g3">
        {list.map((m, i) => {
          const done = state.missionsDone[m.slug];
          return (
            <Reveal key={m.slug} delay={(i % 3) * 0.07}>
              <Link href={`/missions/${m.slug}`} className="glass card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="chip purple">{m.category}</span>
                  <span className={`chip ${diffChip(m.difficulty)}`}>{m.difficulty}</span>
                  {done && <span className="chip green">✓ Completed</span>}
                </div>
                <h3 style={{ fontSize: 22, marginTop: 16 }}>{m.title}</h3>
                <p className="muted small mt-s">{m.brief}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 22, alignItems: 'center' }}>
                  <span className="chip amber">{m.xp} XP</span>
                  <span className="small" style={{ color: 'var(--cyan)', fontWeight: 700 }}>{done ? 'Replay →' : 'Start Mission →'}</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  </>);
}
