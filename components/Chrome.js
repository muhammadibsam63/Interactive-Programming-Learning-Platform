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
  if (path.startsWith('/admin') || path.startsWith('/dashboard')) return null;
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
        <div className="footer-giant" aria-hidden="true">CODEVERSE X</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CODEVERSE X — Enter the Universe.</span>
          <span>Designed &amp; Engineered by <b style={{ color: '#fff' }}>Md. Ibsam</b></span>
          <span>
            <a href="mailto:muhammadibsam63@gmail.com" style={{ display: 'inline', padding: 0 }}>muhammadibsam63@gmail.com</a>{' · '}
            <a href="https://wa.me/923228742404" target="_blank" rel="noreferrer" style={{ display: 'inline', padding: 0 }}>WhatsApp +92 322 8742404</a>{' · '}
            <a href="https://instagram.com/muhammad_ibsam_09" target="_blank" rel="noreferrer" style={{ display: 'inline', padding: 0 }}>@muhammad_ibsam_09</a>
          </span>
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
