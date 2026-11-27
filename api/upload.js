import { getDb } from './_lib/db.js';
import { currentUser } from './_lib/auth.js';
import { saveBlob } from './_lib/blob.js';
import { fail, route, readRaw } from './_lib/http.js';

const TYPES = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };

export default route(async (req, res) => {
  if (req.method !== 'POST') throw fail(405, 'Method not allowed.');
  await currentUser(req, await getDb());
  const name = String((req.query && req.query.name) || 'file').replace(/[^A-Za-z0-9._-]/g, '_').slice(-80);
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (!TYPES[ext]) throw fail(400, 'Only PDF, Word and JPG/PNG files are allowed.');
  const buf = await readRaw(req, 4 * 1024 * 1024);
  if (!buf.length) throw fail(400, 'Empty file.');
  const url = await saveBlob('uploads/' + name, buf, TYPES[ext]);
  res.status(200).json({ url });
});
