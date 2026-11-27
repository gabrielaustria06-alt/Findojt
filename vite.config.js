import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Local dev: forwards /api/* to your backend. Set VITE_API_URL=/api in .env.local to use it.
  server: { proxy: { '/api': { target: process.env.API_PROXY_TARGET || 'http://localhost:4000', changeOrigin: true, rewrite: (p) => p.replace(/^\/api/, '') } } }
});
