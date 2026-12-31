// @ts-check
import { readdir, readFile, rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/lib/site.ts';

/** Leaves the builds of hidden games (`hidden: true` in their index.md) out of the published site. */
const hiddenGames = {
  name: 'hidden-games',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      const games = new URL('./src/content/games/', import.meta.url);
      for (const entry of await readdir(games, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const page = await readFile(new URL(`${entry.name}/index.md`, games), 'utf8');
        if (/^hidden: true\s*$/m.test(page.split(/^---\s*$/m)[1] ?? '')) {
          await rm(new URL(`builds/${entry.name}/`, dir), { recursive: true, force: true });
        }
      }
    },
  },
};

/** The News page stays out of the sitemap (and the menus) until there is a post. */
const hasNews = (await readdir(new URL('./src/content/devlog/', import.meta.url), { recursive: true })).some((f) => /\.mdx?$/.test(f));

// A fully static site, deployed to GitHub Pages by .github/workflows/deploy.yml.
// Pages serves each page as <path>/index.html, so internal links end in "/":
// 'always' makes the dev server refuse a link without one, instead of a redirect on the live site.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => hasNews || !page.endsWith('/devlog/') }), hiddenGames],
  vite: {
    plugins: [tailwindcss()],
  },
});
