import { json, config } from '@/lib/server';
export async function GET() {
  return json({ ok: true, service: 'CODEVERSE X', database: config.mongo ? 'mongodb' : 'demo-layer',
    ai: config.openrouter ? 'openrouter' : 'basic-mode', email: config.brevo ? 'brevo' : 'demo-mode', time: new Date().toISOString() });
}
