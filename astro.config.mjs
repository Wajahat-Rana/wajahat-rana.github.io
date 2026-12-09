// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/lib/site.ts';

// A fully static site, deployed to GitHub Pages by .github/workflows/deploy.yml.
// Pages serves each page as <path>/index.html, so internal links end in "/":
// 'always' makes the dev server refuse a link without one, instead of a redirect on the live site.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
