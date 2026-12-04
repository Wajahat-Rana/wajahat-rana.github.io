# Working on the website from another computer

This guide explains how to work on the site from an office computer or another
computer, publish games, and update the live website.

> **Using GitHub Copilot?** Use [GO_LIVE_WITH_COPILOT.md](GO_LIVE_WITH_COPILOT.md) instead. It's the same process written so Copilot's Agent mode can run the commands for you.

## 1. Install the tools

Install these on the other computer:

- **Node.js** 22 or newer (LTS): https://nodejs.org
- **Git**: https://git-scm.com
- **VS Code**: https://code.visualstudio.com

Configure Git once:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

Use the email associated with your GitHub account.

## 2. Clone and set up the repository

You need to clone the repository only if you want to edit website code or run
the site locally. You do not need a clone just to upload a game through the
browser CMS.

```powershell
git clone https://github.com/Wajahat-Rana/Portfolio-Website.git
cd Portfolio-Website
npm install
```

For local development only, create `.dev.vars`:

```powershell
Copy-Item .dev.vars.example .dev.vars
```

Open `.dev.vars` and set `ADMIN_PASSWORD` to a private passphrase of at least
16 characters. Never commit or share this file.

## 3. Preview the site locally

```powershell
npm run dev
```

Open http://localhost:4321. Stop the server with **Ctrl+C**.

Before pushing website code, run:

```powershell
npm run check
npm run build
```

`npm run check` must report 0 errors and the build must print
`[build] Complete!`.

## 4. Update website code and publish it

Always get the latest changes before editing:

```powershell
git pull --rebase origin main
```

Edit components, pages, or styles in VS Code. Then check, commit, and push:

```powershell
npm run check
npm run build
git add -A
git commit -m "Describe the website update"
git pull --rebase origin main
git push origin main
```

Never use `git push --force`. If the rebase reports conflicts, resolve them
before pushing.

Cloudflare Workers Builds should automatically build and deploy every commit
on `main`. Check **Cloudflare Dashboard → Workers & Pages → portfolio →
Builds**. If no build starts after about five minutes, trigger or retry the
build there.

Live site: https://portfolio.wajahatsaleem59.workers.dev

For a manual deployment from a cloned computer, first run `npx wrangler login`
and then:

```powershell
$env:SITE_URL = "https://portfolio.wajahatsaleem59.workers.dev"
npm run deploy
```

## 5. Upload a game

Game files are uploaded in the browser; cloning is not required.

Open https://portfolio.wajahatsaleem59.workers.dev/admin/files and sign in with
the production `ADMIN_PASSWORD`.

### WebGL build

1. In Unity, build WebGL with Brotli compression and Decompression Fallback off.
2. Select the complete Unity output folder containing `index.html`, `Build/`,
   and `TemplateData/`.
3. Enter the game slug, such as `ludo`.
4. Upload the folder under **Upload WebGL build**.

### Android APK

1. Use a signed `.apk` file, not an `.aab`.
2. Enter the same game slug and a version such as `1.0.0`.
3. Upload under **Upload Android APK**.
4. Copy the displayed APK file path and size.

### Hover video or other media

Upload a muted MP4 under **Upload media**, then copy its media path. Hover clips
are 2:3, 4–6 seconds and 1 MB or less (see `docs/ASSET_STANDARD.md`).

## 6. Add the game to the live site

Open https://portfolio.wajahatsaleem59.workers.dev/admin/ and sign in with a
GitHub fine-grained token that has **Contents: Read and write** access to
`Wajahat-Rana/Portfolio-Website`.

Create or edit the game and:

- use the same slug as the upload
- enable **Has a WebGL build**
- paste the APK file path, version, and size
- paste the media path into **Hover clip** when applicable
- select the icon, cover, poster and screenshots (sizes and counts: `docs/ASSET_STANDARD.md`)
- turn **Hidden (draft)** off
- save

The CMS commits to GitHub. Cloudflare should deploy the commit automatically,
usually within 1–3 minutes. Check the `portfolio` Worker’s **Builds** page if
it is not live after five minutes.

For a slug of `ludo`, test:

```text
Game page: https://portfolio.wajahatsaleem59.workers.dev/games/ludo
WebGL:     https://portfolio.wajahatsaleem59.workers.dev/play/ludo
APK:       https://portfolio.wajahatsaleem59.workers.dev/dl/ludo/<file-name>.apk
```

If the page is not updated, hard-refresh with **Ctrl+F5** after confirming the
Cloudflare build succeeded.

## 7. Sign in to the content editor (CMS)
1. Create a GitHub **fine-grained token** at https://github.com/settings/personal-access-tokens/new:
   - Repository access: only **Portfolio-Website**
   - Permissions → **Contents: Read and write**
2. Open `https://<your-site>/admin/`, choose **Sign In Using Access Token** and paste the token.

Also set your studio name, email, and social links under **Studio settings** in
the CMS. Delete any remaining sample games when your real games are ready.

## Unity build tips
See [UNITY.md](UNITY.md). In short: WebGL **Brotli** compression with **Decompression Fallback off**, and a signed release **APK** (not `.aab`).
