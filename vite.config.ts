import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Static build -> dist/ (Cloudflare Pages / GitHub Pages compatible).
// For GitHub Pages project sites, set BASE_PATH=/portfolio/ at build time.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    sourcemap: false,
  },
});
