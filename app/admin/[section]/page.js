'use client';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Shell from '@/components/Shell';
import { Modal, Empty } from '@/components/Chrome';
import { useStore, update, toast, audit, fmtDate } from '@/lib/store';
import { ADMIN_SECTIONS, ensureAdmin } from '@/lib/adminData';
import { courses, missions } from '@/lib/data';

const PAGE = 10;

export default function AdminSection() {
  const { section } = useParams();
  const state = useStore();
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState(null);
  const [editing, setEditing] = useState(null); // record or 'new'
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [health, setHealth] = useState(null);
  const [aiForm, setAiForm] = useState({ model: 'openrouter/free', temperature: '0.65', maxTokens: '1400' });
  const [settingsForm, setSettingsForm] = useState({ siteName: 'CODEVERSE X', tagline: 'Enter the Universe', maintenance: false, signups: true });

  useEffect(() => {
    update((s) => {
      ensureAdmin(s);
      if (s.aiSettings) setAiForm(s.aiSettings);
      if (s.settings) setSettingsForm(s.settings);
    });
    apiFetch('/api/health').then((r) => r.json()).then(setHealth).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { setPage(1); setQ(''); }, [section]);

  const cfg = ADMIN_SECTIONS[section];

  const rows = useMemo(() => {
    if (!cfg || !state.adminData) return [];
    let list = state.adminData[section] || [];
    if (q) list = list.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
    if (sortKey) list = [...list].sort((a, b) => String(a[sortKey] ?? '').localeCompare(String(b[sortKey] ?? ''), undefined, { numeric: true }));
    return list;
  }, [cfg, state.adminData, section, q, sortKey]);

  if (section === 'analytics') {
    const a = state.adminData;
    const week = [...Array(7)].map((_, i) => {
      const d = new Date(Date.now() - (6 - i) * 864e5);
      const key = d.toISOString().slice(0, 10);
      return { label: d.toLocaleDateString('en', { weekday: 'short' }),
        xp: state.xpLog.filter((x) => x.at.slice(0, 10) === key).reduce((n, x) => n + x.amount, 0) };
    });
    const max = Math.max(50, ...week.map((w) => w.xp));
    return (
      <Shell kind="admin" title="Analytics" sub="Learning activity recorded in this browser's data layer.">
        <div className="grid g4">
          {[[a?.users.length ?? 0, 'Users'], [Object.keys(state.completed).length, 'Lessons completed'],
            [Object.keys(state.missionsDone).length, 'Missions passed'], [state.conversations.length, 'AI conversations']].map(([n, l]) => (
            <div key={l} className="glass card"><p className="stat-num">{n}</p><p className="muted small mt-s">{l}</p></div>
          ))}
        </div>
        <div className="glass card mt-m" style={{ padding: 30, marginTop: 22 }}>
          <h3 style={{ fontSize: 20 }}>XP issued — last 7 days</h3>
          <div className="chart-bars">
            {week.map((w) => (
              <div key={w.label} className="col"><span className="small muted">{w.xp || ''}</span>
                <div className="bar" style={{ height: `${Math.max(4, (w.xp / max) * 78)}%` }} />
                <span className="small muted">{w.label}</span></div>
            ))}
          </div>
        </div>
        <div className="glass card" style={{ padding: 30, marginTop: 22 }}>
          <h3 style={{ fontSize: 20, marginBottom: 16 }}>Content inventory</h3>
          {[['Courses', courses.length], ['Missions', missions.length], ['Quiz questions', a?.questions.length ?? 0], ['Blog posts', a?.blog.length ?? 0]].map(([l, n]) => (
            <div key={l} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="small">{l}</span><b>{n}</b></div>
              <div className="progress"><i style={{ width: `${Math.min(100, n * 3)}%` }} /></div>
            </div>
          ))}
          <p className="small muted mt-s">Connect MongoDB Atlas (MONGODB_URI) for cross-user production analytics.</p>
        </div>
      </Shell>
    );
  }

  if (section === 'ai-settings') {
    return (
      <Shell kind="admin" title="AI Settings" sub="Mentor provider configuration. Keys live only in environment variables — never in the browser.">
        <div className="glass card" style={{ padding: 30, maxWidth: 680 }}>
          <p className="small"><b>Provider status:</b>{' '}
            <span className={health?.ai === 'openrouter' ? 'chip green' : 'chip amber'}>
              {health ? (health.ai === 'openrouter' ? 'OpenRouter connected — full AI mode' : 'Basic mode — OPENROUTER_API_KEY not set') : 'Checking…'}</span></p>
          <p className="muted small mt-s">To enable full AI, add <span className="mono">OPENROUTER_API_KEY</span> in Vercel → Settings → Environment Variables, then redeploy. The mentor switches automatically and falls back honestly if the provider fails.</p>
          <div className="field mt-m"><label>Model (router alias recommended)</label>
            <input className="input mono" value={aiForm.model} onChange={(e) => setAiForm({ ...aiForm, model: e.target.value })} /></div>
          <div className="grid g2" style={{ gap: 14 }}>
            <div className="field"><label>Temperature</label>
              <input className="input" value={aiForm.temperature} onChange={(e) => setAiForm({ ...aiForm, temperature: e.target.value })} /></div>
            <div className="field"><label>Max tokens</label>
              <input className="input" value={aiForm.maxTokens} onChange={(e) => setAiForm({ ...aiForm, maxTokens: e.target.value })} /></div>
          </div>
          <button className="btn btn-primary" disabled={busy} onClick={() => {
            setBusy(true);
            setTimeout(() => {
              update((s) => { s.aiSettings = aiForm; audit(s, 'AI settings updated', `model=${aiForm.model}`); });
              setBusy(false);
              toast('AI settings saved. Model applies via OPENROUTER_MODEL env on next deploy.');
            }, 350);
          }}>{busy ? <><span className="spin" /> Saving…</> : 'Save AI Settings'}</button>
          <Link href="/ai-mentor" className="btn btn-ghost" style={{ marginLeft: 11 }}>Test Mentor</Link>
        </div>
      </Shell>
    );
  }

  if (section === 'settings') {
    return (
      <Shell kind="admin" title="Platform Settings" sub="Brand and platform switches.">
        <div className="glass card" style={{ padding: 30, maxWidth: 680 }}>
          <div className="field"><label>Site name</label>
            <input className="input" value={settingsForm.siteName} onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })} /></div>
          <div className="field"><label>Tagline</label>
            <input className="input" value={settingsForm.tagline} onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })} /></div>
          <label className="check" style={{ marginBottom: 14 }}>
            <input type="checkbox" checked={settingsForm.signups} onChange={(e) => setSettingsForm({ ...settingsForm, signups: e.target.checked })} />
            Allow new signups
          </label>
          <label className="check" style={{ marginBottom: 22 }}>
            <input type="checkbox" checked={settingsForm.maintenance} onChange={(e) => setSettingsForm({ ...settingsForm, maintenance: e.target.checked })} />
            Maintenance mode (recorded; enforce at deploy level)
          </label>
          <button className="btn btn-primary" disabled={busy} onClick={() => {
            setBusy(true);
            setTimeout(() => {
              update((s) => { s.settings = settingsForm; audit(s, 'Platform settings updated', settingsForm.siteName); });
              setBusy(false);
              toast('Platform settings saved.');
            }, 350);
          }}>{busy ? <><span className="spin" /> Saving…</> : 'Save Settings'}</button>
          <div className="glass" style={{ padding: 18, borderRadius: 14, marginTop: 26 }}>
            <b className="small">Environment checklist</b>
            <p className="small muted mt-s mono" style={{ lineHeight: 2 }}>
              MONGODB_URI · OPENROUTER_API_KEY · SESSION_SECRET<br />
              BREVO_API_KEY · BREVO_SENDER_EMAIL · ADMIN_EMAIL · ADMIN_PASSWORD
            </p>
            <p className="small muted">Set these in Vercel Environment Variables. Current status is on the Admin overview.</p>
          </div>
        </div>
      </Shell>
    );
  }

  if (section === 'activity-logs') {
    return (
      <Shell kind="admin" title="Activity Logs" sub="Every admin action, audited.">
        {state.audit.length === 0
          ? <Empty title="No admin activity yet" body="Create, edit, publish or delete content — each action is recorded here with who and when." />
          : <div className="table-wrap"><table>
              <thead><tr><th>Action</th><th>Detail</th><th>By</th><th>Date</th></tr></thead>
              <tbody>{state.audit.map((x) => (
                <tr key={x.id}><td><b>{x.action}</b></td><td className="muted">{x.detail}</td><td className="muted">{x.by}</td><td className="muted">{fmtDate(x.at)}</td></tr>
              ))}</tbody></table></div>}
      </Shell>
    );
  }

  if (!cfg) return (
    <Shell kind="admin" title="Unknown section">
      <Empty title="This admin page does not exist" body="Return to the control center overview."
        action={<Link href="/admin" className="btn btn-primary">Admin Overview</Link>} />
    </Shell>
  );

  const pageRows = rows.slice((page - 1) * PAGE, page * PAGE);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const labelOf = (r) => r.title || r.name || r.question || r.email || r.id;

  const openNew = () => { setForm(Object.fromEntries(cfg.form.map(([k]) => [k, k === 'status' ? 'published' : '']))); setEditing('new'); };
  const openEdit = (r) => { setForm({ ...r }); setEditing(r); };
  const save = () => {
    const first = cfg.form[0][0];
    if (!String(form[first] || '').trim()) { toast(`Please fill in ${cfg.form[0][1]}.`, 'error'); return; }
    setBusy(true);
    setTimeout(() => {
      update((s) => {
        ensureAdmin(s);
        const list = s.adminData[section];
        if (editing === 'new') {
          const rec = { ...form, id: section + '-' + Date.now().toString(36) };
          list.unshift(rec);
          audit(s, `${cfg.title} created`, labelOf(rec));
        } else {
          const i = list.findIndex((r) => r.id === editing.id);
          if (i >= 0) list[i] = { ...list[i], ...form };
          audit(s, `${cfg.title} updated`, labelOf(form));
        }
      });
      setBusy(false);
      setEditing(null);
      toast(editing === 'new' ? `${cfg.title.slice(0, -1)} created successfully.` : 'Changes saved successfully.');
    }, 350);
  };
  const remove = (r) => {
    if (!confirm(`Delete "${labelOf(r)}"? This cannot be undone.`)) return;
    update((s) => {
      ensureAdmin(s);
      s.adminData[section] = s.adminData[section].filter((x) => x.id !== r.id);
      audit(s, `${cfg.title} deleted`, labelOf(r));
    });
    toast('Deleted successfully.');
  };
  const toggleStatus = (r) => {
    const next = r.status === 'published' ? 'draft' : 'published';
    update((s) => {
      ensureAdmin(s);
      const rec = s.adminData[section].find((x) => x.id === r.id);
      if (rec) rec.status = next;
      audit(s, next === 'published' ? 'Published' : 'Unpublished', labelOf(r));
    });
    toast(next === 'published' ? 'Published.' : 'Moved to draft.');
  };
  const exportCsv = () => {
    const head = cfg.fields.map(([, l]) => l).join(',');
    const body = rows.map((r) => cfg.fields.map(([k]) => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([head + '\n' + body], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `codeverse-${section}.csv`; a.click();
    URL.revokeObjectURL(a.href);
    toast(`Exported ${rows.length} rows to CSV.`);
  };

  return (
    <Shell kind="admin" title={cfg.title} sub={`Manage ${cfg.title.toLowerCase()} — create, edit, publish, delete. Every action is audited.`}
      action={<button className="btn btn-primary btn-sm" onClick={openNew}>+ New {cfg.title.replace(/s$/, '')}</button>}>
      <div className="toolbar">
        <input className="input" placeholder={`Search ${cfg.title.toLowerCase()}…`} value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1); }} aria-label="Search" />
        <span className="chip">{rows.length} records</span>
        <button className="btn btn-ghost btn-sm" onClick={exportCsv}>Export CSV</button>
      </div>
      {pageRows.length === 0
        ? <Empty title={`No ${cfg.title.toLowerCase()} found`} body={q ? `Nothing matches "${q}".` : 'Create the first record to get started.'}
            action={<button className="btn btn-primary" onClick={openNew}>+ New {cfg.title.replace(/s$/, '')}</button>} />
        : (
          <>
            <div className="table-wrap">
              <table>
                <thead><tr>
                  {cfg.fields.map(([k, label]) => (
                    <th key={k}><button style={{ font: 'inherit', color: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}
                      onClick={() => setSortKey(k)}>{label}{sortKey === k ? ' ↑' : ''}</button></th>
                  ))}
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr></thead>
                <tbody>
                  {pageRows.map((r) => (
                    <tr key={r.id}>
                      {cfg.fields.map(([k]) => (
                        <td key={k} style={{ maxWidth: 320 }}>
                          {k === 'status'
                            ? <span className={`chip ${r[k] === 'published' || r[k] === 'active' || r[k] === 'issued' ? 'green' : r[k] === 'open' ? 'amber' : ''}`}>{r[k] || '—'}</span>
                            : <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{String(r[k] ?? '—')}</span>}
                        </td>
                      ))}
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        {'status' in r && (r.status === 'published' || r.status === 'draft') && (
                          <button className="btn btn-ghost btn-sm" style={{ marginRight: 7 }} onClick={() => toggleStatus(r)}>
                            {r.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                        )}
                        <button className="btn btn-ghost btn-sm" style={{ marginRight: 7 }} onClick={() => openEdit(r)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => remove(r)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 18, justifyContent: 'flex-end' }}>
              <span className="small muted">Page {page} of {pages}</span>
              <button className="btn btn-ghost btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Prev</button>
              <button className="btn btn-ghost btn-sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next →</button>
            </div>
          </>
        )}

      {editing && (
        <Modal title={editing === 'new' ? `New ${cfg.title.replace(/s$/, '')}` : `Edit ${cfg.title.replace(/s$/, '')}`} onClose={() => setEditing(null)}>
          {cfg.form.map(([k, label]) => (
            <div key={k} className="field">
              <label>{label}</label>
              <input className="input" value={form[k] ?? ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
            </div>
          ))}
          <div style={{ display: 'flex', gap: 11, marginTop: 8 }}>
            <button className="btn btn-primary" style={{ flex: 1 }} disabled={busy} onClick={save}>
              {busy ? <><span className="spin" /> Saving…</> : editing === 'new' ? 'Create' : 'Save Changes'}
            </button>
            <button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}
