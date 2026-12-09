# Publishing a game

A game is published from your computer with one command in this repo. It reads the game repo's
`portfolio/` folder and the builds its `game.yml` points to, and the site's admin password is the
only credential it needs.

```
game repo                              this repo: npm run game:publish -- ../My-Game
├─ portfolio/  art + game.yml    ──►   1. check against docs/ASSET_STANDARD.md
├─ dist/ or Builds/WebGL/ (build)      2. write src/content/games/<slug>/
└─ Builds/my-game.apk                  3. build the site (stops here if anything breaks)
                                       4. upload the builds and hover clip to R2 through the site
                                       5. commit and push → Cloudflare deploys (1–3 min)
```

A failed step leaves the live site as it was: nothing is committed, and the page folder goes back
to its last commit.

## Set up a computer (once)

1. Install **Node.js 24** (<https://nodejs.org>) and **Git** (<https://git-scm.com>), signed in to a
   GitHub account that can push to this repo.
2. Clone this repo next to your game repos and install:
   ```sh
   git clone https://github.com/Wajahat-Rana/Portfolio-Website.git
   cd Portfolio-Website && npm install
   ```
3. Know the site's **admin password** (the one for `/admin/files`). The publish command asks for it.

To make the assets with Claude Code, also install the Claude Code setup from the private repo
`RanaWajahatSaleem/claude-setup`:

```sh
git clone https://github.com/RanaWajahatSaleem/claude-setup.git ~/claude-setup
cd ~/claude-setup && ./install.sh          # Windows: .\install.ps1
```

## Make the build portable (once per game)

The site serves a WebGL build from `/g/<slug>/<version>/` inside its play page, not from the
domain root. Before the first publish:

- **Relative paths.** Vite: `base: './'` in `vite.config.ts`. Unity builds are relative already; see
  [UNITY.md](UNITY.md) for its settings. A build with `/assets/...` URLs shows a blank page on the site.
- **Fills the window** at any size and shape, including a short landscape window (about 960×540) and a
  phone either way round. Menus must not clip.
- **Runs muted** for automated capture: a `?mute=1` URL flag (or equivalent) that starts no audio.
- **A capture hook** (web games): a dev/test object such as `window.__game` that can start a run and
  steer the player, so screenshots and clips show real play. Dusk Signal's `botPilot` is the model.
  Unity WebGL games need a small `.jslib` bridge for the same.

## Make the assets

Open Claude Code in the game repo and ask: **"Make the portfolio assets for this game."** The
`game-marketing-assets` skill reads [ASSET_STANDARD.md](ASSET_STANDARD.md) and this file, shows
samples for your approval, captures real gameplay, records the hover clip, writes `game.yml` and runs
`game:check`. Without Claude Code, make the same files by hand; `game:check` tells you what's off.

```
portfolio/
  game.yml
  icon.png  cover.jpg  poster.jpg  logo.png (optional)
  landscape-01.jpg … (4 or 6)   portrait-01.jpg … portrait-04.jpg
  hover.mp4 (optional)
```

Sizes, counts and file limits are in [ASSET_STANDARD.md](ASSET_STANDARD.md). Any other file in the
folder is an error.

### game.yml

```yaml
slug: my-game                 # URL and folder name; never change it after the first publish
title: My Game
version: 1.2.0                # raise it for every publish
webgl: Builds/WebGL           # the WebGL build folder (index.html at its top), relative to the game repo
apk: Builds/my-game.apk       # a signed .apk, relative to the game repo; webgl and/or apk
tagline: One punchy sentence for cards.     # 120 characters max
genres: [Puzzle, Arcade]
webglOrientation: both        # landscape | portrait | both; required with webgl
controls: Tap or click to jump.
description: |
  Markdown shown on the game page.

# Optional
status: released              # released | early-access | in-development | prototype | game-jam
releaseDate: 2026-12-04       # default: the first publish's date
engine: Unity 6               # default: Unity
featured: false               # pins it first on the home page
order: 100                    # lower comes first
accent: '#1f8fff'             # game page header background, under white text: mid-to-dark (contrast ≥ 3:1)
platforms: [ios]              # only platforms the builds can't show; web and android are added from them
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

A misspelt key is an error, so a typo can't silently drop a field. Two things are easy to get wrong:

- **`accent`** is the background of the game page's header, under white text. Use a mid-to-dark
  colour, not the game's neon highlight.
- **Real screenshots only.** No mock-ups, captions or frames; the site adds its own frame.

## Check, then publish

From this repo:

```sh
npm run game:check -- ../My-Game       # art, game.yml and the builds; changes nothing
npm run game:publish -- ../My-Game     # check, then publish
```

`game:publish` asks for the admin password (or reads `ADMIN_PASSWORD` from the environment), then
prints each step. When it says **Pushed**, the page is live within a few minutes: open the game page
and the play page on a desktop and a phone.

Commit `portfolio/` (and `tools/marketing/`, if the skill made it) in the game repo as usual.

- **Updates:** rebuild the game or change `portfolio/`, raise `version`, publish again. Every publish
  needs a new version, even for a text fix: one version's files never change once they're live. The
  page always follows `game.yml`; the first publish date stays unless `releaseDate` is set.
- **Versions:** each version's files get their own names in R2 (`games/<slug>/<version>/`, the versioned
  APK and hover clip), so the live page keeps working while the new one deploys and browsers never mix
  two builds. A publish keeps the files of the game's two previous publishes (the latest may still be
  deploying) and deletes older ones, so R2 holds at most three versions per game.
- **Storage:** the site refuses an upload that would take R2 past its 8 GB budget, before anything is
  uploaded (README, "Staying on the free plan"). No single build file may be over 512 MB.

## Removing a game

Delete `src/content/games/<slug>/`, commit and push. Then, in `/admin/files`, delete its build in the
**WebGL builds** tab and its files in **APKs** and **Media** to free the storage.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Play page is blank | Absolute asset paths (see "Make the build portable"), or `webgl` points one folder too high or low |
| Menu or title cut off in the play page | The game's layout doesn't handle short windows; test at 960×540 |
| `game:check`: accent too light | Pick a darker `accent` |
| "Sign-in failed: wrong admin password?" | Type the production admin password, not the one in `.dev.vars` |
| "Storage budget reached" | R2 is near its 8 GB budget; delete old builds or backups in `/admin/files` |
| "is already published" | Raise `version` in `game.yml` |
| "has uncommitted changes" | Someone edited `src/content/games/<slug>/` by hand; commit or discard that first |
| "is on branch …" or "commits that are not pushed yet" | Publish from `main`, with your own commits pushed first, so a publish pushes only itself |
| `git pull` or `git push` failed | Sign Git in to an account with write access to this repo, or resolve the local conflict. If the publish says it's committed but not pushed, run `git push` once it's fixed |
| Headless renders come out black | See the skill's `references/gotchas.md` (software GL, canvas size limits) |
