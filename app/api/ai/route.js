import { json, rateLimit, config, readSession, db } from '@/lib/server';
import { basicTutor, MODES } from '@/lib/tutor';

const SYSTEM = `You are the CODEVERSE X AI Coding Mentor — a world-class programming teacher.
Teach clearly with real code examples. Match the student's language (English, Urdu or Roman Urdu).
Be warm and encouraging, never fabricate APIs or results. Keep answers focused and complete.
Use markdown with fenced code blocks.`;

export async function GET() {
  return json({ mode: config.openrouter ? 'ai' : 'basic', modes: MODES.map((m) => m.id) });
}

export async function POST(req) {
  if (!rateLimit(req, 'ai', 30)) return json({ error: 'Rate limit reached. Please wait a moment.' }, 429);
  const body = await req.json().catch(() => ({}));
  const message = String(body.message || '').trim().slice(0, 6000);
  const mode = MODES.some((m) => m.id === body.mode) ? body.mode : 'teach';
  if (!message) return json({ error: 'Please type a question first.' }, 400);
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!config.openrouter) {
    return json({ reply: basicTutor(message, mode), mode: 'basic', model: 'CODEVERSE Basic Tutor' });
  }
  const models = [process.env.OPENROUTER_MODEL, 'openrouter/free'].filter(Boolean);
  let lastErr = null;
  for (const model of models) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://codeverse-x.vercel.app',
          'X-Title': 'CODEVERSE X',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: `${SYSTEM}\nCurrent mentor mode: ${mode}.` },
            ...history.filter((h) => h && h.content).map((h) => ({ role: h.role === 'user' ? 'user' : 'assistant', content: String(h.content).slice(0, 4000) })),
            { role: 'user', content: message },
          ],
          max_tokens: 1400, temperature: 0.65,
        }),
        signal: AbortSignal.timeout(55000),
      });
      if (!res.ok) { lastErr = `provider ${res.status}`; continue; }
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (!reply) { lastErr = 'empty reply'; continue; }
      const session = readSession(req);
      const m = await db().catch(() => null);
      if (m && session) m.Conversation.create({ userEmail: session.email, mode, messages: [{ role: 'user', content: message }, { role: 'assistant', content: reply }] }).catch(() => {});
      return json({ reply, mode: 'ai', model: data.model || model, usage: data.usage || null });
    } catch (e) { lastErr = e.name || 'network'; }
  }
  // Honest fallback — never pretend the AI answered.
  return json({
    reply: basicTutor(message, mode), mode: 'basic-fallback',
    note: `Full AI is temporarily unavailable (${lastErr}). Answered by the Basic Tutor instead.`,
  });
}
