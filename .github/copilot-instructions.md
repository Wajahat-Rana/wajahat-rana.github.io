# Copilot instructions

This is an indie game studio website: **Astro 7** (static-first) on **Cloudflare Workers**, with a private **R2** bucket for WebGL builds, APKs, media and Unity backups. Content (games, devlog, studio settings) is Markdown/JSON edited through **Sveltia CMS** at `/admin/`.

## If the owner wants to put the site online
Follow **[docs/GO_LIVE_WITH_COPILOT.md](../docs/GO_LIVE_WITH_COPILOT.md)** exactly, step by step. Run the 🤖 steps, and stop and wait at every 👤 step.

## Ground rules
- Don't change the design or website code unless asked. The owner approved the current playful look: bright colours, Lilita One + Nunito fonts, chunky 3D buttons, wavy section edges, and a mascot.
- Never commit `.dev.vars`, tokens or passwords. Never `git push --force` without permission.
- `npm run check` must stay at **0 errors**. `npm run build` must print `[build] Complete!`.

## Project map
- `src/content/games/<slug>/index.md` (+ images next to it): one folder per game. `draft: true` hides a game on the live site.
- `src/content/devlog/*.md`: news posts.
- `src/data/studio.json`: studio name, texts, socials.
- `src/content.config.ts` (schema) ↔ `public/admin/config.yml` (CMS fields): keep in sync.
- `src/components/`: UI. `src/styles/global.css`: design tokens and button/card styles.
- `src/pages/g|dl|m/`: stream WebGL builds, APKs and media from R2. `src/pages/api/admin/*` + `src/pages/admin/files.astro`: password-protected file manager.
- `wrangler.jsonc`: Worker name (`neonforge`) and R2 binding (`BUCKET` → `studio-files`).

## Conventions
- Read Cloudflare bindings/secrets with `import { env } from 'cloudflare:workers'`.
- Resolve content images with `resolveImage` / `requireImage` / `posterOf` / `iconOf` / `screenshotsOf` from `src/lib/images.ts`. Game art follows `docs/ASSET_STANDARD.md`, which the build enforces.
- R2 uploads must go through the storage budget in `src/lib/storage.ts` (R2 is the only part that can bill).
- Tailwind v4 `translate-*`/`scale-*`/`rotate-*` utilities set the CSS `translate`/`scale`/`rotate` properties. In scripts use `el.style.translate`, not `transform`.
- Public routes must never serve the `backups/` prefix of the bucket.

More detail: `README.md`, `AGENTS.md`, `docs/HOME_SETUP.md`, `docs/UNITY.md`.
