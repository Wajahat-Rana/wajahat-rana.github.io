## Project

Indie game studio website: Astro 7 (static-first) on Cloudflare Workers, with a private R2 bucket for WebGL builds, APKs, media and Unity backups. Games are published from their own repos by `npm run game:publish` (docs/PUBLISHING.md); the devlog and studio settings are edited with Sveltia CMS (`public/admin/`), which commits Markdown/JSON to this repo. See README.md for the full architecture and deployment steps.

## Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

- `npm run check` type-checks everything (must stay at 0 errors).
- `npm run preview` runs the built Worker in the real Cloudflare runtime. Use it to verify R2 streaming headers: the Vite dev server decodes `.br` responses, so Brotli passthrough can only be checked here.
- Local secrets live in `.dev.vars` (copy `.dev.vars.example`).

## Conventions

- Pages are prerendered. Only R2 streaming routes (`src/pages/g|dl|m`) and the admin (`src/pages/admin/{login,files}.astro`, `src/pages/api/admin/*`) use `export const prerender = false`.
- Read bindings and secrets with `import { env } from 'cloudflare:workers'` (not `Astro.locals.runtime`).
- Content images sit next to each entry and are referenced by bare filename. Resolve them with `resolveImage`/`requireImage` from `src/lib/images.ts`.
- Game art follows `docs/ASSET_STANDARD.md` (fixed shapes and counts), which the build checks through `src/lib/asset-standard.ts`. Layouts rely on those shapes: change both together.
- `src/content/games/` is written only by `scripts/publish/`, which uploads through the admin API with the admin password: no other credentials, and the server-side storage budget applies. It imports `src/lib/asset-standard.ts`, `game-fields.ts`, `admin-keys.ts` and `site-url.ts` with Node's type stripping, so those files must stay erasable TypeScript (no enums, namespaces or parameter properties) with no Astro runtime imports.
- The owner approved the current playful look (bright colours, Lilita One + Nunito, chunky 3D buttons, wavy section edges, the mascot). Don't change the design unless asked.
- R2 is the only service that can bill. Every admin upload goes through the storage budget in `src/lib/storage.ts`. Never add a public route that writes to R2, or one that does more than one R2 read per request.
- The content schema is in `src/content.config.ts`. The devlog's CMS fields in `public/admin/config.yml` and the game fields `scripts/publish/` writes must match it.
- Admin API keys must stay within `games/ apks/ media/ backups/` (`src/lib/admin-keys.ts`). Public routes must never serve `backups/`.
- Tailwind v4 `translate-*` / `scale-*` utilities use the CSS `translate` / `scale` properties, not `transform`. Scripts that toggle position must set `el.style.translate`, not `el.style.transform`.
- Page transitions use cross-document View Transitions (`@view-transition` in global.css). Game art uses `view-transition-name: game-art-<slug>`, and each name must appear only once per page (`GameCard` has a `morph` prop to turn it off).
- Elements with `data-reveal` are animated by `src/scripts/motion.ts`. Don't put `data-reveal` on elements whose `transform` is set by other scripts (e.g. tilted cards). Wrap them instead.

## Documentation

- Astro: https://docs.astro.build
- Cloudflare adapter: https://docs.astro.build/en/guides/integrations-guide/cloudflare/
- Sveltia CMS: https://sveltiacms.app/en/docs
