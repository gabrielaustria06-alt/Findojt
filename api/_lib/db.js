import { neon } from '@neondatabase/serverless';
import { fail } from './http.js';

let ready;

// Tables are created automatically on the first request.
export async function getDb() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url && !globalThis.__OJT_SQL__) throw fail(500, 'DATABASE_URL is not set. Connect a Neon database in Vercel > Storage.');
  const sql = globalThis.__OJT_SQL__ || neon(url);
  if (!ready) {
    ready = (async () => {
      await sql`CREATE TABLE IF NOT EXISTS users (email text PRIMARY KEY, data jsonb NOT NULL, pass text NOT NULL, ans text, fails int NOT NULL DEFAULT 0, locked_until timestamptz)`;
      await sql`CREATE TABLE IF NOT EXISTS kv (k text PRIMARY KEY, v jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
    })().catch((e) => { ready = null; throw e; });
  }
  await ready;
  return sql;
}

export async function getKv(sql, k, d) {
  const rows = await sql`SELECT v FROM kv WHERE k = ${k}`;
  return rows.length ? rows[0].v : d;
}

export async function setKv(sql, k, v) {
  await sql`INSERT INTO kv (k, v) VALUES (${k}, ${JSON.stringify(v)}::jsonb) ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v, updated_at = now()`;
}

export async function pushNotif(sql, email, text) {
  const key = 'ojt_notifs_' + email;
  const list = await getKv(sql, key, []);
  list.unshift({ id: 'n' + Date.now() + Math.floor(Math.random() * 1000), text, time: new Date().toISOString(), read: false, tag: '' });
  await setKv(sql, key, list.slice(0, 200));
}
