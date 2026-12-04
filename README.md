# Indie studio website

A fast, clean, publisher-style studio site where visitors can **play your Unity WebGL games in the browser**, **download Android APKs**, read your **devlog**, and find your **press kit**. A private admin area lets you **upload builds and back up Unity projects**.

Everything runs on free tiers:

| Piece | Service | Free limit |
|---|---|---|
| Site + API | Cloudflare Workers (static assets + Astro) | Unlimited static requests, 100k dynamic requests/day |
| WebGL builds, APKs, media, backups | Cloudflare R2 (private bucket) | 10 GB storage, no egress fees |
| Content editing (games, devlog, settings) | Sveltia CMS → commits to GitHub | Free |
| Auto-deploy on every commit | Cloudflare Workers Builds | 3,000 build minutes/month |
| Contact form *(optional)* | Web3Forms | 250 messages/month |
| Analytics *(optional)* | Cloudflare Web Analytics | Free, no cookies |

### Staying on the free plan

Only R2 can charge the card on the account: storage past 10 GB-month, or more than
1M write / 10M read operations a month. Everything else stops at its free limit
instead of billing.

- **Storage:** every upload through `/admin/files` or the publish pipeline
  (`docs/PUBLISHING.md`) is refused once the bucket would pass an **8 GB budget**
  (`src/lib/storage.ts`). A WebGL build is checked as a whole before anything is
  uploaded or removed. The headroom below 10 GB covers what the check can't
  see: an upload interrupted by closing the tab keeps its finished parts for up to
  7 days, until R2 clears them. Uploads made any other way (the Cloudflare dashboard,
  `wrangler r2 object put`) skip the check, so avoid them.
- **Reads:** every public R2 read goes through the Worker, one read per request. The
  Workers Free plan stops at 100k requests a day (visitors see Cloudflare error 1027
  until midnight UTC), which caps reads at about 3.1M a month, well under 10M.
- **Write operations** (uploads and listings, billed as Class A) only come from the
  signed-in `/admin/files` and the publish pipeline. Deletes are free. A weekly game
  release uses a few hundred.
- **Images** are optimised at build time (`imageService: 'compile'`), so the paid
  Cloudflare Images service is never used.

This only holds while the account stays on the **Workers Free** plan. On Workers Paid,
the request cap becomes a bill. Keep the R2 bucket on the **Standard** storage class,
because Infrequent Access has no free allowance.

---

## How it fits together

```
Visitor ─► Cloudflare Worker
           ├─ static pages ............ / /games /games/<slug> /devlog /about /press /contact
           ├─ /g/<slug>/…  ............ WebGL build files streamed from R2 (correct Brotli/gzip headers)
           ├─ /dl/<slug>/<file>.apk ... APK downloads from R2
           └─ /m/<slug>/<file> ........ hover clips / videos from R2 (Range support)

You ─────► /admin/          Sveltia CMS: edit games, devlog, studio settings → commits to GitHub → site rebuilds
           /admin/files     Password-protected file manager: upload WebGL builds, APKs, media, Unity backups
```

- **Content** (text, cover art, screenshots) lives in this repo under `src/content/` and `src/data/studio.json`.
- **Big files** never touch Git. They go to R2 through `/admin/files`.

---

## Local development

```bash
npm install
cp .dev.vars.example .dev.vars   # set ADMIN_PASSWORD (16+ chars)
npm run dev                      # http://localhost:4321
```

- **Edit content locally.** Open http://localhost:4321/admin/ in Chrome or Edge, click **Work with Local Repository** and pick this folder. Changes are written straight to your files.
- **File manager.** Go to http://localhost:4321/admin/files and sign in with the password from `.dev.vars`. Locally, uploads go to a simulated R2 bucket in `.wrangler/state`.
- **Production-like preview.** `npm run preview` builds the site and runs it in Cloudflare's real runtime at http://localhost:8787. Brotli WebGL builds only get their final headers there.
- **Type check.** `npm run check`.

---

## One-time deployment (about 20 minutes)

> Moving to another computer? Follow [docs/HOME_SETUP.md](docs/HOME_SETUP.md): it covers installing, previewing, deploying and adding games step by step.

### 1. Put the code on GitHub
Create a repository (public or private) and push this folder to it.

### 2. Create the Cloudflare pieces
1. Create a free account at https://dash.cloudflare.com.
2. Open **R2** in the dashboard and enable it.
   Cloudflare asks for a payment method; you're not charged under 10 GB.
3. From this folder, log in and create the bucket:
   ```bash
   npx wrangler login
   npx wrangler r2 bucket create studio-files
   ```
4. Optionally, change `"name"` in `wrangler.jsonc`. It decides your free URL: `https://<name>.<your-subdomain>.workers.dev`.

### 3. First deploy and admin password
```bash
npm run deploy
npx wrangler secret put ADMIN_PASSWORD   # paste a long random passphrase
```
Note the URL that `wrangler deploy` prints.

### 4. Auto-deploy on every commit
1. In the Cloudflare dashboard, go to **Workers & Pages → your worker → Settings → Builds → Connect** and pick your GitHub repo.
2. Set:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Build variable: `SITE_URL = https://<your-worker-url>`. This keeps canonical links, sitemap, OG images and APK QR codes correct.

### 5. Connect the CMS
1. In `public/admin/config.yml`, set `repo: <your-github-user>/<your-repo>` and commit.
2. Create a GitHub **fine-grained personal access token** (GitHub → Settings → Developer settings):
   - Repository access: only this repo
   - Permissions: **Contents → Read and write**
3. Open `https://<your-site>/admin/`, choose **Sign In Using Access Token** and paste it. The token stays in your browser only.

### 6. Optional extras
Set these from the CMS under **Studio settings**:
- **Contact form:** get a free access key at https://web3forms.com and paste it into *Web3Forms access key*.
- **Analytics:** in Cloudflare, go to **Analytics & Logs → Web Analytics → Add a site**. Copy the token into *Cloudflare Web Analytics token*.
- **Custom domain (about $10/year):** buy one with Cloudflare Registrar and attach it under your worker's **Settings → Domains & Routes**. Then update `SITE_URL`.

---

## Publishing a game

**Automated (recommended):** publish a GitHub release of the game's repo. Start with
[docs/SHOWCASE_GUIDE.md](docs/SHOWCASE_GUIDE.md), the whole path from a game repo to a live page on any
computer; [docs/PUBLISHING.md](docs/PUBLISHING.md) has the publishing details. The steps below are the manual way, through
the admin pages.

1. **Build it in Unity.** See [docs/UNITY.md](docs/UNITY.md) for WebGL settings.
2. **Upload big files** at `/admin/files`:
   - **WebGL build:** enter the game slug (e.g. `my-game`) and pick the folder Unity produced.
   - **APK:** enter the slug and version, then pick the `.apk`. Copy the *APK file* path and size it shows.
   - **Hover clip** *(optional)*: upload the 2:3 MP4 under *Media* and copy its path.
3. **Create the game** in `/admin/` → **Games → New**, using the **same slug** as the title-derived folder name. Fill in:
   - title, tagline, icon, cover, poster, screenshots and description, following [docs/ASSET_STANDARD.md](docs/ASSET_STANDARD.md)
   - tick **Has a WebGL build** and/or paste the **APK file** path and size
   - YouTube trailer ID and links
4. **Save.** The CMS commits to GitHub, and the site redeploys in about a minute.

> The game's slug is its folder name in `src/content/games/<slug>/`. The CMS creates it from the title, e.g. "My Game" becomes `my-game`. Use that slug when uploading builds and APKs.

The three sample games ("Project Aurora", "Pocket Orbit", "Hollow Signal") and the first devlog post are placeholders. Delete them from the CMS once your own games are in.

---

## Backing up Unity projects

Use both layers:

1. **Version history:** a **private GitHub repo** per Unity project.
   - Copy [docs/unity.gitignore](docs/unity.gitignore) into the project as `.gitignore` before the first commit.
   - If you have files over 100 MB, use [Git LFS](https://git-lfs.com) (GitHub includes a small free quota).
2. **Full snapshots:** zip the project without the folders Unity regenerates:
   ```bash
   npm run backup:unity -- "/path/to/My Unity Project"
   ```
   Then upload the zip at `/admin/files` → **Back up a Unity project**. Files over 90 MB are uploaded in 50 MB parts automatically. Backups can only be listed or downloaded after signing in.

The storage meter on `/admin/files` shows how much of the free 10 GB you've used.

---

## Project layout

```
public/admin/            Sveltia CMS (index.html + config.yml)
src/content/games/<slug>/index.md + images     one folder per game
src/content/devlog/*.md + images               devlog posts
src/data/studio.json                           studio name, texts, socials (editable in the CMS)
src/pages/               site pages; g/ dl/ m/ stream from R2; api/admin/ = file-manager API
src/components/          UI components (GameCard, Gallery, ParticleField, …)
src/lib/                 helpers (R2 streaming, auth, images, game queries)
src/scripts/             client scripts (GSAP/Lenis motion, admin uploader)
scripts/backup-unity.sh  zip a Unity project for backup
wrangler.jsonc           Worker name + R2 bucket binding
```

## Security notes
- `/admin/files` and `/api/admin/*` require the `ADMIN_PASSWORD` session cookie, which is HttpOnly, SameSite=Strict and lasts 12 hours. Mutating requests from other origins are rejected.
- Changing the password (`wrangler secret put ADMIN_PASSWORD`) signs out every session.
- Public routes only read from `games/`, `apks/` and `media/`. `backups/` is reachable only through the admin API.
- The CMS needs your GitHub token to make changes. Without it, `/admin/` can't edit anything.
