'use client';
import Link from 'next/link';
import { useState } from 'react';
import { faqs } from '@/lib/data';
import { PageHead } from '@/components/Cards';
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (<>
    <PageHead eyebrow="FAQ" title={<>Questions from <span className="grad-text">new explorers</span></>} />
    <section className="wrap" style={{ paddingBottom: 100, maxWidth: 860 }}>
      {faqs.map((f, i) => (
        <div key={i} className="accordion">
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span><span style={{ color: 'var(--cyan)', transform: open === i ? 'rotate(45deg)' : 'none', transition: '.3s', fontSize: 22, lineHeight: 1 }}>+</span>
          </button>
          {open === i && <div className="body">{f.a}</div>}
        </div>
      ))}
      <p className="muted mt-l">Still curious? <Link href="/contact" style={{ color: 'var(--cyan)', fontWeight: 600 }}>Ask us anything</Link> or try the <Link href="/ai-mentor" style={{ color: 'var(--cyan)', fontWeight: 600 }}>AI Mentor</Link>.</p>
    </section>
  </>);
}
