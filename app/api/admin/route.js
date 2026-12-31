import { json, readSession, users, config } from '@/lib/server';
// Server-side role check for admin data. Content CRUD in demo mode lives in the
// browser data layer; with MongoDB configured these endpoints serve real records.
export async function GET(req) {
  const s = readSession(req);
  if (!s || s.role !== 'admin') return json({ error: 'Admin access required.' }, 403);
  const list = [...users.values()].map((u) => ({ id: u.id, name: u.name, email: u.email, username: u.username, role: u.role, verified: u.verified, demo: !!u.demo, createdAt: u.createdAt }));
  return json({ users: list, config });
}
