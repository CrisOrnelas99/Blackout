// This file configures Vite for the local Electron renderer and its build.
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'blackout-development-csp',
      apply: 'serve',
      // Allow Vite's local HMR socket only in the development renderer.
      transformIndexHtml(html) {
        return html.replace(
          "connect-src 'self';",
          "connect-src 'self' ws://127.0.0.1:5173;",
        );
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
