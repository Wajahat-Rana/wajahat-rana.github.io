# Going live from your home laptop

A checklist for moving this project to another computer and putting the site online.
Expect about 30–40 minutes the first time.

> **Using GitHub Copilot?** Use [GO_LIVE_WITH_COPILOT.md](GO_LIVE_WITH_COPILOT.md) instead. It's the same process written so Copilot's Agent mode can run the commands for you.

## 1. Install the tools (skip any you already have)
- **Node.js** 22 or newer (LTS): https://nodejs.org
- **Git**: https://git-scm.com (macOS: run `git --version` in Terminal and accept the install prompt)
- **VS Code**: https://code.visualstudio.com (optionally with the Claude Code extension)

## 2. Unpack and preview the project
1. Unzip `Portfolio-Website.zip` somewhere convenient, e.g. `Documents/Portfolio-Website`.
2. Open that folder in VS Code (**File → Open Folder…**).
3. Open a terminal (**Terminal → New Terminal**) and run:
   ```bash
   npm install
   cp .dev.vars.example .dev.vars      # Windows: copy .dev.vars.example .dev.vars
   ```
4. Open `.dev.vars` and set `ADMIN_PASSWORD` to a long passphrase (16+ characters).
5. Start the preview with `npm run dev`, then open http://localhost:4321.

## 3. Push the code to GitHub
The project already points at `https://github.com/Wajahat-Rana/Portfolio-Website`.
```bash
git push -u origin main
```
Sign in as **Wajahat-Rana** when VS Code or the browser asks.

## 4. Put it on Cloudflare
1. In https://dash.cloudflare.com, open **R2 Object Storage** and enable it. It asks for a card, but the free 10 GB isn't charged.
2. In the VS Code terminal:
   ```bash
   npx wrangler login                          # click "Allow" in the browser
   npx wrangler r2 bucket create studio-files  # private storage for builds, APKs and backups
   npm run deploy                              # builds and uploads the site
   npx wrangler secret put ADMIN_PASSWORD      # the password for /admin/files on the live site
   ```
3. `npm run deploy` prints your live address, something like `https://neonforge.<your-name>.workers.dev`. Open it.

## 5. Auto-deploy on every change (recommended)
1. Cloudflare dashboard → **Workers & Pages** → **neonforge** → **Settings → Builds → Connect** → choose `Wajahat-Rana/Portfolio-Website`.
2. Settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Build variable: `SITE_URL` = your live address from step 4 (e.g. `https://neonforge.yourname.workers.dev`)
3. Save, then **Retry/trigger a build** once so `SITE_URL` takes effect.

From now on, every save in the CMS or every `git push` redeploys the site automatically.

## 6. Sign in to the content editor (CMS)
1. Create a GitHub **fine-grained token** at https://github.com/settings/personal-access-tokens/new:
   - Repository access: only **Portfolio-Website**
   - Permissions → **Contents: Read and write**
2. Open `https://<your-site>/admin/`, choose **Sign In Using Access Token** and paste the token.

## 7. Add your games
For each game:
1. **Big files** → `https://<your-site>/admin/files` (sign in with `ADMIN_PASSWORD`):
   - WebGL build folder → *Upload WebGL build*
   - APK → *Upload Android APK* (copy the file path and size it shows)
   - Gameplay clips → *Upload media* (copy the `/m/...` URL)
     - Short muted MP4 (5–10 s, under ~5 MB) → the game's **Hover clip**
     - Wide 16:9 loop (under ~15 MB) → the game's **Hero video**
2. **Game page** → `/admin/` → **Games → New**:
   - Title, tagline, description, genres, platforms
   - Cover (16:9), Poster (portrait 4:5), App icon (square), Screenshots
   - Tick **Has a WebGL build** and/or paste the **APK file** path
   - Make sure **Hidden (draft)** is **off**, then **Save**
3. When your real games are in, delete the three sample games ("Project Aurora", "Pocket Orbit", "Hollow Signal"). They're hidden on the live site but still show in local previews.

Also set your real studio name, email and social links under **Studio settings** in the CMS.

## Unity build tips
See [UNITY.md](UNITY.md). In short: WebGL **Brotli** compression with **Decompression Fallback off**, and a signed release **APK** (not `.aab`).
