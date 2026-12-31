'use client';
import { useEffect, useRef, useState } from 'react';
import { PageHead } from '@/components/Cards';
import { update, awardXP, toast } from '@/lib/store';

const SIMS = [
  {
    id: 'event-loop', name: 'Event Loop', world: 'JavaScript World', color: '#eab308',
    code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');`,
    steps: [
      { title: 'Call stack: console.log(\'A\')', explain: 'Synchronous code runs first, top to bottom, on the single call stack.', boxes: [['Call Stack', "console.log('A')", 'hot'], ['Microtask Queue', 'empty', ''], ['Task Queue', 'empty', ''], ['Output', 'A', 'done']] },
      { title: 'setTimeout registers a timer', explain: 'The timer is handed to the browser. Even with 0ms, its callback must wait in the task queue.', boxes: [['Call Stack', 'setTimeout(...)', 'hot'], ['Microtask Queue', 'empty', ''], ['Task Queue', "→ console.log('B')", ''], ['Output', 'A', 'done']] },
      { title: 'Promise.then queues a microtask', explain: 'Promise callbacks go to the microtask queue, which has priority over timers.', boxes: [['Call Stack', 'Promise.then(...)', 'hot'], ['Microtask Queue', "→ console.log('C')", ''], ['Task Queue', "→ console.log('B')", ''], ['Output', 'A', 'done']] },
      { title: 'console.log(\'D\') runs', explain: 'Still synchronous — D prints before any queued callback gets a chance.', boxes: [['Call Stack', "console.log('D')", 'hot'], ['Microtask Queue', "→ console.log('C')", ''], ['Task Queue', "→ console.log('B')", ''], ['Output', 'A, D', 'done']] },
      { title: 'Stack empty → microtasks drain', explain: 'The event loop empties the microtask queue first: C prints before the timer callback.', boxes: [['Call Stack', "console.log('C')", 'hot'], ['Microtask Queue', 'empty', ''], ['Task Queue', "→ console.log('B')", ''], ['Output', 'A, D, C', 'done']] },
      { title: 'Next macrotask: timer fires', explain: 'Only now does the setTimeout callback run. Final order: A, D, C, B — every time.', boxes: [['Call Stack', "console.log('B')", 'hot'], ['Microtask Queue', 'empty', ''], ['Task Queue', 'empty', ''], ['Output', 'A, D, C, B ✓', 'done']] },
    ],
  },
  {
    id: 'call-stack', name: 'Call Stack & Functions', world: 'JavaScript World', color: '#f59e0b',
    code: `function greet(name) {
  return 'Hello ' + shout(name);
}
function shout(text) {
  return text.toUpperCase() + '!';
}
console.log(greet('ibsam'));`,
    steps: [
      { title: 'greet(\'ibsam\') is pushed', explain: 'Calling a function pushes a frame onto the stack with its own local variables.', boxes: [['Stack (top →)', "greet(name='ibsam')", 'hot'], ['Waiting', 'console.log(...)', ''], ['Output', '—', '']] },
      { title: 'greet calls shout(name)', explain: 'greet pauses mid-line. shout gets its own frame on top and runs first.', boxes: [['Stack (top →)', "shout(text='ibsam')", 'hot'], ['Paused below', "greet(name='ibsam')", ''], ['Output', '—', '']] },
      { title: 'shout returns "IBSAM!"', explain: 'The return value travels back to exactly where greet paused. shout\'s frame is popped and destroyed.', boxes: [['Stack (top →)', "greet(name='ibsam')", 'hot'], ['Returned', '"IBSAM!"', 'done'], ['Output', '—', '']] },
      { title: 'greet returns, log prints', explain: 'greet builds "Hello IBSAM!" and returns it. Stack empties. Deep recursion = tall stack = stack overflow.', boxes: [['Stack (top →)', 'empty', 'done'], ['Returned', '"Hello IBSAM!"', 'done'], ['Output', 'Hello IBSAM! ✓', 'done']] },
    ],
  },
  {
    id: 'closures', name: 'Closures & Scope', world: 'JavaScript World', color: '#a855f7',
    code: `function counter() {
  let count = 0;
  return () => ++count;
}
const next = counter();
next(); next();`,
    steps: [
      { title: 'counter() creates count = 0', explain: 'A local variable is born inside counter\'s scope. Normally it would die when counter returns.', boxes: [['counter scope', 'count = 0', 'hot'], ['Returned function', '() => ++count', ''], ['Output', '—', '']] },
      { title: 'Inner function captures count', explain: 'The arrow function closes over count — it keeps a live reference, like a backpack.', boxes: [['Captured (closure)', 'count = 0', 'hot'], ['next', 'function with backpack', ''], ['Output', '—', '']] },
      { title: 'counter() finished, count survives', explain: 'The outer frame is gone, but the closure keeps count alive in memory (the heap).', boxes: [['Captured (closure)', 'count = 0', 'hot'], ['next', 'ready', ''], ['Output', '—', '']] },
      { title: 'next() → 1, next() → 2', explain: 'Each call mutates the same captured variable. A second counter() would get its own private count.', boxes: [['Captured (closure)', 'count = 2', 'done'], ['next', 'called twice', ''], ['Output', '1, then 2 ✓', 'done']] },
    ],
  },
  {
    id: 'react-state', name: 'React State & Rendering', world: 'React Dimension', color: '#22d3ee',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count}
    </button>
  );
}`,
    steps: [
      { title: 'First render: count = 0', explain: 'React calls Counter(), useState returns the initial value 0, and the button shows "Clicked 0".', boxes: [['State', 'count = 0', 'hot'], ['UI', 'Clicked 0', ''], ['Render #', '1', '']] },
      { title: 'User clicks → setCount(1)', explain: 'The handler runs with the count from this render (0) and asks React to update state to 1.', boxes: [['State', 'count: 0 → 1 (queued)', 'hot'], ['UI', 'Clicked 0', ''], ['Render #', '1', '']] },
      { title: 'React re-renders Counter()', explain: 'The whole function runs again. useState now returns 1. React compares the new UI tree with the old one.', boxes: [['State', 'count = 1', 'hot'], ['UI', 'diffing…', ''], ['Render #', '2', '']] },
      { title: 'Only the changed text updates', explain: 'React patches just the text node "Clicked 1" in the real DOM. State drives UI — you never touch the DOM directly.', boxes: [['State', 'count = 1', 'done'], ['UI', 'Clicked 1 ✓', 'done'], ['Render #', '2', '']] },
    ],
  },
  {
    id: 'http', name: 'HTTP Request Lifecycle', world: 'Backend Universe', color: '#3b82f6',
    code: `const res = await fetch('/api/courses');
const courses = await res.json();`,
    steps: [
      { title: 'Browser sends GET /api/courses', explain: 'fetch() creates an HTTP request with method, URL, headers (cookies, accept) and no body for GET.', boxes: [['Client', 'GET /api/courses →', 'hot'], ['Server', 'waiting', ''], ['Database', '—', '']] },
      { title: 'Server routes & middleware', explain: 'The request passes middleware: logging, auth check, validation — then reaches the route handler.', boxes: [['Client', 'awaiting…', ''], ['Server', 'auth ✓ → handler', 'hot'], ['Database', '—', '']] },
      { title: 'Handler queries the database', explain: 'The handler asks MongoDB for published courses. Indexes make this lookup fast even with millions of rows.', boxes: [['Client', 'awaiting…', ''], ['Server', 'querying…', ''], ['Database', 'find({ published: true })', 'hot']] },
      { title: 'JSON response returns', explain: 'Server replies 200 OK with a JSON body. res.json() parses it; your UI renders — always handle loading and error states too.', boxes: [['Client', 'courses = [...] ✓', 'done'], ['Server', '200 OK', 'done'], ['Database', 'done', 'done']] },
    ],
  },
  {
    id: 'promises', name: 'Promises & Async/Await', world: 'JavaScript World', color: '#8b5cf6',
    code: `async function loadUser() {
  const res = await fetch('/api/me');
  const user = await res.json();
  return user.name;
}`,
    steps: [
      { title: 'loadUser() returns a Promise instantly', explain: 'Async functions always return a Promise immediately — the caller never blocks.', boxes: [['Promise state', 'pending', 'hot'], ['Function', 'running…', ''], ['Caller', 'continues freely', '']] },
      { title: 'await pauses only this function', explain: 'At await, loadUser suspends and control returns to the event loop. The page stays responsive.', boxes: [['Promise state', 'pending', ''], ['Function', 'paused at await ⏸', 'hot'], ['Network', 'fetch in flight…', '']] },
      { title: 'Response arrives → resume', explain: 'The continuation is queued as a microtask and loadUser resumes exactly where it paused.', boxes: [['Promise state', 'pending', ''], ['Function', 'resumed ▶ res received', 'hot'], ['Network', 'done', 'done']] },
      { title: 'return fulfills the Promise', explain: 'Returning a value fulfills the promise with it. Throwing would reject it — wrap in try/catch.', boxes: [['Promise state', 'fulfilled: "Ibsam" ✓', 'done'], ['Function', 'finished', 'done'], ['Caller', '.then(name => …)', '']] },
    ],
  },
];

export default function Simulations() {
  const [simId, setSimId] = useState(SIMS[0].id);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const sim = SIMS.find((s) => s.id === simId);
  const timer = useRef(null);

  useEffect(() => { setStep(0); setPlaying(false); }, [simId]);
  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= sim.steps.length - 1) { setPlaying(false); return s; }
        return s + 1;
      });
    }, 2400 / speed);
    return () => clearInterval(timer.current);
  }, [playing, speed, sim]);

  const finish = () => {
    update((s) => { if (awardXP(s, 20, `Simulation: ${sim.name}`, `sim:${sim.id}`)) toast(`Simulation complete. +20 XP`); });
  };
  const cur = sim.steps[step];

  return (
    <>
      <PageHead eyebrow="Interactive Simulations" title={<>See code <span className="grad-text">think</span></>}
        lead="Step through the invisible machinery of programming — every animation is synced to the real execution state, not decoration." />
      <section className="wrap" style={{ paddingBottom: 100 }}>
        <div className="tabs" style={{ marginBottom: 28 }}>
          {SIMS.map((s) => (
            <button key={s.id} className={`tab ${simId === s.id ? 'active' : ''}`} onClick={() => setSimId(s.id)}>{s.name}</button>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1.15fr', gap: 24, alignItems: 'start' }}>
          <div>
            <div className="code-window">
              <div className="bar"><i style={{ background: '#f43f5e' }} /><i style={{ background: '#f59e0b' }} /><i style={{ background: '#34d399' }} />
                <span className="mono small muted" style={{ marginLeft: 8 }}>{sim.name} · {sim.world}</span></div>
              <pre>{sim.code}</pre>
            </div>
            <div className="glass" style={{ padding: 24, borderRadius: 18, marginTop: 18 }}>
              <p className="mono small" style={{ color: sim.color, letterSpacing: '.18em' }}>STEP {step + 1} / {sim.steps.length}</p>
              <h3 style={{ fontSize: 21, marginTop: 8 }}>{cur.title}</h3>
              <p className="muted mt-s">{cur.explain}</p>
              <div className="progress mt-m"><i style={{ width: `${((step + 1) / sim.steps.length) * 100}%` }} /></div>
            </div>
          </div>
          <div>
            <div className="glass sim-stage" style={{ borderRadius: 20 }}>
              {cur.boxes.map(([label, value, cls]) => (
                <div key={label}>
                  <p className="mono small" style={{ color: 'var(--dim)', letterSpacing: '.16em', marginBottom: 7 }}>{label.toUpperCase()}</p>
                  <div className={`sim-box ${cls}`}>{value}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap', alignItems: 'center' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => { setStep(0); setPlaying(false); }}>↺ Restart</button>
              <button className="btn btn-ghost btn-sm" disabled={step === 0} onClick={() => setStep(step - 1)}>← Step Back</button>
              <button className="btn btn-primary btn-sm" onClick={() => {
                if (step >= sim.steps.length - 1) { setStep(0); setPlaying(true); }
                else setPlaying(!playing);
              }}>{playing ? '⏸ Pause' : '▶ Play'}</button>
              <button className="btn btn-ghost btn-sm" disabled={step >= sim.steps.length - 1}
                onClick={() => { const n = step + 1; setStep(n); if (n === sim.steps.length - 1) finish(); }}>Step Forward →</button>
              <select className="input" style={{ width: 110, padding: '9px 12px' }} value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Playback speed">
                <option value={0.5}>0.5×</option><option value={1}>1×</option><option value={2}>2×</option>
              </select>
              {step === sim.steps.length - 1 && <span className="chip green">✓ Complete · +20 XP</span>}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:880px){section .grid{grid-template-columns:1fr!important}}`}</style>
      </section>
    </>
  );
}
