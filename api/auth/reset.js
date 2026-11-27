import { getDb } from '../_lib/db.js';
import { checkPw, hashPw } from '../_lib/auth.js';
import { fail, route, readJson } from '../_lib/http.js';

export default route(async (req, res) => {
  if (req.method !== 'POST') throw fail(405, 'Method not allowed.');
  const b = readJson(req);
  const email = String(b.email || '').trim().toLowerCase();
  const answer = String(b.answer || '').trim().toLowerCase();
  const pass = String(b.password || '');
  if (pass.length < 8 || pass.length > 128) throw fail(400, 'Use a password with at least 8 characters.');
  const sql = await getDb();
  const rows = await sql`SELECT ans, fails, locked_until FROM users WHERE email = ${email}`;
  const u = rows[0];
  if (!u) throw fail(404, 'Account not found.');
  if (u.locked_until && new Date(u.locked_until) > new Date()) throw fail(429, 'Too many wrong attempts. Try again in 10 minutes.');
  if (!checkPw(answer, u.ans)) {
    const fails = u.fails + 1;
    await sql`UPDATE users SET fails = ${fails >= 5 ? 0 : fails}, locked_until = ${fails >= 5 ? new Date(Date.now() + 600000).toISOString() : null} WHERE email = ${email}`;
    throw fail(401, 'Wrong answer. Please try again.');
  }
  await sql`UPDATE users SET pass = ${hashPw(pass)}, fails = 0, locked_until = NULL WHERE email = ${email}`;
  res.status(200).json({ ok: true });
});
