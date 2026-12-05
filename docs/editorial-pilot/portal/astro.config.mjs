import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'http://127.0.0.1:4322',
  srcDir: './docs/editorial-pilot/portal',
  publicDir: './docs/editorial-pilot/public',
  outDir: './build/editorial-portal',
  cacheDir: './node_modules/.astro-editorial-portal',
  build: { assets: 'guides/review/assets', inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] },
});
