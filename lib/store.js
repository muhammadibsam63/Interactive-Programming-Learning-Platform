'use client';
// Client data layer. When MONGODB_URI is configured the API routes persist to
// MongoDB; until then progress persists in this browser (labelled in the UI).
import { useEffect, useState, useCallback } from 'react';

const KEY = 'codeverse-x-v1';
export const DEMO_STUDENT = { id: 'demo-student', name: 'Demo Student', email: 'student@codeverse.demo', username: 'demo_student', role: 'student', demo: true };
export const DEMO_ADMIN = { id: 'demo-admin', name: 'Demo Admin', email: 'admin@codeverse.demo', username: 'demo_admin', role: 'admin', demo: true };

const blank = () => ({
  user: null, users: [], xp: 0, xpLog: [], enrolled: [], completed: {}, quizDone: {},
  missionsDone: {}, games: {}, bookmarks: [], projects: [], notifications: [],
  achievements: [], streak: { count: 0, last: null }, activity: [], dailyClaimed: {},
  prefs: { lang: 'en', goal: '', interests: [], experience: '' },
  adminData: null, audit: [], contact: [], reports: [], settings: null, aiSettings: null,
  conversations: [], certs: [], onboarded: false, verified: {},
});

let cache = null;
const listeners = new Set();
function load() {
  if (cache) return cache;
  try { cache = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { cache = blank(); }
  return cache;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch {}
  listeners.forEach((fn) => fn({ ...cache }));
}
export function getState() { return typeof window === 'undefined' ? blank() : load(); }
export function update(fn) { const s = load(); fn(s); save(); return s; }

export function useStore() {
  const [state, setState] = useState(blank);
  useEffect(() => {
    setState({ ...load() });
    const fn = (s) => setState(s);
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, []);
  return state;
}

// Toasts (global, no provider needed)
export function toast(msg, type = 'success') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('cvx-toast', { detail: { msg, type, id: Date.now() + Math.random() } }));
}

export function levelOf(xp) {
  const level = Math.floor(Math.sqrt(xp / 120)) + 1;
  const cur = 120 * (level - 1) ** 2, next = 120 * level ** 2;
  return { level, into: xp - cur, need: next - cur, pct: Math.min(100, Math.round(((xp - cur) / (next - cur)) * 100)) };
}
export const TITLES = ['Explorer', 'Cadet', 'Coder', 'Builder', 'Developer', 'Engineer', 'Architect', 'Master', 'Legend', 'Universe Conqueror'];
export const titleOf = (xp) => TITLES[Math.min(TITLES.length - 1, levelOf(xp).level - 1)];

function today() { return new Date().toISOString().slice(0, 10); }
export function touchStreak(s) {
  const t = today();
  if (s.streak.last === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  s.streak = { count: s.streak.last === y ? s.streak.count + 1 : 1, last: t };
}
export function awardXP(s, amount, reason, key) {
  if (key && s.xpLog.some((x) => x.key === key)) return false; // duplicate-claim guard
  s.xp += amount;
  s.xpLog.unshift({ amount, reason, key: key || null, at: new Date().toISOString() });
  s.activity.unshift({ text: `+${amount} XP — ${reason}`, at: new Date().toISOString() });
  touchStreak(s);
  checkAchievements(s);
  return true;
}
export function notify(s, title, body) {
  s.notifications.unshift({ id: Date.now() + Math.random(), title, body, read: false, at: new Date().toISOString() });
}
export function checkAchievements(s) {
  const done = Object.keys(s.completed).length;
  const rules = [
    ['first-lesson', done >= 1], ['lessons-5', done >= 5], ['lessons-15', done >= 15],
    ['first-mission', Object.keys(s.missionsDone).length >= 1],
    ['missions-5', Object.keys(s.missionsDone).length >= 5],
    ['xp-500', s.xp >= 500], ['xp-1500', s.xp >= 1500],
    ['streak-3', s.streak.count >= 3], ['game-win', Object.keys(s.games).length >= 1],
    ['course-done', s.certs.length >= 1],
  ];
  for (const [id, ok] of rules) {
    if (ok && !s.achievements.includes(id)) {
      s.achievements.push(id);
      notify(s, 'Achievement unlocked', `You earned a new badge. Open Achievements to see it.`);
    }
  }
}
export const hashPw = (pw) => { // demo-layer obfuscation only; server uses scrypt
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < pw.length; i++) { const c = pw.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  return ((h2 >>> 0).toString(16) + (h1 >>> 0).toString(16));
};
export function audit(s, action, detail) {
  s.audit.unshift({ id: Date.now() + Math.random(), action, detail, by: s.user?.email || 'system', at: new Date().toISOString() });
}
export function useRequireAuth(role) {
  const state = useStore();
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return { state, ready, allowed: !!state.user && (!role || state.user.role === role || state.user.role === 'admin') };
}
export const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
