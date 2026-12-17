import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Local development: forward /api to the Express server (`npm run dev:api` in the root).
  server: { proxy: { '/api': 'http://localhost:5000' } },
});
