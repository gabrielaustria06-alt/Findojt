import crypto from 'node:crypto';
import { getDb } from '../_lib/db.js';
import { currentUser } from '../_lib/auth.js';
import { fail, route } from '../_lib/http.js';

// Public view of a user. Never includes the recovery question, and the proof photo only for the owner or staff.
const view = (d, full) => {
  const { secq, proof, ...rest } = d;
  return full && proof ? { ...rest, proof } : rest;
};

export default route(async (req, res) => {
  if (req.method !== 'GET') throw fail(405, 'Method not allowed.');
  const sql = await getDb();
  const me = await currentUser(req, sql);
  const kv = Object.fromEntries((await sql`SELECT k, v FROM kv`).map((r) => [r.k, r.v]));
  const jobs = kv.ojt_custom_jobs || [];
  const mine = new Set(jobs.filter((j) => j.coEmail === me.email).map((j) => j.id));
  const people = Object.fromEntries((await sql`SELECT email, data FROM users`).map((r) => [r.email, r.data]));

  const out = {
    ojt_session: me.email,
    ojt_users: { [me.email]: view(me.data, true) },
    ojt_custom_jobs: jobs,
    ojt_job_overrides: kv.ojt_job_overrides || {},
    ojt_deleted_job_ids: kv.ojt_deleted_job_ids || [],
    ojt_company_profiles: kv.ojt_company_profiles || {},
    ojt_company_posts: kv.ojt_company_posts || {}
  };

  for (const [k, v] of Object.entries(kv)) {
    if (k === 'ojt_notifs_' + me.email || k === 'ojt_saved_' + me.email) out[k] = v;
    else if (k.startsWith('ojt_apps_')) {
      const owner = k.slice(9);
      if (owner === me.email) out[k] = v;
      else if (mine.size) {
        const theirs = v.filter((a) => mine.has(a.jobId));
        if (theirs.length && people[owner]) { out[k] = theirs; out.ojt_users[owner] = view(people[owner], false); }
      }
    } else if (k.startsWith('ojt_chat_') || k.startsWith('ojt_dtr|')) {
      const [jobId, student] = k.startsWith('ojt_chat_') ? k.slice(9).split('|') : k.slice(8).split('|');
      if (student === me.email || mine.has(jobId)) out[k] = v;
    }
  }
  if (me.data.isSiteAdmin) for (const [email, d] of Object.entries(people)) out.ojt_users[email] = view(d, true);

  const body = JSON.stringify(out);
  const etag = '"' + crypto.createHash('sha1').update(body).digest('hex') + '"';
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'private, no-cache');
  res.setHeader('Vary', 'Cookie, Authorization');
  if (req.headers['if-none-match'] === etag) return res.status(304).end();
  res.setHeader('Content-Type', 'application/json');
  res.status(200).send(body);
});
