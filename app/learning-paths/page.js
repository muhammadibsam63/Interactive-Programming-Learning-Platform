import Link from 'next/link';
import { paths, courseBySlug, lessonsOf } from '@/lib/data';
import { PageHead } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
export const metadata = { title: 'Learning Paths', description: 'Guided routes from beginner to job-ready developer.' };
export default function Paths() {
  return (<>
    <PageHead eyebrow="Learning Paths" title={<>Guided routes to <span className="grad-text">job-ready</span></>}
      lead="Not sure what to learn next? Follow a path — courses in the right order, with missions and projects along the way." />
    <section className="wrap" style={{ paddingBottom: 100, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {paths.map((p, i) => {
        const cs = p.courseSlugs.map(courseBySlug).filter(Boolean);
        const lessons = cs.reduce((n, c) => n + lessonsOf(c).length, 0);
        return (
          <Reveal key={p.slug}>
            <article className="glass card" style={{ padding: 'clamp(26px,4vw,44px)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <div style={{ maxWidth: 640 }}>
                  <p className="mono small" style={{ color: 'var(--cyan)', letterSpacing: '.2em' }}>PATH 0{i + 1} · {p.level.toUpperCase()}</p>
                  <h2 className="h-md" style={{ marginTop: 8 }}>{p.title}</h2>
                  <p className="muted mt-s">{p.description}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="stat-num">{cs.length}</p><p className="muted small">courses · {lessons} lessons</p>
                  {cs[0] && <Link href={`/courses/${cs[0].slug}`} className="btn btn-primary btn-sm mt-s">Start Path →</Link>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 0, marginTop: 30, overflowX: 'auto', paddingBottom: 6 }}>
                {cs.map((c, j) => (
                  <div key={c.slug} style={{ display: 'flex', alignItems: 'center', flex: 'none' }}>
                    <Link href={`/courses/${c.slug}`} className="glass" style={{ padding: '16px 20px', borderRadius: 16, minWidth: 190 }}>
                      <span className="mono small" style={{ color: c.color }}>STEP {j + 1}</span>
                      <p style={{ fontWeight: 700, marginTop: 4 }}>{c.title}</p>
                      <p className="small muted">{lessonsOf(c).length} lessons · {c.level}</p>
                    </Link>
                    {j < cs.length - 1 && <span style={{ padding: '0 12px', color: 'var(--cyan)', fontSize: 20 }}>→</span>}
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        );
      })}
    </section>
  </>);
}
