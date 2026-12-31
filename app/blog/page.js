import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export const metadata = { title: 'Blog', description: 'Guides and insights for developers learning in the CODEVERSE.' };
export default function Blog() {
  const [first, ...rest] = blogPosts;
  return (<>
    <PageHead eyebrow="The Codeverse Journal" title={<>Signals from <span className="grad-text">the frontier</span></>}
      lead="Practical guides on learning, building and growing as a developer." />
    <section className="wrap" style={{ paddingBottom: 100 }}>
      <Reveal>
        <Link href={`/blog/${first.slug}`} className="glass card" style={{ display: 'block', padding: 'clamp(30px,5vw,54px)', marginBottom: 26,
          background: 'radial-gradient(600px 300px at 88% 0%,rgba(139,92,246,.3),transparent 62%),linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.012))' }}>
          <span className="chip purple">{first.category} · Featured</span>
          <h2 className="h-md mt-m" style={{ maxWidth: 720 }}>{first.title}</h2>
          <p className="lead mt-s">{first.excerpt}</p>
          <p className="small muted mt-m">{first.date} · {first.minutes} min read →</p>
        </Link>
      </Reveal>
      <div className="grid g3">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.07}>
            <Link href={`/blog/${p.slug}`} className="glass card" style={{ display: 'block', height: '100%' }}>
              <span className="chip cyan">{p.category}</span>
              <h3 style={{ fontSize: 21, marginTop: 16 }}>{p.title}</h3>
              <p className="muted small mt-s">{p.excerpt}</p>
              <p className="small muted" style={{ marginTop: 18 }}>{p.date} · {p.minutes} min read</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  </>);
}
