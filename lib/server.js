// Server-side auth + optional MongoDB persistence.
// With MONGODB_URI set, users persist in Atlas. Without it, an in-memory store
// (seeded demo accounts) keeps the deployed demo fully functional — labelled in UI.
import crypto from 'crypto';

const SECRET = process.env.SESSION_SECRET || 'codeverse-x-dev-secret-change-in-production';
export const config = {
  mongo: !!process.env.MONGODB_URI,
  openrouter: !!process.env.OPENROUTER_API_KEY,
  brevo: !!(process.env.BREVO_API_KEY && process.env.BREVO_SENDER_EMAIL),
};

export function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
  return { salt, hash };
}
export function verifyPassword(pw, salt, hash) {
  const test = crypto.scryptSync(pw, salt, 64);
  return crypto.timingSafeEqual(test, Buffer.from(hash, 'hex'));
}
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
export function signSession(user) {
  const payload = b64({ sub: user.id, email: user.email, role: user.role, name: user.name, exp: Date.now() + 7 * 864e5 });
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}
export function readSession(req) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/cvx_session=([^;]+)/);
  if (!m) return null;
  const [payload, sig] = m[1].split('.');
  if (!payload || !sig) return null;
  const expect = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}
export const sessionCookie = (token) =>
  `cvx_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 86400}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
export const clearCookie = 'cvx_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';

// --- user store ---
const g = globalThis;
if (!g.__cvxUsers) {
  const mk = (id, name, email, username, role, pw) => ({ id, name, email, username, role, verified: true, demo: true, ...hashPassword(pw), createdAt: new Date().toISOString() });
  g.__cvxUsers = new Map([
    ['student@codeverse.demo', mk('demo-student', 'Demo Student', 'student@codeverse.demo', 'demo_student', 'student', process.env.DEMO_STUDENT_PASSWORD || 'student123')],
    ['admin@codeverse.demo', mk('demo-admin', 'Demo Admin', 'admin@codeverse.demo', 'demo_admin', 'admin', process.env.DEMO_ADMIN_PASSWORD || 'admin123')],
  ]);
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const e = process.env.ADMIN_EMAIL.toLowerCase();
    g.__cvxUsers.set(e, { id: 'admin-env', name: 'Administrator', email: e, username: 'admin', role: 'admin', verified: true, ...hashPassword(process.env.ADMIN_PASSWORD), createdAt: new Date().toISOString() });
  }
  g.__cvxCodes = new Map(); // email -> {code, exp, purpose}
  g.__cvxRate = new Map();
}
export const users = g.__cvxUsers;
export const codes = g.__cvxCodes;

export async function db() {
  if (!config.mongo) return null;
  if (g.__cvxMongoose) return g.__cvxMongoose;
  const mongoose = (await import('mongoose')).default;
  if (mongoose.connection.readyState === 0) await mongoose.connect(process.env.MONGODB_URI, { dbName: 'codeverse' });
  const { Schema } = mongoose;
  const defs = {
    User: new Schema({ name: String, email: { type: String, unique: true, index: true }, username: String, role: { type: String, default: 'student' }, salt: String, hash: String, verified: Boolean, xp: { type: Number, default: 0 } }, { timestamps: true }),
    Course: new Schema({ slug: { type: String, unique: true }, title: String, world: String, category: String, level: String, published: { type: Boolean, default: true } }, { timestamps: true }),
    World: new Schema({ slug: { type: String, unique: true }, name: String, color: String }, { timestamps: true }),
    Lesson: new Schema({ slug: String, courseSlug: String, title: String }, { timestamps: true }),
    Enrollment: new Schema({ userEmail: String, courseSlug: String }, { timestamps: true }),
    Progress: new Schema({ userEmail: String, courseSlug: String, lessonSlug: String, xp: Number }, { timestamps: true }),
    Quiz: new Schema({ courseSlug: String, lessonSlug: String, score: Number }, { timestamps: true }),
    Submission: new Schema({ userEmail: String, missionSlug: String, passed: Boolean, xp: Number }, { timestamps: true }),
    Project: new Schema({ userEmail: String, name: String, files: Object }, { timestamps: true }),
    Mission: new Schema({ slug: { type: String, unique: true }, title: String, difficulty: String, xp: Number }, { timestamps: true }),
    Game: new Schema({ slug: { type: String, unique: true }, name: String }, { timestamps: true }),
    XpTransaction: new Schema({ userEmail: String, amount: Number, reason: String, key: { type: String, unique: true, sparse: true } }, { timestamps: true }),
    Achievement: new Schema({ userEmail: String, achievementId: String }, { timestamps: true }),
    Conversation: new Schema({ userEmail: String, mode: String, messages: Array }, { timestamps: true }),
    Notification: new Schema({ userEmail: String, title: String, body: String, read: Boolean }, { timestamps: true }),
    Certificate: new Schema({ userEmail: String, courseSlug: String, code: String }, { timestamps: true }),
    BlogPost: new Schema({ slug: { type: String, unique: true }, title: String, body: Array, published: Boolean }, { timestamps: true }),
    Report: new Schema({ userEmail: String, subject: String, message: String, status: String }, { timestamps: true }),
    AuditLog: new Schema({ by: String, action: String, detail: String }, { timestamps: true }),
    PlatformSetting: new Schema({ key: { type: String, unique: true }, value: Object }, { timestamps: true }),
  };
  g.__cvxMongoose = Object.fromEntries(Object.entries(defs).map(([n, s]) => [n, mongoose.models[n] || mongoose.model(n, s)]));
  return g.__cvxMongoose;
}

export function rateLimit(req, bucket, max = 30, windowMs = 60000) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const arr = (g.__cvxRate.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) return false;
  arr.push(now); g.__cvxRate.set(key, arr);
  return true;
}
export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...headers } });
export const publicUser = (u) => ({ id: u.id || String(u._id), name: u.name, email: u.email, username: u.username, role: u.role, demo: !!u.demo });

export async function sendEmail(to, subject, html) {
  if (!config.brevo) return { sent: false, reason: 'not-configured' };
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'CODEVERSE X' }, to: [{ email: to }], subject, htmlContent: html }),
  });
  return { sent: res.ok, status: res.status };
}
export function makeCode(email, purpose) {
  const code = String(crypto.randomInt(100000, 999999));
  codes.set(`${purpose}:${email}`, { code, exp: Date.now() + 15 * 60000 });
  return code;
}
export function checkCode(email, purpose, code) {
  const rec = codes.get(`${purpose}:${email}`);
  if (!rec || rec.exp < Date.now()) return false;
  if (rec.code !== String(code).trim()) return false;
  codes.delete(`${purpose}:${email}`);
  return true;
}
