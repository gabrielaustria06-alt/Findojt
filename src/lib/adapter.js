// Single place where FindOJT talks to storage / your backend.
// VITE_API_URL empty  -> demo mode, everything stays in this browser (localStorage).
// VITE_API_URL set    -> every ojt_* key is loaded from GET /state and saved with PUT /state/:key.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const LOCAL_ONLY = ['ojt_session', 'ojt_audit']; // owned by the server in backend mode
const cache = {};
const pending = {};
let token = '';
let lastErr = 0;
try { token = sessionStorage.getItem('ojt_token') || ''; } catch (e) { /* ignore */ }
const fire = (name) => window.dispatchEvent(new Event(name));
const clone = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));

export const api = {
  enabled: !!BASE,
  setToken(t) {
    token = t || '';
    try { token ? sessionStorage.setItem('ojt_token', token) : sessionStorage.removeItem('ojt_token'); } catch (e) { /* ignore */ }
  },
  async request(method, path, body, isForm) {
    const headers = {};
    if (token) headers.Authorization = 'Bearer ' + token;
    if (body && !isForm) headers['Content-Type'] = 'application/json';
    const res = await fetch(BASE + path, {
      method, headers, credentials: 'include',
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined
    });
    let data = null;
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) {
      const err = new Error((data && (data.error || data.message)) || 'Request failed (' + res.status + ')');
      err.status = res.status;
      throw err;
    }
    return data;
  },
  get(p) { return this.request('GET', p); },
  post(p, b) { return this.request('POST', p, b || {}); },
  put(p, b) { return this.request('PUT', p, b); },
  async upload(file) {
    const headers = { 'Content-Type': 'application/octet-stream' };
    if (token) headers.Authorization = 'Bearer ' + token;
    const res = await fetch(BASE + '/upload?name=' + encodeURIComponent(file.name), { method: 'POST', headers, credentials: 'include', body: file });
    let data = null;
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) throw new Error((data && data.error) || 'Upload failed (' + res.status + ')');
    return data.url;
  }
};

const local = {
  get(k) { try { const v = localStorage.getItem(k); return v === null ? undefined : JSON.parse(v); } catch (e) { return undefined; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { fire('ojt:storage-full'); } }
};

async function flush(k, n) {
  try {
    await api.put('/state/' + encodeURIComponent(k), { value: cache[k] });
    delete pending[k];
  } catch (e) {
    if (e.status === 401) { delete pending[k]; fire('ojt:unauthorized'); return; }
    if (n < 3) { pending[k] = setTimeout(() => flush(k, n + 1), 1000 * 2 ** n); return; }
    delete pending[k];
    if (Date.now() - lastErr > 5000) { lastErr = Date.now(); fire('ojt:sync-error'); }
  }
}

export const store = {
  get(k, d) {
    if (api.enabled) return k in cache ? clone(cache[k]) : d;
    const v = local.get(k);
    if (v !== undefined) return v;
    return k in cache ? clone(cache[k]) : d;
  },
  set(k, v) {
    cache[k] = clone(v);
    if (!api.enabled) { local.set(k, v); return; }
    if (LOCAL_ONLY.includes(k)) return;
    clearTimeout(pending[k]);
    pending[k] = setTimeout(() => flush(k, 0), 400);
  }
};

export function resetCache() {
  Object.keys(cache).forEach((k) => delete cache[k]);
  Object.keys(pending).forEach((k) => { clearTimeout(pending[k]); delete pending[k]; });
  api.setToken('');
}

// Pulls the signed-in user's data from the backend. Skipped while local edits are still saving.
export async function loadState(force) {
  if (!api.enabled) return;
  if (!force && Object.keys(pending).length) return;
  try {
    const data = (await api.get('/state')) || {};
    const keep = cache.ojt_session;
    Object.keys(cache).forEach((k) => delete cache[k]);
    Object.assign(cache, data);
    if (data.ojt_session === undefined && keep) cache.ojt_session = keep;
    fire('ojt:synced');
  } catch (e) {
    if (e.status === 401) { resetCache(); return; }
    throw e;
  }
}

export function startSync(ms = 8000) {
  if (!api.enabled) return;
  setInterval(() => { if (!document.hidden) loadState().catch(() => {}); }, ms);
}
