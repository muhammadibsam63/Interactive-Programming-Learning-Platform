'use client';
import { apiFetch } from '@/lib/api';
import { useEffect, useRef, useState } from 'react';
import { MODES } from '@/lib/tutor';
import { useStore, update, toast } from '@/lib/store';
import Markdown from '@/components/Markdown';

const SUGGESTIONS = {
  teach: ['Explain closures with an example', 'How does the event loop work?', 'Jan, React state samjhao'],
  explain: ['Explain what async/await really does', 'What does this error mean: cannot read properties of undefined?'],
  debug: ['My fetch returns undefined — how do I debug it?', 'Why is my React component re-rendering forever?'],
  review: ['Review this: const total = items.map(i => i.price).reduce((a,b) => a+b)', 'What makes code readable?'],
  challenge: ['Give me a JavaScript challenge', 'Challenge me on array methods'],
  project: ['Suggest a portfolio project for my level', 'How do I plan a full-stack app?'],
  interview: ['Ask me a JavaScript interview question', 'How do I prepare for frontend interviews?'],
};

export default function AiMentor() {
  const state = useStore();
  const [mode, setMode] = useState('teach');
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [aiMode, setAiMode] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [localMsgs, setLocalMsgs] = useState([]);
  const scrollRef = useRef(null);

  const convo = state.conversations.find((c) => c.id === activeId);
  const messages = convo ? convo.messages : localMsgs;

  useEffect(() => { apiFetch('/api/ai').then((r) => r.json()).then((d) => setAiMode(d.mode)).catch(() => setAiMode('basic')); }, []);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy]);

  const persist = (msgs, titleSeed) => {
    if (activeId) {
      update((s) => { const c = s.conversations.find((x) => x.id === activeId); if (c) c.messages = msgs; });
    } else {
      const id = 'c-' + Date.now().toString(36);
      update((s) => {
        s.conversations.unshift({ id, title: (titleSeed || 'New conversation').slice(0, 46), mode, messages: msgs, at: new Date().toISOString() });
        s.conversations = s.conversations.slice(0, 30);
      });
      setActiveId(id);
    }
  };

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput('');
    const withUser = [...messages, { role: 'user', content: q }];
    if (!activeId) setLocalMsgs(withUser); else persist(withUser, q);
    setBusy(true);
    try {
      const res = await apiFetch('/api/ai', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, mode, history: messages.slice(-8) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Mentor unavailable.');
      if (data.mode) setAiMode(data.mode === 'ai' ? 'ai' : 'basic');
      const final = [...withUser, { role: 'assistant', content: data.reply, note: data.note }];
      if (!activeId && !state.conversations.length) { persist(final, q); setLocalMsgs([]); }
      else if (!activeId) { persist(final, q); setLocalMsgs([]); }
      else persist(final, q);
    } catch (e) {
      toast(e.message, 'error');
      const final = [...withUser, { role: 'assistant', content: `I could not answer that just now (${e.message}). Please try again.` }];
      persist(final, q); setLocalMsgs([]);
    }
    setBusy(false);
  }

  const newChat = () => { setActiveId(null); setLocalMsgs([]); };
  const deleteChat = (id) => {
    update((s) => { s.conversations = s.conversations.filter((c) => c.id !== id); });
    if (activeId === id) newChat();
    toast('Conversation deleted.');
  };

  return (
    <section className="wrap-wide" style={{ paddingTop: 126, paddingBottom: 70 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18, flexWrap: 'wrap', marginBottom: 24 }}>
        <div>
          <p className="eyebrow">AI Laboratory</p>
          <h1 className="h-md mt-s" style={{ fontSize: 'clamp(30px,4vw,46px)' }}>AI Coding <span className="grad-text">Mentor</span></h1>
        </div>
        <span className={`chip ${aiMode === 'ai' ? 'green' : 'amber'}`} style={{ padding: '9px 16px' }}>
          {aiMode === null ? 'Checking AI status…' : aiMode === 'ai' ? '● Full AI mode (OpenRouter connected)' : '● Basic mode — connect OPENROUTER_API_KEY for full AI'}
        </span>
      </div>

      <div className="tabs" style={{ marginBottom: 22 }}>
        {MODES.map((m) => (
          <button key={m.id} className={`tab ${mode === m.id ? 'active' : ''}`} title={m.desc}
            onClick={() => { setMode(m.id); }}>{m.name}</button>
        ))}
      </div>

      <div className="chat-shell">
        <aside className="glass" style={{ padding: 18, borderRadius: 20 }}>
          <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={newChat}>+ New Conversation</button>
          <p className="side-label" style={{ margin: '20px 4px 10px' }}>SAVED CONVERSATIONS</p>
          {state.conversations.length === 0
            ? <p className="small muted" style={{ padding: '0 4px' }}>Your conversations will be saved here automatically.</p>
            : state.conversations.map((c) => (
              <div key={c.id} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button className="lesson-link" style={{ flex: 1, minWidth: 0, background: activeId === c.id ? 'rgba(139,92,246,.16)' : undefined }}
                  onClick={() => { setActiveId(c.id); setLocalMsgs([]); }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</span>
                </button>
                <button aria-label="Delete conversation" style={{ color: 'var(--dim)', padding: 6 }} onClick={() => deleteChat(c.id)}>✕</button>
              </div>
            ))}
          <div className="glass" style={{ padding: 16, borderRadius: 14, marginTop: 20 }}>
            <b className="small">{MODES.find((m) => m.id === mode)?.name}</b>
            <p className="small muted mt-s">{MODES.find((m) => m.id === mode)?.desc}. Ask in English or Roman Urdu — I reply in your language.</p>
          </div>
        </aside>

        <div className="glass chat-main" style={{ borderRadius: 20 }}>
          <div className="chat-scroll" ref={scrollRef}>
            {messages.length === 0 && (
              <div className="center" style={{ margin: 'auto', maxWidth: 520 }}>
                <span className="icon-tile" style={{ '--c1': '#a855f7', '--c2': '#22d3ee', width: 68, height: 68, fontSize: 20, marginInline: 'auto' }}>AI</span>
                <h2 style={{ fontSize: 26, marginTop: 20 }}>Assalam-o-Alaikum, Explorer.</h2>
                <p className="muted mt-s">I am your coding mentor. Ask me to teach, explain, debug or challenge you — in English or Roman Urdu.</p>
                <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', justifyContent: 'center', marginTop: 24 }}>
                  {(SUGGESTIONS[mode] || []).map((s) => (
                    <button key={s} className="chip" style={{ padding: '10px 16px', cursor: 'pointer' }} onClick={() => send(s)}>{s}</button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'ai'}`}>
                {m.role === 'user' ? m.content : <Markdown text={m.content} />}
                {m.note && <p className="small" style={{ color: '#fcd34d', marginTop: 10 }}>{m.note}</p>}
              </div>
            ))}
            {busy && <div className="msg ai"><span className="typing"><i /><i /><i /></span></div>}
          </div>
          <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <textarea rows={2} value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about programming… (Enter to send)"
              aria-label="Message the AI mentor"
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} />
            <button className="btn btn-primary" disabled={busy || !input.trim()}>{busy ? <span className="spin" /> : 'Send →'}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
