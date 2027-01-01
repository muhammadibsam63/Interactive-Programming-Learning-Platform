# CODEVERSE X — Enter the Universe

A futuristic, interactive programming education platform: real-time 3D galaxy
homepage with eight learning worlds, 11 courses / 66 lessons (English + Roman
Urdu), an AI Coding Mentor, a Monaco Code Lab, step-through programming
simulations, developer missions with automated tests, a coding gaming arena,
gamification (XP, levels, streaks, achievements, certificates), a student
dashboard and a full admin control center.

**Designed & Engineered by Md. Ibsam** — muhammadibsam63@gmail.com ·
WhatsApp +92 322 8742404 · Instagram @muhammad_ibsam_09

## Stack
Frontend: Next.js (App Router, JavaScript) · React · Three.js · GSAP · Monaco
Backend: **Express in the separate `backend/` folder** (Node.js + Mongoose),
deployed as its own API service; frontend calls it via `NEXT_PUBLIC_API_URL`.
MongoDB/OpenRouter/Brevo optional with labelled demo mode.

## Run locally
```bash
npm install
npm run dev
# backend (separate terminal)
cd backend && npm install && npm run dev
```

## Environment variables (Vercel → Settings → Environment Variables)
| Variable | Purpose | Without it |
| --- | --- | --- |
| `MONGODB_URI` | MongoDB Atlas persistence | Demo data layer in the browser (labelled in UI) |
| `OPENROUTER_API_KEY` | Full AI mentor | Built-in Basic Tutor (labelled "Basic mode") |
| `SESSION_SECRET` | Session cookie signing | Dev fallback secret |
| `BREVO_API_KEY` + `BREVO_SENDER_EMAIL` | Verification/reset emails | Demo codes shown on screen (labelled) |
| `ADMIN_EMAIL` + `ADMIN_PASSWORD` | Real admin account | Demo admin account only |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG/sitemap base | Default vercel.app URL |

## Demo accounts (public, for testing)
- Student: `student@codeverse.demo` / `student123` (one-tap card on /login)
- Admin: `admin@codeverse.demo` / `admin123` (one-tap card on /login)

## Honest labels
No fake statistics, no pretend AI, no dead buttons. Anything not configured
(AI, email, database) is clearly labelled in the UI and degrades to a working
demo mode instead of faking success.
