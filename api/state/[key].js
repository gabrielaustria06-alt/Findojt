import { getDb } from '../_lib/db.js';
import { currentUser } from '../_lib/auth.js';
import { applyWrite, validKey } from '../_lib/rules.js';
import { fail, route, readJson } from '../_lib/http.js';

export default route(async (req, res) => {
  if (req.method !== 'PUT') throw fail(405, 'Method not allowed.');
  let key = String((req.query && req.query.key) || '');
  if (key.includes('%')) { try { key = decodeURIComponent(key); } catch { /* keep as is */ } }
  if (!validKey(key)) throw fail(400, 'Unknown key.');
  const body = readJson(req);
  if (!('value' in body)) throw fail(400, 'Missing value.');
  if (JSON.stringify(body.value).length > 3500000) throw fail(413, 'Too much data.');
  const sql = await getDb();
  const me = await currentUser(req, sql);
  await applyWrite(sql, me, key, body.value);
  res.status(200).json({ ok: true });
});
