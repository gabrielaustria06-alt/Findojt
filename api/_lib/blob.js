import { put } from '@vercel/blob';
import { fail } from './http.js';

export const blobReady = () => !!process.env.BLOB_READ_WRITE_TOKEN;

export async function saveBlob(path, buf, contentType) {
  if (!blobReady()) throw fail(503, 'File storage is not set up yet. Add a Vercel Blob store to the project.');
  return (await put(path, buf, { access: 'public', addRandomSuffix: true, contentType })).url;
}

const IMG = /^data:(image\/(?:jpeg|png|webp|gif));base64,/;

// Swaps large inline images for hosted URLs so the saved data stays small. Without Blob it leaves them as is.
export async function externalize(v) {
  if (typeof v === 'string') {
    const m = v.length > 20000 && blobReady() ? IMG.exec(v) : null;
    if (!m) return v;
    try { return await saveBlob('img/photo.' + m[1].split('/')[1], Buffer.from(v.slice(m[0].length), 'base64'), m[1]); } catch { return v; }
  }
  if (Array.isArray(v)) return Promise.all(v.map(externalize));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = await externalize(x);
    return o;
  }
  return v;
}
