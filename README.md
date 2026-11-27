# FindOJT (React + Vite, ready for Vercel)

Your original UI, unchanged in look and behavior, now as a Vite/React project.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
```

## Deploy to Vercel
1. Push this folder to GitHub.
2. In Vercel: **Add New > Project**, pick the repo. It auto-detects Vite (settings are in `vercel.json`).
3. Add the environment variables below, then deploy.

| Variable | Meaning |
|---|---|
| `VITE_API_URL` | Empty = demo mode (data stays in the browser, demo accounts on). Set to your backend (e.g. `/api`) to go live. Demo accounts are automatically off when this is set. |
| `VITE_ENABLE_DEMO` | Demo mode only. `false` hides the demo accounts. |

**Same-origin backend (recommended, no CORS, cookies just work):** add to `vercel.json`
```json
"rewrites": [{ "source": "/api/:path*", "destination": "https://YOUR-BACKEND.example.com/:path*" }]
```
and set `VITE_API_URL=/api`.

## Backend contract (all JSON, cookie or `Authorization: Bearer`)
All frontend data access goes through `src/lib/adapter.js`.

| Call | Purpose |
|---|---|
| `POST /auth/register` | Body: `email, password, role` (`student`/`company`), `name`, `securityQuestion`, `securityAnswer`, `consent`; students add `school, course`; companies add `regType, regNo, proofUrl`. Hash the password and answer on the server. Companies start as `verification: "pending"`. |
| `POST /auth/login` | Body: `email, password`. Optionally return `{ token }`, or set an httpOnly cookie. Return `401` + `{ error }` on failure. |
| `POST /auth/logout` | End the session. |
| `GET /state` | Returns one object of the `ojt_*` keys this user may see (below). Return `401` if not signed in. |
| `PUT /state/:key` | Body `{ "value": ... }`. Save one key. |
| `POST /upload` | `multipart/form-data` field `file`. Returns `{ "url": "https://..." }` (applicant documents, registration proof). |

Keys in `GET /state` (same shape the app used in localStorage):
`ojt_session` (the signed-in email), `ojt_users` (**must include the signed-in user's own record**, with `isCompanyAdmin`, `isSiteAdmin`, `verification`, etc.; never return password hashes or security answers), `ojt_custom_jobs`, `ojt_job_overrides`, `ojt_deleted_job_ids`, `ojt_apps_<email>`, `ojt_notifs_<email>`, `ojt_chat_<jobId>|<studentEmail>`, `ojt_dtr|<jobId>|<studentEmail>`, `ojt_company_profiles`, `ojt_company_posts`, `ojt_saved_<email>`.

The app re-fetches `GET /state` every 8 seconds while the tab is visible (that is how chat and notifications update), and skips it while its own saves are pending.

## What your backend must enforce (the browser can't)
- Only the owner can write `ojt_apps_<their email>`, `ojt_notifs_*`, `ojt_saved_*`.
- Only a company that is `verified` can write jobs; only its owner can edit its jobs/profile/posts.
- Only the applicant and the job's company can read an application, chat or DTR.
- Only `isSiteAdmin` accounts can change `verification`. Ignore `isSiteAdmin` / `verification` coming from the client.
- Limit upload size/type and serve files from a non-executable path.
- `ojt_audit` and `ojt_session` are not sent to your server; log audit events server-side.
