'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, Component } from 'react';
import { useStore, update, toast, levelOf } from '@/lib/store';

export const Logo = () => (
  <Link href="/" className="logo" aria-label="CODEVERSE X home">
    <span className="logo-mark">&lt;/&gt;</span>
    <span>CODEVERSE <b>X</b></span>
  </Link>
);
const LINKS = [
  ['/universe', 'Universe'], ['/courses', 'Courses'], ['/ai-mentor', 'AI Mentor'],
  ['/code-lab', 'Code Lab'], ['/missions', 'Missions'], ['/arena', 'Arena'], ['/leaderboard', 'Leaderboard'],
];
export function Nav() {
  const path = usePathname();
  const router = useRouter();
  const state = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  if (/^\/(admin|dashboard|login|signup|forgot-password|reset-password|verify-email|onboarding)/.test(path)) return null;
  const logout = async () => {
    await apiFetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) }).catch(() => {});
    update((s) => { s.user = null; });
    toast('Logged out. See you in the universe.');
    router.push('/');
  };
  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className={path.startsWith(href) ? 'active' : ''}>{label}</Link>
          ))}
        </nav>
        <div className="nav-cta">
          {state.user ? (
            <>
              <Link href="/dashboard" className="chip purple" title="Your XP">◆ {state.xp.toLocaleString()} XP · Lv {levelOf(state.xp).level}</Link>
              <Link href={state.user.role === 'admin' ? '/admin' : '/dashboard'} className="btn btn-primary btn-sm">{state.user.role === 'admin' ? 'Admin' : 'Dashboard'}</Link>
              <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/signup" className="btn btn-primary btn-sm">Enter the Universe</Link>
            </>
          )}
          <button className="burger" aria-label="Open menu" onClick={() => setOpen(true)}><i /><i /><i /></button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          <button className="menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
          {[...LINKS, ['/learning-paths', 'Learning Paths'], ['/simulations', 'Simulations'], ['/blog', 'Blog'], ['/pricing', 'Pricing'], ['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']].map(([href, label], i) => (
            <Link key={href} href={href} style={{ animation: `fadeUp .5s ${i * 0.05}s both` }}>{label}<span>0{i + 1}</span></Link>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
            {state.user
              ? <Link href="/dashboard" className="btn btn-primary" style={{ flex: 1 }}>Open Dashboard</Link>
              : <><Link href="/login" className="btn btn-ghost" style={{ flex: 1 }}>Sign In</Link><Link href="/signup" className="btn btn-primary" style={{ flex: 1 }}>Join Free</Link></>}
          </div>
        </div>
      )}
    </>
  );
}

export function Footer() {
  const path = usePathname();
  if (/^\/(admin|dashboard|login|signup|forgot-password|reset-password|verify-email|onboarding)/.test(path)) return null;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="muted mt-s" style={{ maxWidth: 340 }}>A new dimension of programming education. Explore interactive worlds, learn with an intelligent AI mentor and build real software.</p>
            <p className="mono small mt-m" style={{ color: 'var(--cyan)', letterSpacing: '.2em' }}>EXPLORE. LEARN. CODE. BUILD. CONQUER.</p>
          </div>
          <div><h4>Universe</h4>
            <Link href="/universe">Learning Worlds</Link><Link href="/courses">All Courses</Link>
            <Link href="/learning-paths">Learning Paths</Link><Link href="/simulations">Simulations</Link>
            <Link href="/explore">Explore</Link></div>
          <div><h4>Build</h4>
            <Link href="/ai-mentor">AI Mentor</Link><Link href="/code-lab">Code Lab</Link>
            <Link href="/missions">Developer Missions</Link><Link href="/arena">Gaming Arena</Link>
            <Link href="/leaderboard">Leaderboard</Link></div>
          <div><h4>Company</h4>
            <Link href="/about">About</Link><Link href="/features">Features</Link>
            <Link href="/blog">Blog</Link><Link href="/pricing">Pricing</Link>
            <Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></div>
        </div>
        <div className="footer-contact">
            <div className="footer-socials">
              <a className="social-btn" href="https://instagram.com/muhammad_ibsam_09" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>
              <a className="social-btn" href="https://wa.me/923228742404" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg></a>
              <a className="social-btn" href="mailto:muhammadibsam63@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg></a>
            </div>
            <div className="footer-rows">
              <a href="mailto:muhammadibsam63@gmail.com"><span>✉</span>muhammadibsam63@gmail.com</a>
              <a href="https://wa.me/923228742404" target="_blank" rel="noreferrer"><span>◉</span>WhatsApp · 03228742404</a>
              <a href="https://instagram.com/muhammad_ibsam_09" target="_blank" rel="noreferrer"><span>◎</span>Instagram · @muhammad_ibsam_09</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} CODEVERSE X — Enter the Universe.</span>
            <span className="footer-credit">Designed &amp; Engineered by <b>Md. Ibsam</b><img src="/signature.svg" alt="Md. Ibsam signature" className="footer-sign" /></span>
          </div>
        </div>
      </footer>
  );
}

export function Toasts() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const on = (e) => {
      const t = e.detail;
      setItems((x) => [...x.slice(-4), t]);
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== t.id)), 4200);
    };
    window.addEventListener('cvx-toast', on);
    return () => window.removeEventListener('cvx-toast', on);
  }, []);
  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span style={{ color: t.type === 'error' ? '#fda4af' : '#6ee7b7', fontWeight: 800 }}>{t.type === 'error' ? '!' : '✓'}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

export function Preloader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setHide(true), 950);
    const t2 = setTimeout(() => setGone(true), 1650);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  return (
    <div className={`preloader ${hide ? 'hide' : ''}`} aria-hidden="true" onClick={() => setHide(true)}>
      <div className="center">
        <div className="pre-ring"><span>&lt;/&gt;</span></div>
        <p className="mono mt-m" style={{ letterSpacing: '.42em', fontSize: 12, color: 'var(--muted)' }}>CODEVERSE X</p>
        <p className="small" style={{ color: 'var(--dim)' }}>Entering the universe…</p>
      </div>
    </div>
  );
}

export class ErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) return (
      <div className="wrap section center">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>Signal Lost</p>
        <h2 className="h-lg mt-s">Something broke in this sector.</h2>
        <p className="lead" style={{ margin: '16px auto' }}>The error was contained. Reload the page or return to the universe hub.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => location.reload()}>Reload</button>
          <Link href="/" className="btn btn-ghost">Go Home</Link>
        </div>
      </div>
    );
    return this.props.children;
  }
}

export function Reveal({ children, delay = 0, className = '', style }) {
  const [ref, setRef] = useState(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(ref);
    return () => io.disconnect();
  }, [ref]);
  return (
    <div ref={setRef} className={className} style={{
      ...style, opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(34px)',
      transition: `opacity .85s ${delay}s cubic-bezier(.2,.8,.2,1), transform .85s ${delay}s cubic-bezier(.2,.8,.2,1)`,
    }}>{children}</div>
  );
}

export function Modal({ title, children, onClose }) {
  useEffect(() => {
    const on = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [onClose]);
  return (
    <div className="modal-back" onClick={onClose} role="dialog" aria-label={title}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ fontSize: 22 }}>{title}</h3>
          <button onClick={onClose} aria-label="Close" style={{ fontSize: 18, color: 'var(--muted)' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
export const Empty = ({ title, body, action }) => (
  <div className="glass empty"><div className="big">{title}</div><p>{body}</p>{action && <div className="mt-m">{action}</div>}</div>
);
export function tiltProps() {
  return {
    onMouseMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    },
  };
}

export function MotionFX() {
  const path = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.appendChild(bar);
    const onScroll = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`; };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    if (reduced) return () => { window.removeEventListener('scroll', onScroll); bar.remove(); };
    let io, raf;
    const t = setTimeout(() => {
      const els = document.querySelectorAll('main .glass, main .card, main .section h2, main .page-head h1, main .chapter-num, main .code-window, main .table-wrap, main .stat-num, main .world-card, main .accordion, main .demo-card');
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      els.forEach((el, i) => { if (!el.classList.contains('fx-in')) { el.classList.add('fx'); el.style.setProperty('--fxd', `${(i % 6) * 0.07}s`); io.observe(el); } });
      document.querySelectorAll('[data-count]').forEach((el) => {
        const target = +el.dataset.count; const io2 = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io2.disconnect(); const t0 = performance.now(); const tick = (now) => { const k = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }, { threshold: 0.4 }); io2.observe(el);
      });
    }, 60);
    const fine = window.matchMedia('(pointer:fine)').matches;
    const onMove = (e) => {
      if (!fine) return;
      const card = e.target.closest?.('.card,.world-card,.demo-card');
      document.querySelectorAll('.fx-tilt').forEach((el) => { if (el !== card) { el.classList.remove('fx-tilt'); el.style.transform = ''; } });
      if (card) { const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; card.classList.add('fx-tilt'); card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${y * 100}%`); card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-5px)`; }
      const btn = e.target.closest?.('.btn-primary');
      if (btn) { const r = btn.getBoundingClientRect(); btn.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`); }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { clearTimeout(t); cancelAnimationFrame(raf); io?.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove); bar.remove(); };
  }, [path]);
  return null;
}
