# Publishing a game

A game is published from its own repo. Its `portfolio/` folder holds the art and text,
and a GitHub release holds the builds. The **Publish game** workflow in this repo turns
them into a game page plus files in R2, and Cloudflare deploys the result.

New to this? [SHOWCASE_GUIDE.md](SHOWCASE_GUIDE.md) covers the whole path, from setting up a computer
to a live page, including making the assets.

```
game repo                             this repo (Publish game workflow)
├─ portfolio/   art + game.yml   ──►  1. check against docs/ASSET_STANDARD.md
└─ release v1.2.0                     2. write src/content/games/<slug>/
   ├─ MyGame-WebGL.zip           ──►  3. build the site (stops here if anything breaks)
   └─ my-game.apk                     4. upload this release's files to R2
                                      5. commit → Cloudflare deploys (1–3 min)
```

The workflow refuses, before uploading anything, when R2 would pass the 8 GB storage
budget. See "Staying on the free plan" in the README.

## Each release

1. Update `portfolio/` if the art or text changed, and commit.
2. On GitHub, open **Releases → Draft a new release**. Use a tag like `v1.2.0` and attach:
   - the WebGL build as **one .zip** (the folder Unity built, with `index.html` inside);
   - the **.apk**.

   Attach either one, or both.
3. Publish the release. With the trigger set up (below), the game is live in about
   5 minutes. Without it, start the workflow yourself:
   ```sh
   gh workflow run publish-game.yml --repo Wajahat-Rana/Portfolio-Website \
     -f repo=Wajahat-Rana/My-Game -f tag=v1.2.0
   ```
   Or use this repo's **Actions → Publish game → Run workflow**.

Progress and errors are in this repo's **Actions** tab. A failed run never changes the
live site. Re-run it from there once the problem is fixed.

- **Versions:** each release's files get their own names (`games/<slug>/<version>/`, the
  versioned APK and hover clip). The live page keeps working while the new one deploys, and
  browsers never mix cached files from two builds. The next release deletes the files that
  the live page no longer uses, so R2 holds at most two releases per game.
- **The page follows `game.yml`:** each release rewrites the game's page from `portfolio/`,
  replacing edits made in the CMS. Two things carry over: a game hidden in the CMS stays
  hidden, and the first release date stays unless `game.yml` sets `releaseDate`.
- **One repo per slug:** a slug belongs to the repo that first published it, matched by
  GitHub's repo ID. Renaming the repo or moving it to another account keeps the slug; another
  repo using the same slug is refused.
- **Builds:** a release needs a WebGL zip or an APK, and no single file may be over 512 MB.
- **Queue:** one publish runs at a time. If two more releases arrive during a run, GitHub
  keeps only the newest waiting one: re-run the other from the Actions tab.

Check a game before releasing it (from this repo):

```sh
npm run game:check -- --game ../My-Game --release path/to/folder-with-zip-and-apk
```

## The portfolio folder

```
portfolio/
  game.yml
  icon.png  cover.jpg  poster.jpg  logo.png (optional)
  landscape-01.jpg … (4 or 6)   portrait-01.jpg … portrait-04.jpg
  hover.mp4 (optional)
```

Sizes, counts and file limits are in [ASSET_STANDARD.md](ASSET_STANDARD.md). Any other
file in the folder is an error.

### game.yml

```yaml
slug: my-game                 # URL and folder name; never change it after the first release
title: My Game
tagline: One punchy sentence for cards.     # 120 characters max
genres: [Puzzle, Arcade]
webglOrientation: both        # landscape | portrait | both; required when the release has a WebGL zip
controls: Tap or click to jump.
description: |
  Markdown shown on the game page.

# Optional
status: released              # released | early-access | in-development | prototype | game-jam
releaseDate: 2026-12-04       # default: the first release's date
engine: Unity 6               # default: Unity
featured: false               # pins it first on the home page
order: 100                    # lower comes first
accent: '#1f8fff'             # game page header background, under white text: mid-to-dark (contrast ≥ 3:1)
platforms: [ios]              # only platforms the release can't show; web and android are added from the builds
minAndroid: '7.0'
changelog: Fixed the jump on small phones.
trailerYouTubeId: dQw4w9WgXcQ
links:
  playStore: https://play.google.com/store/apps/details?id=…
  appStore: https://…
  itch: https://…
  steam: https://…
  github: https://…
```

A misspelt key is an error, so a typo can't silently drop a field.

## One-time setup

### 1. R2 key (this repo)

1. Cloudflare dashboard → **R2 → Manage API tokens → Create API token**.
2. Permission **Object Read & Write**, applied to the bucket **studio-files** only.
3. Copy the **Access Key ID**, the **Secret Access Key**, and your **Account ID** (it
   is part of the endpoint shown, `https://<account-id>.r2.cloudflarestorage.com`).
4. Add them as secrets of this repo (**Settings → Secrets and variables → Actions**),
   or with the GitHub CLI:
   ```sh
   gh secret set R2_ACCOUNT_ID        --repo Wajahat-Rana/Portfolio-Website
   gh secret set R2_ACCESS_KEY_ID     --repo Wajahat-Rana/Portfolio-Website
   gh secret set R2_SECRET_ACCESS_KEY --repo Wajahat-Rana/Portfolio-Website
   ```

### 2. Release trigger (each game repo, optional)

Skip this if you prefer to start the workflow by hand.

1. Create a GitHub **fine-grained token**
   (<https://github.com/settings/personal-access-tokens/new>). Under repository access,
   choose **Only select repositories → Portfolio-Website**, with the permission
   **Contents: Read and write** (GitHub requires that permission to start the workflow).
   Note its expiry date: publishing stops when it expires.

   GitHub needs that permission to start the workflow, but it also lets the token change
   this repo's files. A copy sits in every game repo, so set an expiry (90 days is
   reasonable) rather than none, and only add it to repos whose workflows you control.
2. In each game repo, copy [templates/portfolio-release.yml](templates/portfolio-release.yml)
   to `.github/workflows/portfolio-release.yml`, then add the token as its secret:
   ```sh
   gh secret set PORTFOLIO_TOKEN --repo Wajahat-Rana/My-Game
   ```

### 3. Private game repos (only if any are private)

The workflow can read public game repos as they are. Private ones need a token:

1. **Sign in as the account that owns the game repos** (Wajahat-Rana). A token made by a
   collaborator account can't read another account's private repos, however much access
   that collaborator has.
2. Create a **fine-grained** token (<https://github.com/settings/personal-access-tokens/new>):
   name `portfolio-read-games`, expiry about a year, resource owner Wajahat-Rana,
   **Only select repositories** → the private game repos, **Contents: Read-only** (GitHub
   adds Metadata: Read-only). Not a classic token: its `repo` scope can write to every repo.
3. Add it to this repo: `gh secret set GAME_REPOS_TOKEN --repo Wajahat-Rana/Portfolio-Website`,
   or **Settings → Secrets and variables → Actions**.

For each new private game, edit the token and add the repo to it; the value stays the same.

## Removing a game

Delete `src/content/games/<slug>/` (or the game in `/admin/`). Then, in `/admin/files`,
delete `games/<slug>/`, `apks/<slug>/` and `media/<slug>/` to free the storage.

## Costs

This repo is private, so each run uses GitHub Actions minutes: about 4 of the 2,000
free minutes a month. Public game repos' trigger runs are free. Each publish is one
Cloudflare build, out of 3,000 free build minutes a month.
