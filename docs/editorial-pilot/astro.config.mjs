import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Opt-in review build. The main portal build does not discover these pages.
export default defineConfig({
  srcDir: './docs/editorial-pilot',
  publicDir: './docs/editorial-pilot/public',
  outDir: './build/editorial-pilot',
  cacheDir: './node_modules/.astro-editorial-pilot',
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 4331 },
  vite: { plugins: [tailwindcss()] },
});
