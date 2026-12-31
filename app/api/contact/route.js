import { json, rateLimit, db } from '@/lib/server';
export async function POST(req) {
  if (!rateLimit(req, 'contact', 10)) return json({ error: 'Too many messages. Please wait a minute.' }, 429);
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim(), email = String(b.email || '').trim(), message = String(b.message || '').trim();
  if (name.length < 2) return json({ error: 'Please enter your name.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please enter a valid email.' }, 400);
  if (message.length < 10) return json({ error: 'Message must be at least 10 characters.' }, 400);
  const m = await db().catch(() => null);
  if (m) await m.Report.create({ userEmail: email, subject: String(b.subject || 'Contact'), message, status: 'open' });
  return json({ ok: true, stored: m ? 'database' : 'demo-layer' });
}
