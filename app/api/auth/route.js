import { users, hashPassword, verifyPassword, signSession, sessionCookie, clearCookie, readSession, json, publicUser, rateLimit, makeCode, checkCode, sendEmail, config, db } from '@/lib/server';

const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');

async function findUser(email) {
  const models = await db().catch(() => null);
  if (models) {
    const u = await models.User.findOne({ email }).lean();
    if (u) return { ...u, id: String(u._id) };
  }
  return users.get(email) || null;
}
async function saveUser(u) {
  const models = await db().catch(() => null);
  if (models) await models.User.updateOne({ email: u.email }, { $set: u }, { upsert: true });
  users.set(u.email, u);
}

export async function GET(req) {
  const s = readSession(req);
  return json({ user: s ? { id: s.sub, email: s.email, role: s.role, name: s.name } : null, config });
}

export async function POST(req) {
  if (!rateLimit(req, 'auth', 40)) return json({ error: 'Too many attempts. Please wait a minute.' }, 429);
  const body = await req.json().catch(() => ({}));
  const { action } = body;
  const email = String(body.email || '').trim().toLowerCase();

  if (action === 'logout') return json({ ok: true }, 200, { 'Set-Cookie': clearCookie });

  if (action === 'signup') {
    const { name, username, password } = body;
    if (!name?.trim() || name.trim().length < 2) return json({ error: 'Please enter your full name.' }, 400);
    if (!emailOk(email)) return json({ error: 'Please enter a valid email address.' }, 400);
    if (!password || password.length < 6) return json({ error: 'Password must be at least 6 characters.' }, 400);
    if (await findUser(email)) return json({ error: 'An account with this email already exists. Try signing in.' }, 409);
    const user = {
      id: 'u-' + Date.now().toString(36), name: name.trim(), email,
      username: (username || email.split('@')[0]).trim().toLowerCase(),
      role: 'student', verified: false, ...hashPassword(password), createdAt: new Date().toISOString(),
    };
    await saveUser(user);
    const code = makeCode(email, 'verify');
    const mail = await sendEmail(email, 'Verify your CODEVERSE X account',
      `<p>Welcome to CODEVERSE X, ${user.name}.</p><p>Your verification code is <b>${code}</b>. It expires in 15 minutes.</p>`);
    return json({
      user: publicUser(user), emailSent: mail.sent,
      // Demo mode honesty: without Brevo the code is returned so the flow can be completed.
      demoCode: mail.sent ? undefined : code,
      note: mail.sent ? 'Verification code sent to your email.' : 'Email service not configured yet — demo mode shows your code on screen.',
    }, 201, { 'Set-Cookie': sessionCookie(signSession(user)) });
  }

  if (action === 'login') {
    if (!emailOk(email)) return json({ error: 'Please enter a valid email address.' }, 400);
    const user = await findUser(email);
    if (!user || !verifyPassword(String(body.password || ''), user.salt, user.hash))
      return json({ error: 'Invalid email or password.' }, 401);
    return json({ user: publicUser(user), verified: !!user.verified }, 200,
      { 'Set-Cookie': sessionCookie(signSession(user)) });
  }

  if (action === 'verify') {
    if (!checkCode(email, 'verify', body.code)) return json({ error: 'That code is incorrect or expired. Request a new one.' }, 400);
    const user = await findUser(email);
    if (user) { user.verified = true; await saveUser(user); }
    return json({ ok: true });
  }

  if (action === 'resend') {
    const user = await findUser(email);
    if (!user) return json({ error: 'No account found for this email.' }, 404);
    const code = makeCode(email, 'verify');
    const mail = await sendEmail(email, 'Your CODEVERSE X verification code', `<p>Your code is <b>${code}</b>.</p>`);
    return json({ ok: true, emailSent: mail.sent, demoCode: mail.sent ? undefined : code });
  }

  if (action === 'forgot') {
    const user = await findUser(email);
    // Always respond ok to avoid account enumeration; demo mode reveals code only if account exists.
    if (!user) return json({ ok: true, emailSent: false, note: 'If an account exists for this email, a reset code has been issued.' });
    const code = makeCode(email, 'reset');
    const mail = await sendEmail(email, 'Reset your CODEVERSE X password',
      `<p>Your password reset code is <b>${code}</b>. It expires in 15 minutes.</p>`);
    return json({ ok: true, emailSent: mail.sent, demoCode: mail.sent ? undefined : code,
      note: mail.sent ? 'Reset code sent to your email.' : 'Email service not configured yet — demo mode shows your code on screen.' });
  }

  if (action === 'reset') {
    if (!body.password || body.password.length < 6) return json({ error: 'Password must be at least 6 characters.' }, 400);
    if (!checkCode(email, 'reset', body.code)) return json({ error: 'That code is incorrect or expired.' }, 400);
    const user = await findUser(email);
    if (!user) return json({ error: 'Account not found.' }, 404);
    Object.assign(user, hashPassword(body.password));
    await saveUser(user);
    return json({ ok: true });
  }

  return json({ error: 'Unknown action.' }, 400);
}
