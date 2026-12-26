import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public address used by the link preview tags in index.html.
process.env.VITE_SITE_URL ??= 'https://prolegoma.com';

// https://vite.dev/config/
export default defineConfig({
  base: '/', // absolute, so assets also load from /flags/
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3003',
        changeOrigin: true,
      },
    },
  },
});
