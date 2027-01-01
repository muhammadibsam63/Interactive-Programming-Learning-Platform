# CODEVERSE X — Express Backend

All backend code lives in this `backend/` folder: Node.js + Express + Mongoose.
The Next.js frontend calls this API via `NEXT_PUBLIC_API_URL`.

## Run locally
```bash
cd backend
npm install
cp .env.example .env   # fill values; empty = labelled demo data layer
npm run dev            # http://localhost:4000/api/health
npm test
```

## Endpoints (base `/api`)
| Route | Purpose |
| --- | --- |
| `GET /health` | Service, database/AI/email mode, course/lesson counts |
| `GET/POST /auth` | Session, signup, login, logout, verify, resend, forgot, reset |
| `GET/POST /ai` | AI Mentor (OpenRouter proxy; labelled Basic Tutor without key) |
| `GET /courses`, `GET /courses/:slug` | 11 courses / 66 lessons catalogue |
| `GET /missions`, `GET /arena`, `POST /arena/result` | Missions and arena games |
| `GET/POST /progress`, `GET /leaderboard` | Lesson progress, XP, leaderboard |
| `POST /contact` | Contact messages |
| `GET /admin`, `POST /admin/courses`, `DELETE /admin/courses/:slug` | Admin (role-checked server-side) |

## Environment
`MONGODB_URI`, `SESSION_SECRET`, `OPENROUTER_API_KEY`, `BREVO_API_KEY`,
`BREVO_SENDER_EMAIL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `FRONTEND_URL`,
`CORS_ORIGINS`. Without Mongo/OpenRouter/Brevo the API runs the same labelled
demo data layer as before — nothing is faked. Session cookie is HttpOnly,
`SameSite=None; Secure` in production for the cross-domain frontend, CORS is
restricted to the frontend origins, mutations from other origins are rejected.
