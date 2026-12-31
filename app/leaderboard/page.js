'use client';
import Link from 'next/link';
import { useStore, levelOf, titleOf } from '@/lib/store';
import { PageHead } from '@/components/Cards';
const RIVALS = [
  { name: 'Ayesha K.', xp: 2840 }, { name: 'Bilal R.', xp: 2415 }, { name: 'Fatima S.', xp: 1980 },
  { name: 'Hamza T.', xp: 1625 }, { name: 'Zainab M.', xp: 1310 }, { name: 'Usman A.', xp: 940 },
  { name: 'Mahnoor F.', xp: 720 }, { name: 'Ali H.', xp: 465 },
];
export default function Leaderboard() {
  const state = useStore();
  const me = { name: state.user ? `${state.user.name} (You)` : 'You (guest)', xp: state.xp, you: true };
  const rows = [...RIVALS, me].sort((a, b) => b.xp - a.xp);
  const myRank = rows.findIndex((r) => r.you) + 1;
  return (<>
    <PageHead eyebrow="Leaderboard" title={<>The <span className="grad-text">conquerors</span> board</>}
      lead="Ranked by total XP from lessons, quizzes, missions, simulations and arena games. Your row updates live as you earn." />
    <section className="wrap" style={{ paddingBottom: 100, maxWidth: 880 }}>
      <div className="glass card center" style={{ padding: 34, marginBottom: 26 }}>
        <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.22em' }}>YOUR RANK</p>
        <p className="stat-num mt-s" style={{ fontSize: 54 }}>#{myRank}</p>
        <p className="muted">{state.xp.toLocaleString()} XP · Level {levelOf(state.xp).level} · {titleOf(state.xp)}</p>
        {!state.user && <Link href="/signup" className="btn btn-primary btn-sm mt-m">Create Account to Compete</Link>}
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Rank</th><th>Explorer</th><th>Level</th><th>Title</th><th style={{ textAlign: 'right' }}>XP</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} style={r.you ? { background: 'rgba(139,92,246,.14)' } : undefined}>
                <td><b className="mono" style={{ color: i === 0 ? '#fcd34d' : i === 1 ? '#e2e8f0' : i === 2 ? '#f0abfc' : 'var(--muted)' }}>#{i + 1}</b></td>
                <td><div style={{ display: 'flex', gap: 11, alignItems: 'center' }}>
                  <span className="avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{r.name[0]}</span>
                  <b>{r.name}</b></div></td>
                <td>{levelOf(r.xp).level}</td>
                <td className="muted">{titleOf(r.xp)}</td>
                <td style={{ textAlign: 'right' }}><b>{r.xp.toLocaleString()}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted mt-m">Demo board: rival explorers are sample profiles so you can see the ranking system; your XP is your real earned total. With the production database connected, this board ranks real registered users.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
        <Link href="/missions" className="btn btn-primary">Earn XP in Missions</Link>
        <Link href="/arena" className="btn btn-ghost">Play Arena Games</Link>
      </div>
    </section>
  </>);
}
