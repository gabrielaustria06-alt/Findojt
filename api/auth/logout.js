import { setCookie } from '../_lib/auth.js';
import { route } from '../_lib/http.js';

export default route(async (req, res) => {
  setCookie(res, '', 0);
  res.status(200).json({ ok: true });
});
