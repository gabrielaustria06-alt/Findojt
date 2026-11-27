export const fail = (status, message) => Object.assign(new Error(message), { status });

export const route = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (e) {
    if (!e.status) console.error(e);
    res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error. Please try again.' });
  }
};

export function readJson(req) {
  let b = req.body;
  if (Buffer.isBuffer(b)) b = b.toString('utf8');
  if (typeof b === 'string') {
    try { b = JSON.parse(b); } catch { throw fail(400, 'Invalid JSON.'); }
  }
  return b && typeof b === 'object' ? b : {};
}

export async function readRaw(req, max) {
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > max) throw fail(413, 'File too large.');
    return req.body;
  }
  const chunks = [];
  let n = 0;
  for await (const c of req) {
    n += c.length;
    if (n > max) throw fail(413, 'File too large.');
    chunks.push(c);
  }
  return Buffer.concat(chunks);
}
