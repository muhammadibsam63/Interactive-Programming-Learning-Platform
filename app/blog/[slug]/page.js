import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, postBySlug } from '@/lib/data';
export function generateStaticParams() { return blogPosts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const p = postBySlug((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}
export default async function Post({ params }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const more = blogPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <article className="wrap" style={{ paddingTop: 170, paddingBottom: 100, maxWidth: 820 }}>
      <Link href="/blog" className="small" style={{ color: 'var(--cyan)', fontWeight: 600 }}>← All articles</Link>
      <p className="mt-m"><span className="chip purple">{p.category}</span></p>
      <h1 className="h-lg mt-s">{p.title}</h1>
      <p className="muted mt-s">{p.date} · {p.minutes} min read · CODEVERSE X Journal</p>
      <div className="prose mt-l">
        <p style={{ fontSize: 19, color: '#e2e8f0' }}>{p.excerpt}</p>
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
      <div className="glass card mt-l center" style={{ padding: 40 }}>
        <h3 className="h-md">Put it into practice</h3>
        <p className="muted mt-s">Reading is step one. Building is where it sticks.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 22, flexWrap: 'wrap' }}>
          <Link href="/courses" className="btn btn-primary">Browse Courses</Link>
          <Link href="/code-lab" className="btn btn-ghost">Open Code Lab</Link>
        </div>
      </div>
      <h3 className="h-md mt-l" style={{ marginBottom: 20 }}>Keep reading</h3>
      <div className="grid g3">
        {more.map((m) => (
          <Link key={m.slug} href={`/blog/${m.slug}`} className="glass card">
            <span className="chip cyan">{m.category}</span>
            <h4 style={{ fontSize: 17, marginTop: 13 }}>{m.title}</h4>
          </Link>
        ))}
      </div>
    </article>
  );
}
