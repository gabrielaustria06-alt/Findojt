import { getDb, pushNotif } from '../_lib/db.js';
import { hashPw, sign, setCookie } from '../_lib/auth.js';
import { fail, route, readJson } from '../_lib/http.js';
import { externalize } from '../_lib/blob.js';

export default route(async (req, res) => {
  if (req.method !== 'POST') throw fail(405, 'Method not allowed.');
  const b = readJson(req);
  const email = String(b.email || '').trim().toLowerCase();
  const pass = String(b.password || '');
  const name = String(b.name || '').trim().slice(0, 100);
  const answer = String(b.securityAnswer || '').trim().toLowerCase().slice(0, 100);
  const isCo = b.role === 'company';
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) throw fail(400, 'Enter a valid email address.');
  if (pass.length < 8 || pass.length > 128) throw fail(400, 'Use a password with at least 8 characters.');
  if (!name) throw fail(400, isCo ? 'Enter your company name.' : 'Enter your full name.');
  if (b.consent !== true) throw fail(400, 'Please agree to the Privacy Notice to continue.');
  if (!b.securityQuestion || answer.length < 2) throw fail(400, 'Choose a security question and answer it.');

  const admins = (process.env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);
  const isAdmin = admins.includes(email);
  if (email.endsWith('@findojt.ph') && !isAdmin) throw fail(400, 'That email domain is reserved.');

  const now = new Date().toISOString();
  const secq = String(b.securityQuestion).slice(0, 200);
  let data;
  if (isAdmin) {
    data = { name: 'FindOJT Admin', email, isCompanyAdmin: false, isSiteAdmin: true, consentAt: now, secq };
  } else if (isCo) {
    const regType = String(b.regType || '').slice(0, 40);
    const regNo = String(b.regNo || '').trim();
    const proof = String(b.proof || '');
    if (!regType || !/^[A-Za-z0-9-]{5,40}$/.test(regNo)) throw fail(400, 'Enter a valid registration type and number.');
    if (!/^data:image\//.test(proof) || proof.length > 3000000) throw fail(400, 'Upload a photo of your registration proof (under 3 MB).');
    data = { name: name + ' Admin', email, isCompanyAdmin: true, companyName: name, regType, regNo, proof: await externalize(proof), verification: 'pending', submittedAt: now, consentAt: now, secq };
  } else {
    data = { name, email, school: String(b.school || '').slice(0, 150), course: String(b.course || '').slice(0, 150), hours: '', avatar: '', isCompanyAdmin: false, consentAt: now, secq };
  }

  const sql = await getDb();
  const rows = await sql`INSERT INTO users (email, data, pass, ans) VALUES (${email}, ${JSON.stringify(data)}::jsonb, ${hashPw(pass)}, ${hashPw(answer)}) ON CONFLICT (email) DO NOTHING RETURNING email`;
  if (!rows.length) throw fail(409, 'That email is already registered. Log in instead.');

  if (isCo) await pushNotif(sql, email, `Thanks for registering ${name}. Your company is pending verification. You can post openings once FindOJT approves your account.`);
  else if (!isAdmin) await pushNotif(sql, email, `Welcome to FindOJT, ${name.split(' ')[0]}. Browse openings and tap Apply to get started.`);

  setCookie(res, sign(email));
  res.status(200).json({ ok: true });
});
