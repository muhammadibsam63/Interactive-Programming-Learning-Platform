'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { missionBySlug, missions } from '@/lib/data';
import { useStore, update, toast, awardXP, notify } from '@/lib/store';

import Monaco from '@/components/Monaco';

function runTests(code, tests) {
  // User code runs only in their own browser tab, in a function scope.
  return tests.map((t) => {
    try {
      const fn = new Function(`"use strict"; ${code}; return (${t.call});`);
      const got = fn();
      const pass = JSON.stringify(got) === JSON.stringify(t.expected);
      return { name: t.name, pass, got, expected: t.expected };
    } catch (e) {
      return { name: t.name, pass: false, got: `Error: ${e.message}`, expected: t.expected };
    }
  });
}

export default function MissionDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const state = useStore();
  const mission = missionBySlug(slug);
  const [code, setCode] = useState(mission?.starter || '');
  const [results, setResults] = useState(null);
  const [hintIdx, setHintIdx] = useState(-1);
  const [busy, setBusy] = useState(false);
  if (!mission) return <div className="wrap section center" style={{ paddingTop: 200 }}><h1 className="h-lg">Mission not found</h1><Link href="/missions" className="btn btn-primary mt-m">All Missions</Link></div>;
  const done = state.missionsDone[mission.slug];
  const next = missions[(missions.findIndex((m) => m.slug === slug) + 1) % missions.length];

  const run = () => {
    setBusy(true);
    setTimeout(() => {
      const r = runTests(code, mission.tests);
      setResults(r);
      setBusy(false);
      const passed = r.filter((x) => x.pass).length;
      if (passed === r.length) toast('All tests passed. Submit to claim your XP!');
      else toast(`${passed}/${r.length} tests passed. Keep going.`, 'error');
    }, 250);
  };
  const submit = () => {
    const r = results || runTests(code, mission.tests);
    setResults(r);
    if (!r.every((x) => x.pass)) { toast('All tests must pass before submitting.', 'error'); return; }
    if (!state.user) { toast('Sign in free to claim XP and save your victory.'); router.push('/signup'); return; }
    let gained = false;
    update((s) => {
      if (!s.missionsDone[mission.slug]) {
        s.missionsDone[mission.slug] = { at: new Date().toISOString(), code };
        gained = awardXP(s, mission.xp, `Mission: ${mission.title}`, `mission:${mission.slug}`);
        notify(s, 'Mission complete', `${mission.title} — all tests passed.`);
      }
    });
    toast(gained ? `Mission complete! +${mission.xp} XP` : 'Already completed — XP was claimed before.');
  };

  return (
    <section className="wrap-wide" style={{ paddingTop: 140, paddingBottom: 90 }}>
      <Link href="/missions" className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>← All Missions</Link>
      <div style={{ display: 'flex', gap: 9, marginTop: 22, flexWrap: 'wrap' }}>
        <span className="chip purple">{mission.category}</span>
        <span className="chip amber">{mission.difficulty} · {mission.xp} XP</span>
        {done && <span className="chip green">✓ Completed</span>}
      </div>
      <h1 className="h-lg mt-s" style={{ fontSize: 'clamp(32px,4.6vw,52px)' }}>{mission.title}</h1>
      <p className="lead mt-s">{mission.brief}</p>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.25fr', gap: 26, marginTop: 40, alignItems: 'start' }}>
        <div>
          <div className="glass" style={{ padding: 26, borderRadius: 18 }}>
            <h3 style={{ fontSize: 19 }}>Requirements</h3>
            <ul style={{ listStyle: 'none', marginTop: 14, display: 'grid', gap: 10 }}>
              {mission.requirements.map((r) => (
                <li key={r} style={{ display: 'flex', gap: 10 }}><span style={{ color: 'var(--cyan)' }}>▸</span><span className="muted">{r}</span></li>
              ))}
            </ul>
            <h3 style={{ fontSize: 19, marginTop: 26 }}>Test cases</h3>
            <div style={{ marginTop: 12, display: 'grid', gap: 9 }}>
              {mission.tests.map((t, i) => {
                const r = results?.[i];
                return (
                  <div key={t.name} className="sim-box" style={{ padding: '12px 16px', fontSize: 13 }}>
                    <span style={{ color: r ? (r.pass ? '#34d399' : '#fda4af') : 'var(--dim)', fontWeight: 800, marginRight: 10 }}>
                      {r ? (r.pass ? '✓ PASS' : '✗ FAIL') : '○'}
                    </span>
                    {t.name}
                    {r && !r.pass && <span className="small" style={{ display: 'block', marginTop: 6, color: '#fda4af' }}>
                      Expected {JSON.stringify(r.expected)}, got {JSON.stringify(r.got)}</span>}
                  </div>
                );
              })}
            </div>
            {mission.hints?.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setHintIdx(Math.min(hintIdx + 1, mission.hints.length - 1))}>
                  {hintIdx < 0 ? 'Show a Hint' : hintIdx < mission.hints.length - 1 ? 'Another Hint' : 'All Hints Shown'}
                </button>
                {mission.hints.slice(0, hintIdx + 1).map((h, i) => (
                  <p key={i} className="small muted mt-s">{`Hint ${i + 1}: ${h}`}</p>
                ))}
              </div>
            )}
          </div>
          {done && (
            <div className="glass" style={{ padding: 26, borderRadius: 18, marginTop: 18, textAlign: 'center' }}>
              <p style={{ fontSize: 34, color: '#34d399' }}>✓</p>
              <h3>Mission conquered</h3>
              <p className="muted small mt-s">Next up: {next.title}</p>
              <Link href={`/missions/${next.slug}`} className="btn btn-primary btn-sm mt-m">Next Mission →</Link>
            </div>
          )}
        </div>

        <div className="code-window">
          <div className="bar">
            <i style={{ background: '#f43f5e' }} /><i style={{ background: '#f59e0b' }} /><i style={{ background: '#34d399' }} />
            <span className="mono small muted" style={{ marginLeft: 8 }}>solution.js</span>
            <button className="small" style={{ marginLeft: 'auto', color: 'var(--muted)' }}
              onClick={() => { setCode(mission.starter); setResults(null); toast('Starter code restored.'); }}>Reset</button>
          </div>
          <div style={{ height: 380 }}>
            <Monaco height="100%" language="javascript" theme="vs-dark" value={code}
              onChange={(v) => setCode(v ?? '')}
              options={{ fontSize: 14, fontFamily: 'JetBrains Mono, monospace', minimap: { enabled: false }, scrollBeyondLastLine: false, padding: { top: 16 }, automaticLayout: true, wordWrap: 'on' }} />
          </div>
          <div style={{ display: 'flex', gap: 11, padding: 18, borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <button className="btn btn-ghost" onClick={run} disabled={busy}>
              {busy ? <><span className="spin" /> Running tests…</> : '▶ Run Tests'}
            </button>
            <button className="btn btn-primary" onClick={submit} disabled={busy}>
              {done ? 'Submit Again' : `Submit & Claim ${mission.xp} XP`}
            </button>
            {results && <span className="chip" style={{ alignSelf: 'center' }}>
              {results.filter((r) => r.pass).length}/{results.length} passing</span>}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:880px){section .grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
