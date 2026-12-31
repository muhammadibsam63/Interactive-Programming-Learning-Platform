'use client';
// Locally bundled Monaco (no CDN dependency) with textarea fallback.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Editor = dynamic(async () => {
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
