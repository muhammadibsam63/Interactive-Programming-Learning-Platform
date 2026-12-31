'use client';
import { toast } from '@/lib/store';

function inline(text, key) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <b key={i}>{p.slice(2, -2)}</b>;
    if (p.startsWith('`') && p.endsWith('`')) return <code key={i} style={{ background: 'rgba(139,92,246,.18)', padding: '1px 7px', borderRadius: 6, color: '#c4b5fd' }}>{p.slice(1, -1)}</code>;
    return <span key={i}>{p}</span>;
  });
}
export default function Markdown({ text }) {
  const blocks = String(text || '').split(/```(\w*)\n?([\s\S]*?)```/g);
  const out = [];
  for (let i = 0; i < blocks.length; i += 3) {
    const prose = blocks[i];
    if (prose?.trim()) {
      prose.split(/\n{2,}/).forEach((para, j) => {
        const lines = para.split('\n').filter(Boolean);
        const isList = lines.every((l) => /^\s*([-*]|\d+\.)\s/.test(l));
        if (isList && lines.length) {
          out.push(<ul key={`${i}-${j}`} style={{ margin: '8px 0 8px 20px' }}>
            {lines.map((l, k) => <li key={k} style={{ marginBottom: 5 }}>{inline(l.replace(/^\s*([-*]|\d+\.)\s/, ''))}</li>)}
          </ul>);
        } else if (lines.length) {
          out.push(<p key={`${i}-${j}`} style={{ marginBottom: 10 }}>{lines.map((l, k) => <span key={k}>{inline(l)}{k < lines.length - 1 && <br />}</span>)}</p>);
        }
      });
    }
    const code = blocks[i + 2];
    if (code !== undefined) {
      out.push(
        <div key={`c${i}`} style={{ position: 'relative' }}>
          <button className="small" style={{ position: 'absolute', top: 9, right: 12, color: 'var(--cyan)', fontWeight: 700, zIndex: 2 }}
            onClick={() => { navigator.clipboard?.writeText(code.trim()); toast('Code copied.'); }}>Copy</button>
          <pre>{code.replace(/\n$/, '')}</pre>
        </div>
      );
    }
  }
  return <div>{out}</div>;
}
