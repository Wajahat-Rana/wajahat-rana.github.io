// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { LIVE_SITE_URL } from './src/lib/site-url.ts';

const site = process.env.SITE_URL || LIVE_SITE_URL;

export default defineConfig({
  site,
  // Pages are prerendered (static) by default; only routes that export
  // `prerender = false` (R2 streaming, admin API) run on the Worker.
  output: 'static',
  // Emit /games/my-game.html instead of /games/my-game/index.html so Cloudflare
  // serves clean URLs without a trailing-slash redirect.
  build: { format: 'file' },
  adapter: cloudflare({
    // Optimise images at build time with sharp; no paid Images binding needed.
    imageService: 'compile',
  }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
