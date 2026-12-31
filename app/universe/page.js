'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { worlds, courseBySlug } from '@/lib/data';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';

export default function Universe() {
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 350);
    }
  }, []);
  return (
    <>
      <PageHead eyebrow="The Universe Map" title={<>Eight worlds. <span className="grad-text">Choose your destination.</span></>}
        lead="Each world is a complete learning environment with its own courses, missions and identity. Start anywhere — your XP and progress travel with you." />
      <section className="wrap" style={{ paddingBottom: 100, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {worlds.map((w, i) => (
          <Reveal key={w.slug}>
            <article id={w.slug} className="glass card" style={{
              padding: 'clamp(26px,4vw,44px)', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 'clamp(22px,4vw,48px)',
              background: `radial-gradient(520px 300px at ${i % 2 ? '92%' : '4%'} 0%, ${w.color}26, transparent 62%),linear-gradient(160deg,rgba(255,255,255,.045),rgba(255,255,255,.012))`,
            }}>
              <div className="world-orb" style={{ '--c1': w.color, width: 110, height: 110 }} />
              <div>
                <p className="mono small" style={{ color: w.color, letterSpacing: '.22em' }}>WORLD 0{i + 1}</p>
                <h2 className="h-md" style={{ marginTop: 6 }}>{w.name}</h2>
                <p className="muted mt-s" style={{ maxWidth: 720 }}>{w.description}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 18 }}>
                  {w.skills.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                  {w.courseSlugs.map((slug) => {
                    const c = courseBySlug(slug);
                    return c ? <Link key={slug} href={`/courses/${slug}`} className="btn btn-ghost btn-sm">{c.icon} · {c.title} →</Link> : null;
                  })}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
