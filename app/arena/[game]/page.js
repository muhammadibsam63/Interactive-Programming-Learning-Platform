'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { games } from '@/lib/data';
import { useStore, update, awardXP, toast } from '@/lib/store';

const QUIZZES = {
  'syntax-master': [
    { q: 'Which declares a constant in JavaScript?', code: null, options: ['var x = 1', 'const x = 1', 'let x == 1', 'constant x = 1'], answer: 1 },
    { q: 'Correct CSS to make text bold?', options: ['font-weight: bold;', 'text-style: bold;', 'font: bold;', 'bold: true;'], answer: 0 },
    { q: 'Which HTML tag creates a link?', options: ['<link>', '<a>', '<href>', '<url>'], answer: 1 },
    { q: 'Arrow function with implicit return:', options: ['const f = x => { x * 2 }', 'const f = x => x * 2', 'const f = (x) -> x * 2', 'function f = x => x * 2'], answer: 1 },
    { q: 'Template literal syntax:', options: ["'Hello ${name}'", '"Hello " + name', '`Hello ${name}`', '`Hello #{name}`'], answer: 2 },
    { q: 'Which selects an element by id in CSS?', options: ['.header', '#header', '*header', 'header:id'], answer: 1 },
    { q: 'Spread operator usage:', options: ['const b = ...a', 'const b = [...a]', 'const b = a...', 'const b = spread(a)'], answer: 1 },
    { q: 'Optional chaining:', options: ['user?.profile?.name', 'user?profile?name', 'user.profile?.', 'user->profile->name'], answer: 0 },
  ],
  'output-predictor': [
    { q: 'What does this print?', code: "console.log(typeof null);", options: ['"null"', '"object"', '"undefined"', '"number"'], answer: 1 },
    { q: 'What does this print?', code: "console.log('5' + 3);", options: ['8', '"53"', 'NaN', 'Error'], answer: 1 },
    { q: 'What does this print?', code: "console.log('5' - 3);", options: ['"53"', '2', 'NaN', 'Error'], answer: 1 },
    { q: 'What does this print?', code: 'console.log([1,2,3].map(n => n * 2));', options: ['[1,2,3]', '[2,4,6]', '6', '[3,6,9]'], answer: 1 },
    { q: 'Order of output?', code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nconsole.log('C');", options: ['A B C', 'A C B', 'B A C', 'C A B'], answer: 1 },
    { q: 'What does this print?', code: 'console.log(0.1 + 0.2 === 0.3);', options: ['true', 'false', 'NaN', 'Error'], answer: 1 },
    { q: 'What does this print?', code: "let a = [1,2];\nlet b = a;\nb.push(3);\nconsole.log(a.length);", options: ['2', '3', 'undefined', 'Error'], answer: 1 },
    { q: 'What does this print?', code: "console.log(Boolean('false'));", options: ['false', 'true', 'NaN', 'Error'], answer: 1 },
  ],
  'react-hooks': [
    { q: 'Rules of Hooks: hooks must be called…', options: ['Inside conditions', 'At the top level only', 'Inside loops', 'In event handlers'], answer: 1 },
    { q: 'useEffect with [] runs…', options: ['Every render', 'Once after first render', 'Never', 'Before render'], answer: 1 },
    { q: 'To update state based on previous value:', options: ['setCount(count + 1) always', 'setCount(c => c + 1)', 'count++', 'setCount = count + 1'], answer: 1 },
    { q: 'Why do list items need keys?', options: ['Styling', 'Help React track identity between renders', 'SEO', 'They do not'], answer: 1 },
    { q: 'useMemo is for…', options: ['Fetching data', 'Caching expensive computed values', 'Styling', 'Routing'], answer: 1 },
    { q: 'Cleanup function in useEffect runs…', options: ['Never', 'Before re-run and on unmount', 'Only on mount', 'On click'], answer: 1 },
    { q: 'Props are…', options: ['Mutable by child', 'Read-only inputs from parent', 'Global state', 'CSS classes'], answer: 1 },
    { q: 'Lifting state up means…', options: ['Using Redux', 'Moving state to the closest common parent', 'Storing in localStorage', 'Using refs'], answer: 1 },
  ],
  'js-quiz': [
    { q: '=== checks…', options: ['Value only', 'Value and type', 'Reference only', 'Nothing'], answer: 1 },
    { q: 'A closure is…', options: ['A closed tab', 'A function remembering its scope', 'An error type', 'A loop'], answer: 1 },
    { q: 'Promise states:', options: ['pending, fulfilled, rejected', 'open, closed', 'start, end', 'sync, async'], answer: 0 },
    { q: 'Array method that returns a new array of same length:', options: ['forEach', 'map', 'push', 'sort'], answer: 1 },
    { q: 'this in an arrow function is…', options: ['The caller', 'Inherited from surrounding scope', 'Always window', 'undefined always'], answer: 1 },
    { q: 'JSON.parse does what?', options: ['Object → string', 'String → object', 'Validates HTML', 'Fetches data'], answer: 1 },
    { q: 'Event delegation uses…', options: ['Bubbling', 'Hoisting', 'Closures only', 'Prototypes'], answer: 0 },
    { q: 'NaN === NaN is…', options: ['true', 'false', 'Error', 'undefined'], answer: 1 },
  ],
};
const BUGS = [
  { title: 'The counter never counts', lines: ['let count = 0;', 'function increment() {', '  count =+ 1;', '  return count;', '}', 'increment(); increment();'], bug: 2, why: 'count =+ 1 assigns +1 every time. It should be count += 1.' },
  { title: 'The greeting is undefined', lines: ['function greet(name) {', '  const message = "Hello " + name;', '}', 'console.log(greet("Ibsam"));'], bug: 1, why: 'The function builds message but never returns it. Add return message;' },
  { title: 'Loop runs forever', lines: ['let i = 0;', 'while (i < 5) {', '  console.log(i);', '}', 'console.log("done");'], bug: 2, why: 'i never changes inside the loop, so the condition stays true forever. Add i++.' },
  { title: 'Comparison surprise', lines: ['const age = "18";', 'if (age = 18) {', '  console.log("adult");', '}', 'console.log(age);'], bug: 1, why: 'age = 18 assigns instead of comparing. Use age === 18 (and note the string type).' },
  { title: 'Array sum is wrong', lines: ['const nums = [1, 2, 3];', 'let sum = 0;', 'for (let i = 0; i <= nums.length; i++) {', '  sum += nums[i];', '}', 'console.log(sum);'], bug: 2, why: 'i <= length reads nums[3] which is undefined → NaN. Use i < nums.length.' },
];
const FLEX = [
  { target: 'Center the items horizontally AND vertically', answer: { justify: 'center', align: 'center', direction: 'row' } },
  { target: 'Spread items to opposite ends, vertically centered', answer: { justify: 'space-between', align: 'center', direction: 'row' } },
  { target: 'Stack items in a column, centered horizontally', answer: { justify: 'flex-start', align: 'center', direction: 'column' } },
  { target: 'Push items to the right edge, aligned to the top', answer: { justify: 'flex-end', align: 'flex-start', direction: 'row' } },
];
const SNIPPETS = [
  'const total = items.reduce((sum, item) => sum + item.price, 0);',
  'document.querySelector("#app").addEventListener("click", handleClick);',
  'async function loadData() { const res = await fetch(url); return res.json(); }',
  'export default function Button({ label, onClick }) { return <button onClick={onClick}>{label}</button>; }',
];
const MEMORY = [
  { code: 'const user = { name: "Ibsam", xp: 1250, level: 7 };', q: 'What was the xp value?', options: ['750', '1250', '1500', '7'], answer: 1 },
  { code: 'function add(a, b) { return a + b; }\nconst result = add(14, 28);', q: 'What is result?', options: ['28', '40', '42', '1428'], answer: 2 },
  { code: 'const colors = ["violet", "cyan", "amber"];\nconst pick = colors[1];', q: 'What is pick?', options: ['violet', 'cyan', 'amber', 'undefined'], answer: 1 },
  { code: 'let score = 90;\nscore += 15;\nscore -= 5;', q: 'Final score?', options: ['95', '100', '105', '90'], answer: 1 },
];

function useCountdown(seconds, running, onEnd) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => { setLeft(seconds); }, [seconds]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => {
      if (l <= 1) { clearInterval(id); onEnd?.(); return 0; }
      return l - 1;
    }), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  return left;
}

export default function GamePage() {
  const { game: slug } = useParams();
  const state = useStore();
  const game = games.find((g) => g.slug === slug);
  const [phase, setPhase] = useState('ready'); // ready | playing | done
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [flex, setFlex] = useState({ justify: 'flex-start', align: 'flex-start', direction: 'row' });
  const [memShow, setMemShow] = useState(true);
  const startRef = useRef(0);

  const quiz = QUIZZES[slug];
  const totalRounds = quiz ? quiz.length : slug === 'bug-hunter' ? BUGS.length : slug === 'flexbox-challenge' ? FLEX.length : slug === 'code-memory' ? MEMORY.length : 1;
  const timeLimit = slug === 'speed-coding' ? 60 : totalRounds * 20;
  const left = useCountdown(timeLimit, phase === 'playing', () => finish(score));

  if (!game) return <div className="wrap section center" style={{ paddingTop: 200 }}><h1 className="h-lg">Game not found</h1><Link href="/arena" className="btn btn-primary mt-m">Back to Arena</Link></div>;

  function start() {
    setScore(0); setRound(0); setPicked(null); setTyped(''); setMemShow(true);
    setFlex({ justify: 'flex-start', align: 'flex-start', direction: 'row' });
    startRef.current = Date.now();
    setPhase('playing');
  }
  function finish(finalScore) {
    setPhase('done');
    const xp = Math.min(120, Math.round(finalScore / 10));
    update((s) => {
      const prev = s.games[slug] || { best: 0, plays: 0 };
      s.games[slug] = { best: Math.max(prev.best, finalScore), plays: prev.plays + 1, lastAt: new Date().toISOString() };
      if (xp > 0) awardXP(s, xp, `Arena: ${game.name} (${finalScore} pts)`, `game:${slug}:${Date.now()}`);
      s.activity.unshift({ text: `Played ${game.name} — ${finalScore} pts`, at: new Date().toISOString() });
    });
    if (xp > 0) toast(`Game complete! +${xp} XP`);
  }
  function answer(i, correct) {
    if (picked !== null) return;
    setPicked(i);
    const gained = i === correct ? 100 + left * 2 : 0;
    const ns = score + gained;
    setScore(ns);
    setTimeout(() => {
      setPicked(null); setMemShow(true);
      if (round + 1 >= totalRounds) finish(ns);
      else setRound(round + 1);
    }, 1100);
  }

  const best = state.games[slug]?.best;

  return (
    <section className="wrap" style={{ paddingTop: 140, paddingBottom: 90, maxWidth: 920 }}>
      <Link href="/arena" className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>← Developer Arena</Link>
      <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginTop: 24, flexWrap: 'wrap' }}>
        <span className="icon-tile" style={{ '--c1': game.color, '--c2': '#3b82f6', width: 64, height: 64, fontSize: 18 }}>{game.icon}</span>
        <div>
          <h1 className="h-md" style={{ fontSize: 'clamp(30px,4vw,44px)' }}>{game.name}</h1>
          <p className="muted">{game.desc}</p>
        </div>
        {best !== undefined && <span className="chip green" style={{ marginLeft: 'auto' }}>Best score: {best}</span>}
      </div>

      <div className="glass game-stage mt-l" style={{ borderRadius: 22 }}>
        {phase === 'ready' && (
          <div className="center" style={{ padding: '30px 0' }}>
            <p className="mono small" style={{ color: game.color, letterSpacing: '.22em' }}>{game.skill.toUpperCase()} · {totalRounds} ROUND{totalRounds > 1 ? 'S' : ''} · {timeLimit}S</p>
            <h2 className="h-md mt-s">Ready, Explorer?</h2>
            <p className="muted mt-s" style={{ maxWidth: 480, marginInline: 'auto' }}>
              {slug === 'bug-hunter' && 'Click the line that contains the bug. Faster answers score more.'}
              {slug === 'flexbox-challenge' && 'Set justify-content, align-items and flex-direction to match each target layout.'}
              {slug === 'speed-coding' && 'Type the snippet exactly as shown. Accuracy and speed both count.'}
              {slug === 'code-memory' && 'Memorise the code, then answer from memory when it disappears.'}
              {quiz && 'Answer every question before the timer ends. Speed earns bonus points.'}
            </p>
            <button className="btn btn-primary mt-m" onClick={start}>Start Game ▶</button>
          </div>
        )}

        {phase === 'playing' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <span className="chip purple">Round {Math.min(round + 1, totalRounds)} / {totalRounds}</span>
              <span className="chip amber">Score: {score}</span>
              <span className={`chip ${left <= 10 ? 'rose' : 'cyan'}`}>⏱ {left}s</span>
            </div>
            <div className="timer-bar" style={{ marginBottom: 28 }}><i style={{ width: `${(left / timeLimit) * 100}%` }} /></div>

            {quiz && (
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 18 }}>{quiz[round].q}</h3>
                {quiz[round].code && <div className="code-window" style={{ marginBottom: 20 }}><pre>{quiz[round].code}</pre></div>}
                {quiz[round].options.map((o, i) => (
                  <button key={i} className={`quiz-opt ${picked !== null && i === quiz[round].answer ? 'correct' : ''} ${picked === i && i !== quiz[round].answer ? 'wrong' : ''}`}
                    onClick={() => answer(i, quiz[round].answer)}>
                    <b className="mono" style={{ color: 'var(--cyan)', marginRight: 10 }}>{'ABCD'[i]}</b><span className="mono">{o}</span>
                  </button>
                ))}
              </div>
            )}

            {slug === 'bug-hunter' && (
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>{BUGS[round].title}</h3>
                <p className="muted small" style={{ marginBottom: 18 }}>Click the buggy line.</p>
                <div className="code-window"><pre style={{ padding: 10 }}>
                  {BUGS[round].lines.map((line, i) => (
                    <button key={i} onClick={() => answer(i, BUGS[round].bug)}
                      style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 9, fontFamily: 'inherit', fontSize: 14,
                        background: picked !== null && i === BUGS[round].bug ? 'rgba(52,211,153,.18)' : picked === i ? 'rgba(244,63,94,.18)' : 'transparent', color: '#c7d2fe' }}>
                      <span style={{ color: '#475569', marginRight: 16 }}>{i + 1}</span>{line}
                    </button>
                  ))}
                </pre></div>
                {picked !== null && <p className="small mt-m" style={{ color: picked === BUGS[round].bug ? '#6ee7b7' : '#fda4af' }}>
                  {picked === BUGS[round].bug ? '✓ Bug found! ' : '✗ Not that line. '}{BUGS[round].why}</p>}
              </div>
            )}

            {slug === 'flexbox-challenge' && (
              <div>
                <h3 style={{ fontSize: 21, marginBottom: 18 }}>Target: {FLEX[round].target}</h3>
                <div className="flex-play" style={{ justifyContent: flex.justify, alignItems: flex.align, flexDirection: flex.direction }}>
                  <div className="flex-item">1</div><div className="flex-item">2</div><div className="flex-item">3</div>
                </div>
                <div className="grid g3 mt-m" style={{ gap: 14 }}>
                  {[['justify', 'justify-content', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around']],
                    ['align', 'align-items', ['flex-start', 'center', 'flex-end', 'stretch']],
                    ['direction', 'flex-direction', ['row', 'column']]].map(([key, label, opts]) => (
                    <div key={key} className="field" style={{ marginBottom: 0 }}>
                      <label className="mono small">{label}</label>
                      <select className="input" value={flex[key]} onChange={(e) => setFlex({ ...flex, [key]: e.target.value })}>
                        {opts.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary mt-m" onClick={() => {
                  const ok = JSON.stringify(flex) === JSON.stringify(FLEX[round].answer);
                  const ns = score + (ok ? 150 + left * 2 : 0);
                  setScore(ns);
                  toast(ok ? 'Perfect layout!' : `Not quite — answer was ${FLEX[round].answer.justify} / ${FLEX[round].answer.align} / ${FLEX[round].answer.direction}`, ok ? 'success' : 'error');
                  setFlex({ justify: 'flex-start', align: 'flex-start', direction: 'row' });
                  if (round + 1 >= totalRounds) finish(ns); else setRound(round + 1);
                }}>Check Layout</button>
              </div>
            )}

            {slug === 'speed-coding' && (() => {
              const target = SNIPPETS[round % SNIPPETS.length];
              const correctChars = typed.split('').filter((c, i) => c === target[i]).length;
              const acc = typed.length ? Math.round((correctChars / typed.length) * 100) : 100;
              return (
                <div>
                  <h3 style={{ fontSize: 21, marginBottom: 16 }}>Type this snippet exactly:</h3>
                  <div className="code-window" style={{ marginBottom: 18 }}><pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                    {target.split('').map((c, i) => (
                      <span key={i} style={{ color: i < typed.length ? (typed[i] === c ? '#34d399' : '#f43f5e') : '#94a3b8',
                        background: i === typed.length ? 'rgba(139,92,246,.35)' : 'transparent' }}>{c}</span>
                    ))}
                  </pre></div>
                  <textarea className="input mono" rows={3} value={typed} autoFocus
                    placeholder="Start typing here…" aria-label="Type the snippet"
                    onChange={(e) => {
                      setTyped(e.target.value);
                      if (e.target.value === target) {
                        const secs = (Date.now() - startRef.current) / 1000;
                        const pts = Math.max(200, Math.round(1200 - secs * 12));
                        finish(pts);
                      }
                    }} />
                  <p className="small muted mt-s">Progress: {Math.min(100, Math.round((typed.length / target.length) * 100))}% · Accuracy: {acc}%</p>
                </div>
              );
            })()}

            {slug === 'code-memory' && (
              <div>
                {memShow ? (
                  <div className="center">
                    <h3 style={{ fontSize: 21, marginBottom: 18 }}>Memorise this code:</h3>
                    <div className="code-window" style={{ textAlign: 'left', marginBottom: 22 }}><pre>{MEMORY[round].code}</pre></div>
                    <button className="btn btn-primary" onClick={() => setMemShow(false)}>I Remember It →</button>
                  </div>
                ) : (
                  <div>
                    <h3 style={{ fontSize: 22, marginBottom: 18 }}>{MEMORY[round].q}</h3>
                    {MEMORY[round].options.map((o, i) => (
                      <button key={i} className={`quiz-opt ${picked !== null && i === MEMORY[round].answer ? 'correct' : ''} ${picked === i && i !== MEMORY[round].answer ? 'wrong' : ''}`}
                        onClick={() => answer(i, MEMORY[round].answer)}>
                        <b className="mono" style={{ color: 'var(--cyan)', marginRight: 10 }}>{'ABCD'[i]}</b>{o}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {phase === 'done' && (
          <div className="center" style={{ padding: '26px 0' }}>
            <p style={{ fontSize: 52 }}>{score >= totalRounds * 120 ? '🏆'.replace('🏆', '★') : '◆'}</p>
            <h2 className="h-md mt-s">Game Complete</h2>
            <p className="stat-num mt-s" style={{ fontSize: 56 }}>{score} <span className="small muted">points</span></p>
            <p className="muted mt-s">+{Math.min(120, Math.round(score / 10))} XP earned{best !== undefined && score > best ? ' · New personal best!' : ''}</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={start}>Play Again</button>
              <Link href="/arena" className="btn btn-ghost">All Games</Link>
              <Link href="/leaderboard" className="btn btn-ghost">Leaderboard</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
