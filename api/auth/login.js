import { getDb } from '../_lib/db.js';
import { checkPw, sign, setCookie } from '../_lib/auth.js';
import { fail, route, readJson } from '../_lib/http.js';

export default route(async (req, res) => {
  if (req.method !== 'POST') throw fail(405, 'Method not allowed.');
  const b = readJson(req);
  const email = String(b.email || '').trim().toLowerCase();
  const sql = await getDb();
  const rows = await sql`SELECT pass, fails, locked_until FROM users WHERE email = ${email}`;
  const u = rows[0];
  if (u && u.locked_until && new Date(u.locked_until) > new Date()) throw fail(429, 'Too many wrong attempts. Try again in 10 minutes.');
  if (!u || !checkPw(String(b.password || ''), u.pass)) {
    if (u) {
      const fails = u.fails + 1;
      await sql`UPDATE users SET fails = ${fails >= 5 ? 0 : fails}, locked_until = ${fails >= 5 ? new Date(Date.now() + 600000).toISOString() : null} WHERE email = ${email}`;
    }
    throw fail(401, 'Wrong email or password.');
  }
  await sql`UPDATE users SET fails = 0, locked_until = NULL WHERE email = ${email}`;
  setCookie(res, sign(email));
  res.status(200).json({ ok: true });
});
