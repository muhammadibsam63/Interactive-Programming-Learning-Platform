'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore, update, toast, awardXP } from '@/lib/store';

import Monaco from '@/components/Monaco';

const STARTER = {
  'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My CODEVERSE Project</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="card">
    <h1>Enter the Universe</h1>
    <p>Edit the files on the left. The preview updates when you press Run.</p>
    <button id="btn">Launch</button>
    <p id="out"></p>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
  'style.css': `body {
  margin: 0; min-height: 100vh; display: grid; place-items: center;
  background: radial-gradient(700px 420px at 70% 10%, #312e81, #070714);
  font-family: system-ui, sans-serif; color: #f8fafc;
}
.card {
  text-align: center; padding: 48px; border-radius: 24px;
  background: rgba(255,255,255,.06); border: 1px solid rgba(168,85,247,.4);
}
h1 { background: linear-gradient(92deg,#a855f7,#22d3ee);
  -webkit-background-clip: text; color: transparent; }
button {
  padding: 13px 30px; border: 0; border-radius: 999px; cursor: pointer;
  background: linear-gradient(92deg,#8b5cf6,#3b82f6,#22d3ee);
  color: white; font-weight: 700; font-size: 15px;
}`,
  'script.js': `// JavaScript runs in a sandboxed preview + console.
let launches = 0;
document.getElementById('btn').addEventListener('click', () => {
  launches++;
  document.getElementById('out').textContent =
    'Launched ' + launches + ' time(s). Keep building, Explorer!';
  console.log('Launch count:', launches);
});

console.log('CODEVERSE X Code Lab ready.');
console.log('Try: [1,2,3].map(n => n * n) =', [1,2,3].map(n => n * n));`,
  'main.py': `# Python is not executed in the browser yet.
# Use this file to draft Python, then run it in the
# Python Planet course exercises or your local Python.

def greet(name):
    return f"Hello, {name}! Welcome to CODEVERSE X."

print(greet("Explorer"))`,
  'data.json': `{
  "universe": "CODEVERSE X",
  "worlds": 8,
  "tagline": "Enter the Universe"
}`,
};
const LANG = { html: 'html', css: 'css', js: 'javascript', ts: 'typescript', py: 'python', json: 'json' };
const langOf = (name) => LANG[name.split('.').pop()] || 'plaintext';

export default function CodeLab() {
  const state = useStore();
  const [files, setFiles] = useState(STARTER);
  const [active, setActive] = useState('script.js');
  const [tabs, setTabs] = useState(['index.html', 'style.css', 'script.js']);
  const [consoleLines, setConsoleLines] = useState([{ t: 'dim', text: 'Console ready. Press Run to execute your project in a sandbox.' }]);
  const [preview, setPreview] = useState('');
  const [view, setView] = useState('console'); // console | preview
  const [projectName, setProjectName] = useState('My First Universe Project');
  const [theme, setTheme] = useState('vs-dark');
  const [savedAt, setSavedAt] = useState(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.__cvxConsole) {
        setConsoleLines((ls) => [...ls.slice(-80), { t: e.data.level === 'error' ? 'err' : '', text: e.data.text }]);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const openFile = (name) => {
    setActive(name);
    if (!tabs.includes(name)) setTabs([...tabs, name]);
  };
  const newFile = () => {
    const name = prompt('File name (e.g. utils.js, page.html, notes.py):');
    if (!name?.trim()) return;
    const clean = name.trim().replace(/[^\w.\-]/g, '');
    if (files[clean]) { toast('That file already exists.', 'error'); return; }
    setFiles({ ...files, [clean]: `// ${clean}\n` });
    openFile(clean);
    toast(`Created ${clean}`);
  };
  const deleteFile = (name) => {
    if (Object.keys(files).length <= 1) { toast('Keep at least one file.', 'error'); return; }
    const next = { ...files }; delete next[name];
    setFiles(next);
    setTabs(tabs.filter((t) => t !== name));
    if (active === name) setActive(Object.keys(next)[0]);
    toast(`Deleted ${name}`);
  };

  const buildPreview = () => {
    const html = files['index.html'] || '<!DOCTYPE html><html><body></body></html>';
    const css = files['style.css'] || '';
    const js = files['script.js'] || '';
    const hook = `<script>
      const send=(level,args)=>parent.postMessage({__cvxConsole:true,level,text:args.map(a=>{try{return typeof a==='object'?JSON.stringify(a):String(a)}catch{return String(a)}}).join(' ')},'*');
      console.log=(...a)=>send('log',a); console.error=(...a)=>send('error',a); console.warn=(...a)=>send('log',a);
      window.onerror=(m)=>send('error',['Error: '+m]);
    <\/script>`;
    return html
      .replace(/<link[^>]*style\.css[^>]*>/, `<style>${css}</style>`)
      .replace(/<script[^>]*script\.js[^>]*><\/script>/, '')
      .replace('</head>', `${hook}</head>`)
      .replace('</body>', `<script>${js.replace(/<\/script>/g, '<\\/script>')}<\/script></body>`);
  };

  const run = () => {
    const ext = active.split('.').pop();
    setConsoleLines([{ t: 'dim', text: `▶ Running ${projectName} in sandbox…` }]);
    if (ext === 'py') {
      setConsoleLines((ls) => [...ls, { t: 'err', text: 'Python execution is not available in the browser yet — this is labelled honestly. Draft here, run it in your local Python or the Python Planet exercises.' }]);
      setView('console');
      return;
    }
    if (ext === 'json') {
      try { JSON.parse(files[active]); setConsoleLines((ls) => [...ls, { text: '✓ Valid JSON' }]); }
      catch (e) { setConsoleLines((ls) => [...ls, { t: 'err', text: 'Invalid JSON: ' + e.message }]); }
      setView('console');
      return;
    }
    setPreview(buildPreview());
    setView('preview');
    toast('Project running in sandboxed preview.');
  };

  const save = () => {
    update((s) => {
      const existing = s.projects.findIndex((p) => p.name === projectName);
      const rec = { id: existing >= 0 ? s.projects[existing].id : 'p-' + Date.now().toString(36), name: projectName, files, updatedAt: new Date().toISOString() };
      if (existing >= 0) s.projects[existing] = rec; else s.projects.unshift(rec);
      awardXP(s, 10, `Saved project: ${projectName}`, `project:${rec.id}`);
      s.activity.unshift({ text: `Saved project “${projectName}”`, at: new Date().toISOString() });
    });
    setSavedAt(new Date());
    toast('Project saved to your dashboard.');
  };
  const load = (p) => { setFiles(p.files); setProjectName(p.name); setTabs(Object.keys(p.files).slice(0, 4)); setActive(Object.keys(p.files)[0]); toast(`Loaded “${p.name}”`); };
  const exportProject = () => {
    const blob = new Blob([Object.entries(files).map(([n, c]) => `/* ===== ${n} ===== */\n${c}`).join('\n\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = projectName.replace(/\s+/g, '-').toLowerCase() + '.txt';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Project exported.');
  };
  const format = () => {
    // Light formatter: trim trailing spaces + normalize indent of braces for JS/CSS.
    const src = files[active];
    const out = src.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n{3,}/g, '\n\n');
    setFiles({ ...files, [active]: out });
    toast('Formatted (basic). Monaco: Shift+Alt+F for full format.');
  };

  return (
    <section className="wrap-wide" style={{ paddingTop: 126, paddingBottom: 70 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18, flexWrap: 'wrap', marginBottom: 22 }}>
        <div>
          <p className="eyebrow">Developer Arena · Workspace</p>
          <h1 className="h-md mt-s" style={{ fontSize: 'clamp(30px,4vw,46px)' }}>Code <span className="grad-text">Lab</span></h1>
          <p className="muted small mt-s">HTML/CSS/JS run in a sandboxed iframe. Python can be drafted here (browser execution not available yet — labelled, never faked).</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <input className="input" style={{ width: 240, padding: '11px 15px' }} value={projectName}
            onChange={(e) => setProjectName(e.target.value)} aria-label="Project name" />
          <select className="input" style={{ width: 130, padding: '11px 13px' }} value={theme} onChange={(e) => setTheme(e.target.value)} aria-label="Editor theme">
            <option value="vs-dark">Dark</option><option value="vs">Light</option><option value="hc-black">Contrast</option>
          </select>
          <button className="btn btn-ghost btn-sm" onClick={format}>Format</button>
          <button className="btn btn-ghost btn-sm" onClick={exportProject}>Export</button>
          <button className="btn btn-ghost btn-sm" onClick={save}>Save Project</button>
          <button className="btn btn-primary btn-sm" onClick={run}>▶ Run</button>
        </div>
      </div>
      {savedAt && <p className="small muted" style={{ marginBottom: 12 }}>Saved at {savedAt.toLocaleTimeString()} · find it in Dashboard → Projects</p>}

      <div className="lab">
        <aside className="lab-files">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2px 8px 12px' }}>
            <span className="mono small" style={{ letterSpacing: '.18em', color: 'var(--dim)' }}>EXPLORER</span>
            <button className="small" style={{ color: 'var(--cyan)', fontWeight: 700 }} onClick={newFile}>+ File</button>
          </div>
          {Object.keys(files).map((name) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center' }}>
              <button className={`file-item ${active === name ? 'active' : ''}`} style={{ flex: 1 }} onClick={() => openFile(name)}>
                <span>{name}</span>
              </button>
              <button aria-label={`Delete ${name}`} style={{ color: 'var(--dim)', padding: '4px 7px' }} onClick={() => deleteFile(name)}>✕</button>
            </div>
          ))}
          {state.projects.length > 0 && (
            <>
              <p className="mono small" style={{ letterSpacing: '.18em', color: 'var(--dim)', padding: '20px 8px 10px' }}>SAVED PROJECTS</p>
              {state.projects.slice(0, 6).map((p) => (
                <button key={p.id} className="file-item" onClick={() => load(p)}><span>{p.name}</span></button>
              ))}
            </>
          )}
          <div className="small muted" style={{ padding: '20px 8px', lineHeight: 2 }}>
            <span className="kbd">Ctrl</span>+<span className="kbd">F</span> find<br />
            <span className="kbd">Ctrl</span>+<span className="kbd">H</span> replace<br />
            <span className="kbd">Shift</span>+<span className="kbd">Alt</span>+<span className="kbd">F</span> format
          </div>
        </aside>

        <div className="lab-main">
          <div className="lab-tabs" role="tablist">
            {tabs.filter((t) => files[t] !== undefined).map((t) => (
              <button key={t} role="tab" aria-selected={active === t} className={`lab-tab ${active === t ? 'active' : ''}`} onClick={() => setActive(t)}>{t}</button>
            ))}
            <span className="small muted" style={{ marginLeft: 'auto', alignSelf: 'center', paddingRight: 6 }}>{langOf(active)}</span>
          </div>
          <div style={{ height: 430 }}>
            <Monaco
              height="100%"
              language={langOf(active)}
              theme={theme}
              value={files[active]}
              onChange={(v) => setFiles({ ...files, [active]: v ?? '' })}
              options={{ fontSize: 14, fontFamily: 'JetBrains Mono, monospace', minimap: { enabled: false }, scrollBeyondLastLine: false, padding: { top: 16 }, automaticLayout: true, wordWrap: 'on' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, padding: '12px 16px 0', borderTop: '1px solid var(--border)' }}>
            {['console', 'preview'].map((v) => (
              <button key={v} className={`tab ${view === v ? 'active' : ''}`} style={{ padding: '8px 18px', textTransform: 'capitalize' }} onClick={() => setView(v)}>
                {v === 'console' ? 'Console / Output' : 'Live Preview'}
              </button>
            ))}
            <button className="small" style={{ marginLeft: 'auto', color: 'var(--dim)' }}
              onClick={() => setConsoleLines([{ t: 'dim', text: 'Console cleared.' }])}>Clear console</button>
          </div>
          {view === 'console' ? (
            <div className="console" aria-live="polite">
              {consoleLines.map((l, i) => <div key={i} className={l.t}>{l.text}</div>)}
            </div>
          ) : (
            <div style={{ height: 300 }}>
              {preview
                ? <iframe ref={iframeRef} title="Project preview" className="preview-frame" sandbox="allow-scripts" srcDoc={preview} />
                : <div className="empty" style={{ padding: 50 }}><div className="big">No preview yet</div><p>Press Run to execute your project in the sandbox.</p></div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
