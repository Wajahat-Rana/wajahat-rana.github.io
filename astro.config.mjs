// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL in Cloudflare build settings once you know your URL
// (e.g. https://neonforge.<your-account>.workers.dev or your custom domain).
const site = process.env.SITE_URL || 'https://neonforge.example.workers.dev';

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
