import { useEffect, useRef, useState } from 'react';
import { loadState, startSync } from './lib/adapter.js';

// Loads saved data (from your backend when VITE_API_URL is set), then starts the FindOJT UI.
export default function App() {
  const started = useRef(false);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  const boot = async () => {
    setStatus('loading');
    try {
      await loadState(true);
      if (!started.current) {
        started.current = true;
        await import('./legacy/app.js');
        await import('./legacy/motion.js');
        startSync();
      }
      setStatus('ready');
    } catch (e) {
      setStatus('error');
    }
  };

  useEffect(() => { if (!started.current) boot(); }, []);

  return (
    <>
      <div id="app" />
      <div id="toast-slot" aria-live="polite" />
      {status !== 'ready' && (
        <div className="boot" role="status">
          {status === 'loading' ? 'FindOJT\u2026' : (
            <div style={{ textAlign: 'center' }}>
              <div>Can&rsquo;t reach the server.</div>
              <button className="btn-main" onClick={boot}>Try again</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
