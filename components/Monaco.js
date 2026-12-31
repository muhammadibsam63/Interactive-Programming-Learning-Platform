'use client';
// Locally bundled Monaco (no CDN dependency) with textarea fallback.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Editor = dynamic(async () => {
  if (typeof window !== 'undefined' && !window.MonacoEnvironment) {
    window.MonacoEnvironment = {
      getWorker(_, label) {
        if (label === 'json') return new Worker(new URL('monaco-editor/language/json/json.worker.js', import.meta.url), { type: 'module' });
        if (label === 'css' || label === 'scss' || label === 'less') return new Worker(new URL('monaco-editor/language/css/css.worker.js', import.meta.url), { type: 'module' });
        if (label === 'html' || label === 'handlebars' || label === 'razor') return new Worker(new URL('monaco-editor/language/html/html.worker.js', import.meta.url), { type: 'module' });
        if (label === 'typescript' || label === 'javascript') return new Worker(new URL('monaco-editor/language/typescript/ts.worker.js', import.meta.url), { type: 'module' });
        return new Worker(new URL('monaco-editor/editor/editor.worker.js', import.meta.url), { type: 'module' });
      },
    };
  }
  const monaco = await import('monaco-editor');
  const { loader } = await import('@monaco-editor/react');
  loader.config({ monaco });
  const mod = await import('@monaco-editor/react');
  return mod.default;
}, { ssr: false, loading: () => <div className="skeleton" style={{ height: '100%', minHeight: 320, borderRadius: 0 }} /> });

export default function Monaco(props) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      if (!document.querySelector('.monaco-editor')) setFailed(true);
    }, 12000);
    return () => clearTimeout(t);
  }, []);
  if (failed) {
    return (
      <textarea className="input mono" style={{ height: '100%', minHeight: 320, borderRadius: 0, border: 'none', resize: 'none', lineHeight: 1.7 }}
        value={props.value} onChange={(e) => props.onChange?.(e.target.value)} aria-label="Code editor (basic mode)" spellCheck={false} />
    );
  }
  return <Editor {...props} />;
}
