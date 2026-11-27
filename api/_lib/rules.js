// Who may write what. The browser sends whole values; the server keeps only what the signed-in user is allowed to change.
import { fail } from './http.js';
import { getKv, setKv } from './db.js';
import { externalize } from './blob.js';

const FIXED = ['ojt_users', 'ojt_custom_jobs', 'ojt_job_overrides', 'ojt_deleted_job_ids', 'ojt_company_profiles', 'ojt_company_posts'];
const PREFIXES = ['ojt_apps_', 'ojt_notifs_', 'ojt_saved_', 'ojt_chat_', 'ojt_dtr|'];
export const validKey = (k) => typeof k === 'string' && k.length < 200 && (FIXED.includes(k) || PREFIXES.some((p) => k.startsWith(p)));

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const arr = (v) => (Array.isArray(v) ? v : []);
const entries = (o) => Object.entries(isObj(o) ? o : {}).filter(([k]) => !['__proto__', 'constructor', 'prototype'].includes(k));
const STATUSES = ['Reviewing', 'Accepted', 'Declined'];
const BLOCKED = new Set(['email', 'hash', 'pass', 'seca', 'secq', 'isCompanyAdmin', 'isSiteAdmin', 'verification', 'regType', 'regNo', 'proof', 'submittedAt', 'consentAt']);

export async function applyWrite(sql, me, key, raw) {
  const value = JSON.parse(JSON.stringify(raw));
  const d = me.data;
  const isCo = !!d.isCompanyAdmin, isAdmin = !!d.isSiteAdmin, verified = d.verification === 'verified';
  const jobs = await getKv(sql, 'ojt_custom_jobs', []);
  const owned = new Set(jobs.filter((j) => j.coEmail === me.email).map((j) => j.id));

  if (key === 'ojt_users') {
    for (const [email, inc] of entries(value)) {
      if (!isObj(inc)) continue;
      const rows = await sql`SELECT data FROM users WHERE email = ${email}`;
      if (!rows.length) continue;
      let next = rows[0].data;
      if (email === me.email) {
        next = { ...next };
        for (const [k, v] of entries(inc)) {
          if (BLOCKED.has(k)) continue;
          if (v === null || ['string', 'number', 'boolean'].includes(typeof v)) next[k] = typeof v === 'string' ? v.slice(0, 2000000) : v;
        }
        next = await externalize(next);
      } else if (isAdmin && ['verified', 'rejected', 'pending'].includes(inc.verification) && next.isCompanyAdmin) {
        next = { ...next, verification: inc.verification };
      } else continue;
      await sql`UPDATE users SET data = ${JSON.stringify(next)}::jsonb WHERE email = ${email}`;
    }
    return;
  }

  if (key === 'ojt_custom_jobs') {
    if (!isCo) throw fail(403, 'Only company accounts can post openings.');
    if (!verified) throw fail(403, 'Your company is not verified yet.');
    const mine = arr(value).filter((j) => isObj(j) && typeof j.id === 'string' && j.id.length < 80).slice(0, 10).map((j) => ({ ...j, coEmail: me.email }));
    return setKv(sql, key, [...jobs.filter((j) => j.coEmail !== me.email), ...mine]);
  }

  if (key === 'ojt_job_overrides' || key === 'ojt_deleted_job_ids') {
    if (!isCo) throw fail(403, 'Not allowed.');
    const cur = await getKv(sql, key, key === 'ojt_deleted_job_ids' ? [] : {});
    if (key === 'ojt_deleted_job_ids') return setKv(sql, key, [...new Set([...cur, ...arr(value).filter((id) => owned.has(id))])]);
    const out = { ...cur };
    for (const [id, o] of entries(value)) if (owned.has(id) && isObj(o)) out[id] = o;
    return setKv(sql, key, out);
  }

  if (key === 'ojt_company_profiles' || key === 'ojt_company_posts') {
    if (!isCo) throw fail(403, 'Only company accounts can edit this.');
    const cur = await getKv(sql, key, {});
    const out = { ...cur };
    const mine = isObj(value) ? value[me.email] : undefined;
    if (mine === undefined) delete out[me.email]; else out[me.email] = await externalize(mine);
    return setKv(sql, key, out);
  }

  if (key.startsWith('ojt_apps_')) {
    const owner = key.slice(9);
    const cur = arr(await getKv(sql, key, []));
    if (owner === me.email && !isCo && !isAdmin) {
      const seen = new Set();
      const out = [];
      for (const a of arr(value)) {
        if (!isObj(a) || typeof a.jobId !== 'string' || seen.has(a.jobId)) continue;
        const old = cur.find((x) => x.jobId === a.jobId);
        if (old && !(old.status === 'Declined' && a.date !== old.date)) { out.push(old); seen.add(a.jobId); continue; }
        if (!jobs.some((j) => j.id === a.jobId)) continue;
        out.push({ ...a, status: 'Reviewing', date: new Date().toISOString() });
        seen.add(a.jobId);
      }
      return setKv(sql, key, out.slice(0, 100));
    }
    if (isCo) {
      const out = cur.map((a) => {
        const inc = arr(value).find((x) => isObj(x) && x.jobId === a.jobId);
        return inc && owned.has(a.jobId) && STATUSES.includes(inc.status) ? { ...a, status: inc.status } : a;
      });
      return setKv(sql, key, out);
    }
    throw fail(403, 'Not allowed.');
  }

  if (key.startsWith('ojt_notifs_')) {
    const owner = key.slice(11);
    const cur = arr(await getKv(sql, key, []));
    const clean = (n) => ({ id: str(n.id, 60) || 'n' + Date.now(), text: str(n.text, 500), time: str(n.time, 40) || new Date().toISOString(), read: !!n.read, tag: str(n.tag, 80) });
    if (owner === me.email) return setKv(sql, key, arr(value).filter((n) => isObj(n) && typeof n.text === 'string').slice(0, 200).map(clean));
    let related = isAdmin;
    if (!related && isCo) related = arr(await getKv(sql, 'ojt_apps_' + owner, [])).some((a) => owned.has(a.jobId));
    if (!related && !isCo) {
      const mine = arr(await getKv(sql, 'ojt_apps_' + me.email, []));
      related = jobs.some((j) => j.coEmail === owner && mine.some((a) => a.jobId === j.id));
    }
    if (!related) throw fail(403, 'Not allowed.');
    const ids = new Set(cur.map((n) => n.id));
    const fresh = arr(value).filter((n) => isObj(n) && typeof n.text === 'string' && !ids.has(n.id)).slice(0, 3).map((n) => ({ ...clean(n), time: new Date().toISOString(), read: false }));
    return setKv(sql, key, [...fresh, ...cur].slice(0, 200));
  }

  if (key.startsWith('ojt_saved_')) {
    if (key.slice(10) !== me.email) throw fail(403, 'Not allowed.');
    return setKv(sql, key, arr(value).filter((x) => typeof x === 'string').slice(0, 500));
  }

  if (key.startsWith('ojt_chat_') || key.startsWith('ojt_dtr|')) {
    const isChat = key.startsWith('ojt_chat_');
    const [jobId, student] = isChat ? key.slice(9).split('|') : key.slice(8).split('|');
    const asStudent = student === me.email, asCompany = isCo && owned.has(jobId);
    if (!asStudent && !asCompany) throw fail(403, 'Not allowed.');
    const cur = arr(await getKv(sql, key, []));

    if (isChat) {
      const role = asStudent ? 'student' : 'company';
      const sig = (m) => m.from + '|' + m.date + '|' + m.text;
      const seen = new Set(cur.map(sig));
      const add = arr(value).filter((m) => isObj(m) && m.from === role && typeof m.text === 'string' && m.text.trim())
        .map((m) => ({ from: role, text: str(m.text, 1000), date: isNaN(Date.parse(m.date)) ? new Date().toISOString() : str(m.date, 40) }))
        .filter((m) => !seen.has(sig(m))).slice(0, 20);
      return setKv(sql, key, [...cur, ...add].slice(-500));
    }

    if (asStudent) {
      const accepted = arr(await getKv(sql, 'ojt_apps_' + me.email, [])).some((a) => a.jobId === jobId && a.status === 'Accepted');
      const incIds = new Set(arr(value).map((e) => e && e.id));
      const have = new Set(cur.map((e) => e.id));
      const kept = cur.filter((e) => e.verified || incIds.has(e.id));
      const fresh = accepted ? arr(value).filter((e) => isObj(e) && typeof e.id === 'string' && !have.has(e.id)).slice(0, 31).map((e) => ({ id: str(e.id, 60), date: str(e.date, 20), tin: str(e.tin, 10), tout: str(e.tout, 10), hours: Math.min(24, Math.max(0, Number(e.hours) || 0)), verified: false })) : [];
      return setKv(sql, key, [...kept, ...fresh]);
    }
    return setKv(sql, key, cur.map((e) => {
      const inc = arr(value).find((x) => isObj(x) && x.id === e.id);
      return inc && typeof inc.verified === 'boolean' ? { ...e, verified: inc.verified } : e;
    }));
  }

  throw fail(400, 'Unknown key.');
}
