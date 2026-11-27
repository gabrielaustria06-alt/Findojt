import { useEffect, useRef, useState } from 'react';
import { api, resetCache, startSync } from './lib/adapter.js';

// Always start at the login screen. The API logout clears the previous
// HttpOnly session cookie; resetCache clears any client-side bearer token.
export default function App() {
  const started = useRef(false);
  const booting = useRef(false);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const boot = async () => {
    if (started.current || booting.current) return;
    booting.current = true;
    setStatus('loading');
    setError('');

    try {
      if (api.enabled) {
        // Logout is intentionally attempted before rendering the app so a
        // previous HttpOnly cookie cannot silently restore an account.
        // If the API is temporarily unavailable, still show the login UI.
        try {
          await api.post('/auth/logout');
        } catch (logoutError) {
          console.warn('Could not clear the previous FindOJT session:', logoutError);
        }
      }

      resetCache();
      await import('./legacy/app.js');
      await import('./legacy/motion.js');
      startSync();

      started.current = true;
      setStatus('ready');
    } catch (e) {
      setError(e?.message || 'Application startup failed.');
      setStatus('error');
    } finally {
      booting.current = false;
    }
  };

  useEffect(() => {
    boot();
  }, []);

  return (
    <>
      <div id="app" />
      <div id="toast-slot" aria-live="polite" />
      {status !== 'ready' && (
        <div className="boot" role="status">
          {status === 'loading' ? 'FindOJT…' : (
            <div style={{ textAlign: 'center' }}>
              <div>Could not start FindOJT: {error}</div>
              <button className="btn-main" onClick={boot}>Try again</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
