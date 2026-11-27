import { getDb } from '../_lib/db.js';
import { fail, route, readJson } from '../_lib/http.js';

export default route(async (req, res) => {
  if (req.method !== 'POST') throw fail(405, 'Method not allowed.');
  const email = String(readJson(req).email || '').trim().toLowerCase();
  const sql = await getDb();
  const rows = await sql`SELECT data FROM users WHERE email = ${email}`;
  if (!rows.length) throw fail(404, 'No account found for that email.');
  if (!rows[0].data.secq) throw fail(400, 'This account has no recovery question. Contact FindOJT for help.');
  res.status(200).json({ question: rows[0].data.secq });
});
