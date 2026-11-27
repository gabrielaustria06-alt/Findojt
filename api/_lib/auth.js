import crypto from 'node:crypto';
import { fail } from './http.js';

const secret = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw fail(500, 'AUTH_SECRET is not set (use a long random string).');
  return s;
};

export function hashPw(pw) {
  const salt = crypto.randomBytes(16);
  return salt.toString('hex') + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
}

export function checkPw(pw, stored) {
  const [s, h] = String(stored || '').split(':');
  if (!s || !h) return false;
  const a = crypto.scryptSync(pw, Buffer.from(s, 'hex'), 64);
  const b = Buffer.from(h, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const mac = (p) => crypto.createHmac('sha256', secret()).update(p).digest('base64url');

export function sign(email) {
  const p = Buffer.from(JSON.stringify({ e: email, x: Date.now() + 14 * 864e5 })).toString('base64url');
  return p + '.' + mac(p);
}

function verify(tok) {
  const [p, s] = String(tok || '').split('.');
  if (!p || !s) return null;
  const want = Buffer.from(mac(p)), got = Buffer.from(s);
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return null;
  try {
    const d = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));
    return d.x > Date.now() ? d.e : null;
  } catch { return null; }
}

export function setCookie(res, tok, maxAge = 14 * 86400) {
  res.setHeader('Set-Cookie', `ojt=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`);
}

export async function currentUser(req, sql) {
  const h = req.headers.authorization || '';
  const ck = (req.headers.cookie || '').split(';').map((s) => s.trim().split('=')).find((p) => p[0] === 'ojt');
  const email = verify(h.startsWith('Bearer ') ? h.slice(7) : ck && ck[1]);
  if (!email) throw fail(401, 'Not signed in.');
  const rows = await sql`SELECT data FROM users WHERE email = ${email}`;
  if (!rows.length) throw fail(401, 'Not signed in.');
  return { email, data: rows[0].data };
}
