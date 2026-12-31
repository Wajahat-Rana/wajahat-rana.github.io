## Project

Personal game portfolio of Rana Wajahat Saleem, written in the first person ("I", never "we"): a fully static Astro 7 site on GitHub Pages (https://wajahat-rana.github.io), built and deployed by `.github/workflows/deploy.yml` on every push to `main`. Games are published from their own repos by `npm run game:publish` (docs/PUBLISHING.md): art goes to `src/content/games/<slug>/`, WebGL builds and hover clips to `public/builds/<slug>/`, and APKs to a GitHub release of this repo. Devlog posts are Markdown files in `src/content/devlog/`. See README.md for the full picture.

## Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

- `npm run check` type-checks everything (must stay at 0 errors).
- `npm run build` then `npm run preview` serves the built site as GitHub Pages will.

## Conventions

- Everything is prerendered: no server routes, adapters, secrets or tokens. The deploy uses the workflow's built-in `GITHUB_TOKEN` only.
- GitHub Pages serves each page as `<path>/index.html`, and `trailingSlash: 'always'` is set: every internal link ends in `/`. Use `gameUrl`/`playUrl` from `src/lib/games.ts` for game links.
- Content images sit next to each entry and are referenced by bare filename. Resolve them with `resolveImage`/`requireImage` from `src/lib/images.ts`.
- Game art follows `docs/ASSET_STANDARD.md` (fixed shapes and counts), which the build checks through `src/lib/asset-standard.ts`. Layouts rely on those shapes: change both together.
- `src/content/games/` and `public/builds/` are written only by `scripts/publish/`. It imports `src/lib/asset-standard.ts`, `game-fields.ts` and `site.ts` with Node's type stripping, so those files must stay erasable TypeScript (no enums, namespaces or parameter properties) with no Astro runtime imports.
- The content schema is in `src/content.config.ts`; the game fields `scripts/publish/` writes must match it.
- 3D environments (`src/content/environments/`, `public/media/environments/`) are shown as film, not playable builds: see `docs/ENVIRONMENTS.md`.
- GitHub limits: 100 MB per file, about 1 GB for the published site (publish warns at 80%), 2 GB per release asset. Unity WebGL builds need Decompression Fallback, because Pages can't send `Content-Encoding` for `.br`/`.gz` files.
- The owner approved the current playful look (bright colours, Lilita One + Nunito, chunky 3D buttons, wavy section edges, the mascot). Don't change the design unless asked.
- Tailwind v4 `translate-*` / `scale-*` utilities use the CSS `translate` / `scale` properties, not `transform`. Scripts that toggle position must set `el.style.translate`, not `el.style.transform`.
- Page transitions use cross-document View Transitions (`@view-transition` in global.css). Game art uses `view-transition-name: game-art-<slug>`, and each name must appear only once per page (`GameCard` has a `morph` prop to turn it off).
- Elements with `data-reveal` are animated by `src/scripts/motion.ts`. Don't put `data-reveal` on elements whose `transform` is set by other scripts (e.g. tilted cards). Wrap them instead.

## Documentation

- Astro: https://docs.astro.build
- GitHub Pages with Astro: https://docs.astro.build/en/guides/deploy/github/
