'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/* CODEVERSE X — "One Card. Every Language."
   Original scroll-story chapter: one cosmic product card morphs through
   Start → HTML → CSS → JavaScript → Python → React → TypeScript →
   Node/Express → MongoDB while the text steps beside it.
   Sticky stage (no GSAP pin), scrub-interpolated transforms, step rail,
   reduced-motion static fallback. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
function hexLerp(h1, h2, t) {
  const c = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const [a, b] = [c(h1), c(h2)];
  return a.map((v, i) => Math.round(lerp(v, b[i], t)));
}

const STEPS = [
  { id: 'start', rail: 'Start', eyebrow: 'The Transformation', color: '#a855f7',
    title: <>One card.<br /><span className="grad-text">Every language.</span></>,
    body: 'This is Nebula — a product card from a real store. Scroll, and watch each language you will learn here build one layer of it, live.',
    code: '// one product, nine technologies\nconst nebula = { name: "Nebula X1" };',
    href: '/learning-paths', cta: 'See the full path' },
  { id: 'html', rail: 'HTML', eyebrow: 'Step 01 — HTML', color: '#f97316',
    title: <>HTML builds<br /><span className="grad-text">the skeleton.</span></>,
    body: 'Semantic tags give the card its structure — header, image, heading, text and button. No colours yet. Just meaning.',
    code: '<article class="card">\n  <img src="nebula.png" />\n  <h2>Nebula X1</h2>\n  <button>Add to cart</button>\n</article>',
    href: '/courses/html-foundations', cta: 'Start HTML Foundations' },
  { id: 'css', rail: 'CSS', eyebrow: 'Step 02 — CSS', color: '#3b82f6',
    title: <>CSS makes it<br /><span className="grad-text">beautiful.</span></>,
    body: 'Gradients, glass, spacing and shadow fly back together. Same skeleton — now it looks like a premium product.',
    code: '.card {\n  background: linear-gradient(\n    160deg, #8b5cf6, #22d3ee);\n  border-radius: 24px;\n}',
    href: '/courses/css-mastery', cta: 'Start CSS Mastery' },
  { id: 'javascript', rail: 'JavaScript', eyebrow: 'Step 03 — JavaScript', color: '#facc15',
    title: <>JavaScript makes<br /><span className="grad-text">it alive.</span></>,
    body: 'A click, and the cart counts up. JavaScript listens, reacts and updates the page without reloading it.',
    code: 'button.onclick = () => {\n  cart.push(nebula);\n  badge.textContent = cart.length;\n};',
    href: '/courses/javascript-core', cta: 'Start JavaScript Core' },
  { id: 'python', rail: 'Python', eyebrow: 'Step 04 — Python', color: '#34d399',
    title: <>Python reads<br /><span className="grad-text">the data.</span></>,
    body: 'Behind the store, Python crunches a week of sales, finds the winner and stamps it Best Seller.',
    code: 'sales = [12, 19, 9, 42, 27]\nbest = max(sales)  # 42\nprint("Best seller:", best)',
    href: '/courses/python-planet', cta: 'Start Python Planet' },
  { id: 'react', rail: 'React', eyebrow: 'Step 05 — React', color: '#22d3ee',
    title: <>React multiplies<br /><span className="grad-text">the card.</span></>,
    body: 'Write the card once as a component. Pass different props, and React renders a whole catalogue from it.',
    code: '<NebulaCard name="Nebula X1"\n  price={249} />\n<NebulaCard name="Nebula Air"\n  price={179} />',
    href: '/courses/react-dimension', cta: 'Start React Dimension' },
  { id: 'typescript', rail: 'TypeScript', eyebrow: 'Step 06 — TypeScript', color: '#60a5fa',
    title: <>TypeScript guards<br /><span className="grad-text">every value.</span></>,
    body: 'Price must be a number, name must be text. TypeScript catches the mistake before your users ever see it.',
    code: 'type Product = {\n  name: string;\n  price: number; // not "249"\n};',
    href: '/courses/nextjs-fullstack', cta: 'Start Next.js Fullstack' },
  { id: 'node', rail: 'Node', eyebrow: 'Step 07 — Node + Express', color: '#4ade80',
    title: <>Node serves it<br /><span className="grad-text">to the world.</span></>,
    body: 'The browser asks, Express answers. GET fetches the product, POST places the order — a real API behind the card.',
    code: 'app.get("/api/products", list);\napp.post("/api/orders", create);\napp.listen(3000);',
    href: '/courses/nodejs-express', cta: 'Start Node.js & Express' },
  { id: 'mongodb', rail: 'MongoDB', eyebrow: 'Step 08 — MongoDB', color: '#2dd4bf',
    title: <>MongoDB remembers<br /><span className="grad-text">everything.</span></>,
    body: 'Products, orders and users live as documents in the database. Full-stack, complete — one card, one universe.',
    code: 'db.products.insertOne({\n  name: "Nebula X1",\n  price: 249, stock: 42\n});',
    href: '/courses/mongodb-realm', cta: 'Start MongoDB Realm' },
];

function tokenize(code) {
  const re = /(\/\/.*|#.*)|("(?:[^"\\]|\\.)*")|(<\/?[A-Za-z][^>\s]*|\/>|>)|\b(const|let|var|function|return|type|print|max|new|await|async)\b|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\s*\()/g;
  const out = []; let last = 0; let m; let k = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const cls = m[1] ? 'tok-c' : m[2] ? 'tok-s' : m[3] ? 'tok-k' : m[4] ? 'tok-k' : m[5] ? 'tok-n' : 'tok-f';
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function Headphones() {
  return (
    <svg viewBox="0 0 220 170" className="sc-phones" role="img" aria-label="Nebula X1 headphones">
      <defs>
        <linearGradient id="scCup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" /><stop offset=".45" stopColor="#8b5cf6" /><stop offset="1" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="scBand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" /><stop offset=".5" stopColor="#a855f7" /><stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <radialGradient id="scGlow" cx=".5" cy=".45" r=".55">
          <stop offset="0" stopColor="#a855f7" stopOpacity=".55" /><stop offset="1" stopColor="#a855f7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="110" cy="88" rx="104" ry="80" fill="url(#scGlow)" />
      <path d="M38 128 V96 a72 66 0 0 1 144 0 v32" fill="none" stroke="url(#scBand)" strokeWidth="13" strokeLinecap="round" />
      <path d="M38 128 V96 a72 66 0 0 1 144 0 v32" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 400" strokeDashoffset="-40" />
      <rect x="20" y="104" width="40" height="58" rx="19" fill="url(#scCup)" />
      <rect x="160" y="104" width="40" height="58" rx="19" fill="url(#scCup)" />
      <rect x="30" y="116" width="20" height="34" rx="10" fill="#0b1025" fillOpacity=".55" />
      <rect x="170" y="116" width="20" height="34" rx="10" fill="#0b1025" fillOpacity=".55" />
      <circle cx="40" cy="133" r="5" fill="#22d3ee" /><circle cx="180" cy="133" r="5" fill="#22d3ee" />
      <ellipse cx="110" cy="164" rx="66" ry="5" fill="#000" fillOpacity=".45" />
    </svg>
  );
}

/* The morphing stage. p = continuous step position 0..8 */
function Stage({ p }) {
  const e = ss(p, 0.5, 0.95) * (1 - ss(p, 1.5, 1.95));            // HTML explode
  const cssIn = ss(p, 1.55, 2.0);
  const chips = ss(p, 1.7, 2.05) * (1 - ss(p, 2.5, 2.8));
  const press = Math.exp(-((p - 2.82) ** 2) / 0.008);
  const cart = Math.round(3 * ss(p, 2.6, 3.2));
  const badgeIn = ss(p, 2.62, 2.9);
  const toast = ss(p, 2.88, 3.12) * (1 - ss(p, 3.5, 3.8));
  const barsOut = ss(p, 3.45, 3.72) * (1 - ss(p, 4.45, 4.75));
  const stamp = ss(p, 3.82, 4.08);
  const cloneIn = ss(p, 4.5, 5.0) * (1 - ss(p, 5.5, 5.85));
  const tsIn = ss(p, 5.55, 5.95) * (1 - ss(p, 6.5, 6.8));
  const tsFix = ss(p, 5.95, 6.2);
  const serverIn = ss(p, 6.5, 7.0);
  const routeT = clamp((p - 6.7) / 0.9);
  const dbIn = ss(p, 7.5, 8.0);
  const docT = clamp((p - 7.55) / 0.45);
  const i0 = Math.min(7, Math.floor(p));
  const [gr, gg, gb] = hexLerp(STEPS[i0].color, STEPS[i0 + 1].color, clamp(p - i0));
  const glow = (a) => `rgba(${gr},${gg},${gb},${a})`;
  const tiltY = lerp(-7 + 5 * Math.sin(p * 0.9) - 9 * e, 0, dbIn);
  const tiltX = 4 * Math.cos(p * 0.7) + 5 * e;
  const cardScale = (1 - 0.17 * cloneIn) * (1 - 0.05 * serverIn) * (1 - 0.04 * dbIn);
  const part = (x, y, r = 0) => ({
    transform: `translate(${x * e}px, ${y * e}px) rotate(${r * e}deg)`,
    outline: e > 0.04 ? `1.5px dashed rgba(249,115,22,${0.75 * e})` : 'none',
    outlineOffset: 5, borderRadius: 12,
  });
  const tag = (show) => ({ opacity: show, transform: `scale(${0.7 + 0.3 * show})` });

  return (
    <div className="sc-stage" aria-hidden="true">
      <div className="sc-glow" style={{ background: `radial-gradient(closest-side, ${glow(0.34)}, transparent 72%)` }} />
      <div className="sc-orbit" style={{ borderColor: `${glow(0.28)}`, transform: `rotateX(72deg) rotateZ(${-14 + p * 7}deg)` }} />
      <div className="sc-orbit sc-orbit2" style={{ borderColor: `${glow(0.16)}`, transform: `rotateX(74deg) rotateZ(${20 - p * 5}deg)` }} />

      {/* React clones */}
      {[[-1, -0.55, 'Nebula Air', '$179'], [1, -0.55, 'Nebula Max', '$329'], [0, 0.78, 'Nebula Buds', '$129']].map(([dx, dy, name, price], i) => (
        <div key={name} className="sc-clone" style={{
          opacity: cloneIn,
          transform: `translate(calc(-50% + ${dx * 212 * cloneIn}px), calc(-50% + ${dy * 228 * cloneIn}px)) rotateY(${dx * -16 * cloneIn}deg) scale(${0.62 + 0.1 * cloneIn})`,
          zIndex: i === 2 ? 3 : 1,
        }}>
          <div className="sc-clone-media"><Headphones /></div>
          <b>{name}</b><span>{price}</span>
        </div>
      ))}

      {/* Node server stack */}
      <div className="sc-server" style={{ opacity: serverIn, transform: `translate(${lerp(-46, 0, serverIn)}px,-50%)`, zIndex: 1 }}>
        {['Express API', 'Node.js runtime', 'REST routes'].map((s, i) => (
          <div key={s} className="sc-server-box" style={{ transform: `translateY(${(1 - serverIn) * (i + 1) * 16}px)` }}>
            <i className="sc-led" style={{ animationDelay: `${i * 0.35}s` }} />{s}
          </div>
        ))}
      </div>
      {serverIn > 0.02 && [['GET /api/products', 0], ['POST /api/orders', 0.45]].map(([label, off]) => {
        const t = clamp(routeT * 1.5 - off);
        return (
          <span key={label} className="sc-route mono" style={{
            opacity: serverIn * (1 - ss(p, 7.45, 7.7)) * (t > 0 && t < 1 ? 1 : 0.25),
            left: `${lerp(6, 44, t)}%`, top: `${lerp(30, 46, t) + (off ? 16 : 0)}%`,
          }}>{label}</span>
        );
      })}

      {/* Python bars */}
      <div className="sc-bars" style={{ opacity: barsOut, zIndex: 4 }}>
        {[12, 19, 9, 42, 27].map((v, i) => {
          const h = ss(p, 3.42 + i * 0.09, 3.82 + i * 0.09) * barsOut;
          return (
            <div key={i} className="sc-bar-col">
              <span className="sc-bar-val" style={{ opacity: h }}>{v}</span>
              <div className={`sc-bar${v === 42 ? ' hot' : ''}`} style={{ height: `${(v / 42) * 148 * h}px` }} />
              <span className="sc-bar-day">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</span>
            </div>
          );
        })}
        <p className="sc-bars-cap mono" style={{ opacity: ss(p, 3.8, 4.1) * barsOut }}>max(sales) = 42</p>
      </div>

      {/* MongoDB cylinder */}
      <div className="sc-db" style={{ opacity: dbIn, transform: `translate(${lerp(52, 0, dbIn)}px,-50%)`, zIndex: 4 }}>
        <div className="sc-db-top" /><div className="sc-db-body" /><div className="sc-db-mid" /><div className="sc-db-bot" />
        <span className="mono">nebula_db</span>
      </div>
      {dbIn > 0.02 && ['{ name: "Nebula X1" }', '{ price: 249 }', '{ stock: 42 }'].map((d, i) => {
        const t = clamp(docT * 1.6 - i * 0.3);
        return (
          <span key={d} className="sc-doc mono" style={{
            opacity: dbIn * (t > 0 ? 1 : 0),
            left: `${lerp(46, 73, t)}%`, top: `${lerp(36 + i * 11, 43 + i * 8, t)}%`,
            transform: `scale(${lerp(1, 0.55, t)})`,
          }}>{d}</span>
        );
      })}

      {/* CSS chips */}
      {['display: flex', 'gradient', 'border-radius', 'box-shadow'].map((c, i) => {
        const a = (i / 4) * Math.PI * 2 + p * 0.55;
        return (
          <span key={c} className="sc-chip mono" style={{
            opacity: chips,
            left: `calc(50% + ${Math.cos(a) * 248}px)`, top: `calc(50% + ${Math.sin(a) * 196}px)`,
            transform: `translate(-50%,-50%) scale(${0.75 + 0.25 * chips})`,
          }}>{c}</span>
        );
      })}

      {/* TypeScript tags */}
      <span className="sc-type mono" style={{ ...tag(tsIn), left: '4%', top: '16%' }}>name: string ✓</span>
      <span className="sc-type mono" style={{ ...tag(tsIn), right: '2%', top: '24%' }}>stock: number ✓</span>
      <span className="sc-type mono bad" style={{ ...tag(tsIn * (1 - tsFix)), right: '0%', top: '62%' }}>price: "249" ✗ type error</span>
      <span className="sc-type mono good" style={{ ...tag(tsIn * tsFix), right: '0%', top: '62%' }}>price: 249 ✓</span>

      {/* THE CARD */}
      <div className="sc-card-float">
        <div className="sc-card" style={{
          transform: `translate(-50%,-50%) rotateY(${tiltY}deg) rotateX(${tiltX}deg) scale(${cardScale})`,
          boxShadow: `0 ${30 + 26 * cssIn}px ${70 + 40 * cssIn}px rgba(0,0,0,.62), 0 0 ${34 + 46 * cssIn}px ${glow(0.22)}, inset 0 1px 0 rgba(255,255,255,.22)`,
          background: `linear-gradient(165deg, rgba(255,255,255,${0.03 + 0.07 * cssIn}), rgba(255,255,255,.015) 55%), linear-gradient(200deg, ${glow(cssIn > 0.5 ? 0.16 : 0.05)}, transparent 60%), #0c1020`,
          borderColor: e > 0.5 ? 'rgba(249,115,22,.4)' : undefined,
        }}>
          <div className="sc-card-shine" style={{ opacity: 0.1 + 0.35 * cssIn, transform: `translateX(${-60 + ((p * 37) % 160)}%) skewX(-18deg)` }} />
          <div className="sc-part" style={part(-46, -54, -4)}>
            <span className="sc-tag mono" style={tag(e)}>&lt;header&gt;</span>
            <div className="sc-card-head"><span className="mono">NEBULA AUDIO</span><span className="sc-cart">🛒{badgeIn > 0.02 && <b style={{ transform: `scale(${badgeIn})` }}>{cart}</b>}</span></div>
          </div>
          <div className="sc-part" style={{ ...part(52, -22, 3), filter: `saturate(${1 - 0.85 * e})` }}>
            <span className="sc-tag mono" style={tag(e)}>&lt;img&gt;</span>
            <Headphones />
          </div>
          <div className="sc-part" style={part(-58, 20, -2)}>
            <span className="sc-tag mono" style={tag(e)}>&lt;h2&gt;</span>
            <h3 className="sc-card-title">Nebula X1</h3>
            <p className="sc-card-sub">Spatial sound. Cosmic silence.</p>
          </div>
          <div className="sc-part" style={part(56, 48, 2)}>
            <span className="sc-tag mono" style={tag(e)}>&lt;p&gt; + &lt;button&gt;</span>
            <div className="sc-card-row">
              <div><span className="sc-price">$249</span><span className="sc-qty mono" style={{ opacity: badgeIn }}>qty {cart || 1} · total ${249 * (cart || 1)}</span></div>
              <button type="button" tabIndex={-1} className="sc-buy" style={{ transform: `scale(${1 - 0.13 * press})`, filter: `brightness(${1 + 0.5 * press})` }}>
                {cart > 0 ? 'Added ✓' : 'Add to cart'}
              </button>
            </div>
          </div>
          <span className="sc-stamp" style={{ opacity: stamp, transform: `rotate(-12deg) scale(${lerp(1.9, 1, stamp)})` }}>★ BEST SELLER</span>
          <span className="sc-comp-tag mono" style={tag(cloneIn)}>&lt;NebulaCard /&gt;</span>
        </div>
      </div>
      <div className="sc-floor" style={{ background: `radial-gradient(closest-side, ${glow(0.25)}, transparent 70%)` }} />
      <div className="sc-toast" style={{ opacity: toast, transform: `translate(-50%, ${lerp(18, 0, toast)}px)` }}>✓ Added to cart — Nebula X1</div>
    </div>
  );
}

function StepText({ step, active, style }) {
  return (
    <div className="sc-step" style={style} aria-hidden={!active}>
      <p className="eyebrow" style={{ color: step.color }}>{step.eyebrow}</p>
      <h2 className="sc-title">{step.title}</h2>
      <p className="lead">{step.body}</p>
      <pre className="sc-code mono">{tokenize(step.code)}</pre>
      <Link href={step.href} className="btn btn-ghost btn-sm sc-cta" tabIndex={active ? 0 : -1}>
        {step.cta} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function Playground() {
  const [title, setTitle] = useState('Nebula X1');
  const [price, setPrice] = useState(249);
  const [accent, setAccent] = useState('#a855f7');
  const [radius, setRadius] = useState(24);
  return (
    <section className="section sc-play">
      <div className="wrap grid g2" style={{ alignItems: 'center', gap: 56 }}>
        <div>
          <p className="chapter-num">TRY IT YOURSELF</p>
          <h2 className="h-lg mt-s">Change the code.<br /><span className="grad-text">The card follows.</span></h2>
          <p className="lead mt-m">This is exactly how it works in the Code Lab — edit a value, see the result instantly. Go on, break it beautifully.</p>
          <div className="sc-play-controls">
            <label>name<input className="input" value={title} maxLength={24} onChange={(ev) => setTitle(ev.target.value)} /></label>
            <label>price<input className="input" type="number" min="1" max="9999" value={price}
              onChange={(ev) => setPrice(Math.max(0, Number(ev.target.value) || 0))} /></label>
            <label>border-radius · {radius}px
              <input type="range" min="0" max="44" value={radius} onChange={(ev) => setRadius(Number(ev.target.value))} className="sc-range" /></label>
            <div className="sc-swatches" role="group" aria-label="Accent colour">
              {['#a855f7', '#22d3ee', '#3b82f6', '#f43f5e', '#34d399', '#f59e0b'].map((c) => (
                <button key={c} type="button" aria-label={`Accent ${c}`} aria-pressed={accent === c}
                  className={accent === c ? 'on' : ''} style={{ background: c }} onClick={() => setAccent(c)} />
              ))}
            </div>
          </div>
          <pre className="sc-code mono">{tokenize(`<NebulaCard\n  name="${title || 'Nebula X1'}"\n  price={${price}}\n  accent="${accent}"\n  radius={${radius}}\n/>`)}</pre>
        </div>
        <div className="sc-play-stage">
          <div className="sc-play-card" style={{ borderRadius: radius, boxShadow: `0 34px 80px rgba(0,0,0,.6), 0 0 60px ${accent}44`, background: `linear-gradient(165deg, ${accent}30, transparent 55%), #0c1020` }}>
            <div className="sc-card-head"><span className="mono">NEBULA AUDIO</span><span className="sc-cart">🛒</span></div>
            <Headphones />
            <h3 className="sc-card-title">{title || 'Nebula X1'}</h3>
            <p className="sc-card-sub">Spatial sound. Cosmic silence.</p>
            <div className="sc-card-row">
              <span className="sc-price">${price}</span>
              <span className="sc-buy" style={{ background: `linear-gradient(92deg, ${accent}, #3b82f6)` }}>Add to cart</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ScrollStory() {
  const trackRef = useRef(null);
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    if (mq.matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const next = total > 0 ? clamp(-el.getBoundingClientRect().top / total) * 8 : 0;
      setP((prev) => (Math.abs(prev - next) > 0.0015 ? next : prev));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const active = Math.round(p);
  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (i / 8) * total;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  if (reduced) {
    return (
      <>
        <section className="section sc-static">
          <div className="wrap">
            <p className="chapter-num">01 — THE TRANSFORMATION</p>
            <h2 className="h-lg mt-s">One card. <span className="grad-text">Every language.</span></h2>
            {STEPS.map((s, i) => (
              <div key={s.id} className="sc-static-row">
                <StepText step={s} active style={{ position: 'relative', opacity: 1 }} />
                <Stage p={i} />
              </div>
            ))}
          </div>
        </section>
        <Playground />
      </>
    );
  }

  return (
    <>
      <section className="sc-section" aria-label="One card, every language — scroll story">
        <div className="sc-track" ref={trackRef}>
          <div className="sc-sticky">
            <div className="sc-text">
              <p className="chapter-num sc-chapter">01 — THE TRANSFORMATION</p>
              {STEPS.map((s, i) => {
                const d = i - p;
                return (
                  <StepText key={s.id} step={s} active={active === i} style={{
                    opacity: clamp(1 - Math.abs(d) * 1.7),
                    transform: `translateY(${d * 46}px)`,
                    pointerEvents: active === i ? 'auto' : 'none',
                    visibility: Math.abs(d) > 0.75 ? 'hidden' : 'visible',
                  }} />
                );
              })}
            </div>
            <Stage p={p} />
            <nav className="sc-rail" aria-label="Scroll story steps">
              <span className="sc-rail-line"><i style={{ height: `${(p / 8) * 100}%` }} /></span>
              {STEPS.map((s, i) => (
                <button key={s.id} type="button" onClick={() => goTo(i)}
                  className={active === i ? 'on' : ''} aria-current={active === i ? 'step' : undefined}
                  style={{ '--sc': s.color }}>
                  <span className="sc-rail-dot" /><span className="sc-rail-label">{s.rail}</span>
                </button>
              ))}
            </nav>
            <div className="sc-progress" aria-hidden="true"><i style={{ width: `${(p / 8) * 100}%` }} /></div>
          </div>
        </div>
      </section>
      <Playground />
    </>
  );
}
