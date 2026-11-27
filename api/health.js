import { route } from './_lib/http.js';

export default route(async (req, res) => {
  res.status(200).json({
    ok: true,
    database: !!(process.env.DATABASE_URL || process.env.POSTGRES_URL),
    authSecret: !!process.env.AUTH_SECRET,
    adminEmails: !!process.env.ADMIN_EMAILS,
    fileStorage: !!process.env.BLOB_READ_WRITE_TOKEN
  });
});
