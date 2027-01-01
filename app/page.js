'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { worlds, courses, missions, games, totalLessons } from '@/lib/data';
import { CourseCard } from '@/components/Cards';
import { Reveal } from '@/components/Chrome';
import ScrollStory from '@/components/ScrollStory';

const Galaxy3D = dynamic(() => import('@/components/Galaxy3D'), { ssr: false, loading: () => <div className="hero-fallback" /> });

export default function Home() {
  const [hovered, setHovered] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    let ctx;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
      const gsap = g.gsap || g.default;
      gsap.registerPlugin(st.ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.utils.toArray('.gs-reveal').forEach((el) => {
          gsap.fromTo(el, { y: 54, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%' },
          });
        });
        gsap.utils.toArray('.gs-parallax').forEach((el) => {
          gsap.to(el, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 } });
        });
      }, rootRef);
    }).catch(() => {});
    return () => ctx?.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* CHAPTER 01 — GALAXY */}
      <section className="hero">
        <Galaxy3D onHover={setHovered} />
        <div className="hero-shade" />
        <div className="wrap-wide" style={{ position: 'relative', zIndex: 3 }}>
          <div className="hero-inner">
            <p className="eyebrow fade-up">Welcome to the Future of Learning</p>
            <h1 className="mt-s">
              <span className="line"><span>ENTER THE</span></span>
              <span className="line"><span className="grad-text">UNIVERSE.</span></span>
            </h1>
            <p className="lead mt-m fade-up" style={{ animationDelay: '.35s' }}>
              Discover a completely new dimension of programming education. Explore immersive learning
              worlds, learn from an intelligent AI mentor and build real-world software projects.
            </p>
            <div className="hero-ctas fade-up" style={{ animationDelay: '.5s' }}>
              <Link href="/signup" className="btn btn-primary">Enter the Universe →</Link>
              <Link href="/learning-paths" className="btn btn-ghost">Explore Learning Paths</Link>
            </div>
            <div className="hero-meta fade-up" style={{ animationDelay: '.65s' }}>
              <span className="hero-stat"><b data-count={worlds.length}>0</b> Learning Worlds</span>
              <span className="hero-stat"><b data-count={courses.length}>0</b> Courses</span>
              <span className="hero-stat"><b data-count={totalLessons}>0</b> Interactive Lessons</span>
              <span className="hero-stat"><b data-count={missions.length + games.length}>0</b> Missions &amp; Games</span>
            </div>
            <p className="small fade-up" style={{ animationDelay: '.8s', color: 'var(--dim)', marginTop: 22 }}>
              Hover a floating world to inspect it — click to travel there.
            </p>
          </div>
        </div>
        {hovered && (
          <aside className="world-panel" key={hovered.slug}>
            <p className="mono small" style={{ color: hovered.color, letterSpacing: '.2em' }}>LEARNING WORLD</p>
            <h3 style={{ fontSize: 24, marginTop: 6 }}>{hovered.name}</h3>
            <p className="muted small mt-s">{hovered.tagline}</p>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 14 }}>
              {hovered.skills.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
            <Link href={`/universe#${hovered.slug}`} className="btn btn-primary btn-sm mt-m">Explore this World →</Link>
          </aside>
        )}
        <div className="scroll-hint"><span>SCROLL</span><i /></div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track">{['HTML','CSS','JAVASCRIPT','REACT','TYPESCRIPT','NODE.JS','EXPRESS','MONGODB','PYTHON','NEXT.JS','GIT','AI'].concat(['HTML','CSS','JAVASCRIPT','REACT','TYPESCRIPT','NODE.JS','EXPRESS','MONGODB','PYTHON','NEXT.JS','GIT','AI']).map((t,i)=><span key={i}>{t}<i>◆</i></span>)}</div></div>
      {/* CHAPTER — THE TRANSFORMATION (scroll story) */}
      <ScrollStory />

      {/* CHAPTER 02 — THE WORLDS */}
      <section className="section">
        <div className="wrap">
          <p className="chapter-num gs-reveal">02 — THE DISCOVERY</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <h2 className="h-lg gs-reveal" style={{ maxWidth: 640 }}>Eight worlds. <span className="grad-text">One universe</span> of code.</h2>
            <Link href="/universe" className="btn btn-ghost gs-reveal">Open the Universe Map</Link>
          </div>
          <div className="grid g4 mt-l">
            {worlds.map((w, i) => (
              <Reveal key={w.slug} delay={(i % 4) * 0.08}>
                <Link href={`/universe#${w.slug}`} className="glass card world-card" style={{ '--c1': w.color, display: 'flex' }}>
                  <div className="world-orb" style={{ '--c1': w.color }} />
                  <p className="mono small" style={{ color: 'var(--dim)' }}>WORLD 0{i + 1}</p>
                  <h3 style={{ fontSize: 21, marginTop: 4 }}>{w.name}</h3>
                  <p className="muted small mt-s">{w.tagline}</p>
                  <span className="small" style={{ color: w.color, fontWeight: 700, marginTop: 'auto', paddingTop: 16 }}>Explore →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 03 — LEARNING REIMAGINED */}
      <section className="section" style={{ background: 'linear-gradient(180deg,transparent,rgba(11,16,37,.6),transparent)' }}>
        <div className="wrap grid g2" style={{ alignItems: 'center', gap: 56 }}>
          <div className="gs-reveal">
            <p className="chapter-num">03 — THE LEARNING REVOLUTION</p>
            <h2 className="h-lg mt-s">Lessons you can <span className="grad-text">touch, run</span> and conquer.</h2>
            <p className="lead mt-m">Every lesson pairs a clear explanation with real code, a hands-on exercise and a quiz.
              English and Roman Urdu, side by side. Earn XP, keep your streak alive and unlock certificates.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 30, flexWrap: 'wrap' }}>
              <Link href="/courses" className="btn btn-primary">Browse Courses</Link>
              <Link href="/simulations" className="btn btn-ghost">Try a Simulation</Link>
            </div>
          </div>
          <div className="gs-parallax">
            <div className="code-window">
              <div className="bar"><i style={{ background: '#f43f5e' }} /><i style={{ background: '#f59e0b' }} /><i style={{ background: '#34d399' }} />
                <span className="mono small muted" style={{ marginLeft: 8 }}>closures.js — JavaScript World</span></div>
              <pre>{`function createCounter() {
  let count = 0;            // private state
  return {
    increment: () => ++count,
    value: () => count,
  };
}

const counter = createCounter();
counter.increment();  // 1
counter.increment();  // 2
counter.value();      // 2 — the closure remembers`}</pre>
            </div>
            <div className="glass" style={{ padding: 18, marginTop: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
              <span className="icon-tile" style={{ '--c1': '#f59e0b', '--c2': '#f43f5e' }}>XP</span>
              <div style={{ flex: 1 }}>
                <b>Lesson complete · +40 XP</b>
                <div className="progress" style={{ marginTop: 8 }}><i style={{ width: '72%' }} /></div>
              </div>
              <span className="chip amber">Level 4</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="section">
        <div className="wrap">
          <p className="chapter-num gs-reveal">04 — CHOOSE YOUR PATH</p>
          <h2 className="h-lg gs-reveal mt-s">Featured <span className="grad-text">expeditions</span></h2>
          <div className="grid g3 mt-l">
            {courses.slice(0, 6).map((c, i) => <Reveal key={c.slug} delay={i * 0.07}><CourseCard course={c} /></Reveal>)}
          </div>
          <div className="center mt-l"><Link href="/courses" className="btn btn-ghost">View All {courses.length} Courses</Link></div>
        </div>
      </section>

      {/* CHAPTER 04 — INTELLIGENCE */}
      <section className="section">
        <div className="wrap grid g2" style={{ alignItems: 'center', gap: 56 }}>
          <div className="gs-parallax" style={{ order: 2 }}>
            <div className="glass" style={{ padding: 26 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <span className="icon-tile" style={{ '--c1': '#a855f7', '--c2': '#22d3ee' }}>AI</span>
                <div><b>AI Coding Mentor</b><p className="small muted">Teach · Debug · Review · Interview</p></div>
                <span className="chip cyan" style={{ marginLeft: 'auto' }}>7 Modes</span>
              </div>
              <div className="msg user" style={{ marginBottom: 14 }}>Closure samjhao example ke sath</div>
              <div className="msg ai">Bilkul. Closure wo function hai jo apni paidaish wali jagah ke variables yaad rakhta hai — jaise ek backpack jo hamesha sath rehta hai…</div>
            </div>
          </div>
          <div className="gs-reveal" style={{ order: 1 }}>
            <p className="chapter-num">05 — THE INTELLIGENCE</p>
            <h2 className="h-lg mt-s">An AI mentor that <span className="grad-text">speaks your language.</span></h2>
            <p className="lead mt-m">Ask in English or Roman Urdu. Get explanations, debugging help, code reviews,
              challenges and interview practice — with real code examples, not generic answers.</p>
            <Link href="/ai-mentor" className="btn btn-primary mt-m">Meet Your Mentor</Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 05/06 — CREATION + CHALLENGE */}
      <section className="section" style={{ background: 'linear-gradient(180deg,transparent,rgba(11,16,37,.6),transparent)' }}>
        <div className="wrap">
          <p className="chapter-num gs-reveal">06 — THE CREATION &amp; THE CHALLENGE</p>
          <h2 className="h-lg gs-reveal mt-s" style={{ maxWidth: 720 }}>Build in the Code Lab. <span className="grad-text">Prove it in the Arena.</span></h2>
          <div className="grid g3 mt-l">
            {[
              ['</>', 'Professional Code Lab', 'Monaco editor, multiple files, live preview and a real console — right in your browser.', '/code-lab', 'Open Code Lab', '#22d3ee'],
              ['◎', 'Developer Missions', 'Real challenges with starter code and automated tests. Pass them, earn XP, climb the board.', '/missions', 'View Missions', '#a855f7'],
              ['⚔'.replace('⚔', 'VS'), 'Coding Gaming Arena', 'Bug Hunter, Speed Coding, Flexbox Challenge and more — games that sharpen real skills.', '/arena', 'Enter Arena', '#f43f5e'],
            ].map(([icon, title, desc, href, cta, color], i) => (
              <Reveal key={title} delay={i * 0.09}>
                <div className="glass card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <span className="icon-tile" style={{ '--c1': color, '--c2': '#3b82f6', marginBottom: 20 }}>{icon}</span>
                  <h3 style={{ fontSize: 23 }}>{title}</h3>
                  <p className="muted mt-s">{desc}</p>
                  <Link href={href} className="btn btn-ghost btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start', marginTop: 24 }}>{cta} →</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROAD */}
      <section className="section road-section">
        <div className="wrap">
          <p className="chapter-num gs-reveal">06.5 — THE ROADMAP</p>
          <h2 className="h-lg gs-reveal mt-s">One road. <span className="grad-text">Every level unlocks the next.</span></h2>
          <div className="road mt-l">
            <div className="road-line"><i /></div>
            {[['HTML','Structure the page'],['CSS','Design the surface'],['JavaScript','Make it alive'],['React','Build components'],['Node + Express','Power the server'],['MongoDB','Store the universe']].map(([t,d],i)=>(
              <div className="road-node gs-reveal" key={t} style={{transitionDelay:`${i*0.08}s`}}><span className="road-dot">{i+1}</span><b>{t}</b><p className="muted small">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      {/* EVOLUTION */}
      <section className="section">
        <div className="wrap center">
          <p className="chapter-num gs-reveal">07 — YOUR EVOLUTION</p>
          <h2 className="h-lg gs-reveal mt-s">From Explorer to <span className="grad-text">Universe Conqueror</span></h2>
          <div className="grid g4 mt-l" style={{ textAlign: 'left' }}>
            {[['01', 'Explore', 'Pick a world and a learning path that matches your goal.'],
              ['02', 'Learn', 'Interactive lessons, simulations and an AI mentor at your side.'],
              ['03', 'Build', 'Missions, projects and a professional Code Lab.'],
              ['04', 'Conquer', 'XP, levels, achievements, certificates and the leaderboard.']].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.08}>
                <div className="glass card" style={{ height: '100%' }}>
                  <p className="mono" style={{ color: 'var(--cyan)', fontSize: 26, fontWeight: 700 }}>{n}</p>
                  <h3 style={{ fontSize: 21, marginTop: 10 }}>{t}</h3>
                  <p className="muted small mt-s">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATION */}
      <section className="section" style={{ paddingBottom: 130 }}>
        <div className="wrap">
          <div className="glass gs-reveal" style={{
            padding: 'clamp(44px,7vw,88px)', textAlign: 'center', borderRadius: 30,
            background: 'radial-gradient(640px 340px at 50% -10%,rgba(139,92,246,.35),transparent 65%),linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.01))',
          }}>
            <p className="eyebrow" style={{ justifyContent: 'center' }}>The Destination</p>
            <h2 className="h-xl mt-s">YOUR NEXT DIMENSION<br /><span className="grad-text">STARTS HERE.</span></h2>
            <p className="lead" style={{ margin: '22px auto 0' }}>Create your free account, choose your first world and earn your first XP in minutes.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 36, flexWrap: 'wrap' }}>
              <Link href="/signup" className="btn btn-primary">Begin Your Journey</Link>
              <Link href="/courses" className="btn btn-ghost">Explore Courses First</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
