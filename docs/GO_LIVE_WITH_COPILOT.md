# Go live with GitHub Copilot

This guide is written for **GitHub Copilot in VS Code (Agent mode)** working together with the site owner.

- 🤖 **Copilot** steps: Copilot runs these in the VS Code terminal and checks the result.
- 👤 **Owner** steps: these need a person to click or sign in. Copilot must **stop, explain what to do, and wait** until the owner says it's done.

**How to start (owner):** open this project folder in VS Code, open Copilot Chat, switch the mode dropdown to **Agent**, and send:

> Follow docs/GO_LIVE_WITH_COPILOT.md step by step. Run the 🤖 steps yourself, stop at every 👤 step and wait for me. Don't change any website code or design.

---

## Facts Copilot needs

| Thing | Value |
|---|---|
| Final GitHub repository | `https://github.com/Wajahat-Rana/Portfolio-Website` (owner signs in as **Wajahat-Rana**) |
| Branch | `main` |
| Cloudflare Worker name | `neonforge` (from `wrangler.jsonc`) |
| R2 bucket name | `studio-files` (from `wrangler.jsonc`) |
| Admin secret name | `ADMIN_PASSWORD` (16+ characters) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (or `npm run deploy`, which builds first) |
| Site URL variable | `SITE_URL`, read at build time by `astro.config.mjs` |
| CMS repo setting | `public/admin/config.yml` → `backend.repo` is already `Wajahat-Rana/Portfolio-Website` |

## Rules for Copilot
1. **Don't edit website code, styles or content** unless the owner asks. This guide is setup only.
2. **Never commit secrets.** `.dev.vars` is git-ignored and must stay that way. Never write tokens or passwords into files, commits or chat.
3. **Never run `git push --force`** or delete anything on GitHub or Cloudflare without the owner's explicit OK.
4. If a command fails, read the error, check the **Troubleshooting** table at the end, and explain the problem to the owner before trying something different.
5. After each 🤖 step, say in one line what happened (e.g. "✅ Build succeeded").

---

## Step 0 · Get the project onto this computer 👤
The code is in the private repository **RanaWajahatSaleem/Portfolio-Website**. Either:
- **Clone it:** in VS Code, open the Command Palette → **Git: Clone** → sign in as **RanaWajahatSaleem** → pick `Portfolio-Website`. Or:
- **Download it:** while signed in as RanaWajahatSaleem on github.com, open the repo → **Code → Download ZIP**, unzip it, and open the folder in VS Code. (A downloaded ZIP has no Git history; Step 3 handles that.)

## Step 1 · Check the tools 🤖
```bash
node -v      # must be v22 or newer
npm -v
git --version
```
If Node is missing or older than 22, 👤 the owner installs the LTS version from https://nodejs.org and restarts VS Code.

## Step 2 · Install and test locally 🤖
```bash
npm install
cp .dev.vars.example .dev.vars       # Windows PowerShell: Copy-Item .dev.vars.example .dev.vars
npm run check                         # expect: 0 errors
npm run build                         # expect: "[build] Complete!"
```
- Warnings like `npm warn install-scripts …` are expected and harmless.
- 👤 Owner: open `.dev.vars` and replace the example password with your own long passphrase (16+ characters). This one is only for local testing.
- Optional preview: `npm run dev`, then open http://localhost:4321 (stop it with Ctrl+C).

## Step 3 · Connect to the final GitHub repository
**👤 Owner first:**
1. Make sure https://github.com/Wajahat-Rana/Portfolio-Website exists. If it doesn't, create it at https://github.com/new as **Wajahat-Rana** with name `Portfolio-Website`, **without** a README, .gitignore or license, so it's empty.
2. In VS Code, click the **Accounts** icon (bottom-left) and make sure you're signed in to GitHub as **Wajahat-Rana**.

**🤖 Then Copilot:**
```bash
git rev-parse --is-inside-work-tree 2>/dev/null || (git init -b main && git add -A && git commit -m "Indie game studio website")
git remote remove origin 2>/dev/null; git remote add origin https://github.com/Wajahat-Rana/Portfolio-Website.git
git branch -M main
git push -u origin main
```
- If VS Code shows a GitHub sign-in pop-up, 👤 the owner clicks **Allow** and signs in as **Wajahat-Rana**.
- If the push is **rejected because the remote already has commits**, stop and ask the owner. Do **not** force-push.

✅ Done when https://github.com/Wajahat-Rana/Portfolio-Website shows the files.

## Step 4 · Enable Cloudflare R2 👤
1. Sign in at https://dash.cloudflare.com.
2. Left menu → **R2 Object Storage** → enable it (Cloudflare asks for a card; the free tier of 10 GB is not charged).

## Step 5 · Log the terminal in to Cloudflare 🤖 + 👤
```bash
npx wrangler login
```
A browser tab opens. 👤 The owner clicks **Allow**. The login link expires after a few minutes, so if it times out just run the command again.

Verify:
```bash
npx wrangler whoami      # should show the owner's email and account
```

## Step 6 · Create the private storage bucket 🤖
```bash
npx wrangler r2 bucket create studio-files
```
"Already exists" is fine. An error mentioning R2 not being enabled (often code 10042) means Step 4 wasn't finished.

## Step 7 · First deploy 🤖
```bash
npm run deploy
```
At the end it prints the live URL, like `https://neonforge.<subdomain>.workers.dev`. **Write it down; it's `SITE_URL` from now on.**

Then rebuild with the real URL, so links, sitemap, social previews and QR codes point to the live site:
```bash
SITE_URL=https://neonforge.<subdomain>.workers.dev npm run deploy
# Windows PowerShell:
# $env:SITE_URL="https://neonforge.<subdomain>.workers.dev"; npm run deploy
```

## Step 8 · Set the admin password 🤖 + 👤
```bash
npx wrangler secret put ADMIN_PASSWORD
```
👤 The owner types a **long passphrase (16+ characters)** into the prompt. Copilot must not choose, see or store it. This password protects `https://<site>/admin/files`.

## Step 9 · Check the live site 🤖
```bash
curl -s -o /dev/null -w "%{http_code}\n" https://<site>/              # 200
curl -s -o /dev/null -w "%{http_code}\n" https://<site>/games         # 200
curl -s -o /dev/null -w "%{http_code}\n" https://<site>/admin/login   # 200
curl -s -o /dev/null -w "%{http_code}\n" https://<site>/admin/files   # 302 (redirect to login)
```
👤 The owner opens the site in a browser. The home page should show the sky-blue hero with the mascot and an **"Our games are on their way!"** card (sample games are hidden on purpose).

## Step 10 · Auto-deploy from GitHub 👤
Cloudflare dashboard → **Workers & Pages** → **neonforge** → **Settings** → **Builds** → **Connect** → choose `Wajahat-Rana/Portfolio-Website`, branch `main`.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- **Variables and secrets (build)**: add `SITE_URL` = the live URL from Step 7

Save, then trigger a build once. From now on, every `git push` and every save in the CMS redeploys the site automatically.

## Step 11 · Sign in to the content editor 👤
1. Create a token at https://github.com/settings/personal-access-tokens/new (signed in as **Wajahat-Rana**):
   - Repository access: **Only select repositories** → `Portfolio-Website`
   - Repository permissions → **Contents: Read and write**
2. Open `https://<site>/admin/` → **Sign In Using Access Token** → paste it.

## Step 12 · Add real games 👤 (Copilot can help explain)
Follow **Step 7 in [HOME_SETUP.md](HOME_SETUP.md)**. In short:
1. Upload big files at `https://<site>/admin/files`: the WebGL build folder, APK, and gameplay clips.
2. In `/admin/` → **Games → New**, fill in the details and images. Make sure **Hidden (draft)** is **off**, then **Save**.
3. Set the real studio name, email and socials under **Studio settings**.
4. Delete the three sample games when your real ones are in.

---

## Troubleshooting

| Problem | What it means / fix |
|---|---|
| `Repository not found` on push | Signed in to the wrong GitHub account, or the repo name is wrong. Sign in to VS Code as **Wajahat-Rana** (Accounts icon, bottom-left) and check the remote with `git remote -v`. |
| Push rejected (`fetch first` / `non-fast-forward`) | The GitHub repo isn't empty. Ask the owner. Usually it's best to delete and recreate it empty, or pull and merge. Never force-push without permission. |
| `Timed out waiting for authorization code` | The Cloudflare login link expired. Run `npx wrangler login` again and click Allow quickly. |
| `You are not authenticated` | Run Step 5 again. |
| R2 error / code `10042` | R2 isn't enabled yet (Step 4). |
| `ADMIN_PASSWORD isn't set` on /admin/login | Run Step 8. |
| Images, links or QR codes point to `neonforge.example.workers.dev` | `SITE_URL` wasn't set at build time. Redo the second command of Step 7, and set it in Step 10. |
| Worker name `neonforge` already taken / want a different URL | Change `"name"` in `wrangler.jsonc` (lowercase letters, numbers, dashes), commit, and deploy again. |
| `node: command not found` / old Node | Install Node.js LTS (22+) from nodejs.org and restart VS Code. |
| `npm warn install-scripts …` | Harmless. Nothing to do. |
| WebGL game doesn't load | See [UNITY.md](UNITY.md): build with **Brotli**, **Decompression Fallback off**, and upload the whole build folder at `/admin/files`. |
