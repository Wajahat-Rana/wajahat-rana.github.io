# Showcasing a game

One command puts a game on the site. It reads the game repo's `portfolio/` folder (art and
`game.yml`) and the builds `game.yml` points to.

```
game repo                              this repo: npm run game:publish -- ../My-Game
├─ portfolio/   art + game.yml   ──►   1. check against docs/ASSET_STANDARD.md and GitHub's limits
├─ WebGL build folder            ──►   2. copy the art and page to src/content/games/<slug>/,
└─ APK                                    the build and hover clip to public/builds/<slug>/
                                       3. build the site (stops here if anything breaks)
                                       4. attach the APK to a GitHub release of this repo
                                       5. commit and push → GitHub Pages updates in about 2 minutes
```

If a step fails, nothing is committed and the live site stays as it was. (An APK already attached
to its release stays there; publishing the same version again replaces it.)

This repo must stay **public**: APK downloads come from its GitHub releases, and a private repo's
release files give visitors a 404.

## Set up a computer (once)

1. Install **Node.js 24** (<https://nodejs.org>), **Git** (<https://git-scm.com>) and the
   **GitHub CLI** (<https://cli.github.com>).
2. Sign in: `gh auth login` (an account that can push to this repo), then `gh auth setup-git` so Git
   uses the same sign-in.
3. Clone this repo next to your game repos and install:
   ```sh
   git clone https://github.com/Wajahat-Rana/wajahat-rana.github.io.git
   cd wajahat-rana.github.io && npm install
   ```

To make the art with Claude Code, also install the Claude Code setup from the private repo
`RanaWajahatSaleem/claude-setup`:

```sh
git clone https://github.com/RanaWajahatSaleem/claude-setup.git ~/claude-setup
cd ~/claude-setup && ./install.sh          # Windows: .\install.ps1
```

## Each new game

### 1. Make the builds

- **Unity WebGL:** follow [UNITY.md](UNITY.md). The one setting that matters for this site:
  **Decompression Fallback: On**. GitHub Pages can't serve Unity's compressed files without it, and
  `game:check` refuses such a build.
- **HTML5 / Three.js (Vite):** `base: './'` in `vite.config.ts`, so the build works from any folder.
  A build with `/assets/...` paths shows a blank page on the site.
- **APK:** an `.apk` (not `.aab`; players can't install those directly), release-signed if you have
  a keystore, debug-signed otherwise (UNITY.md).
- **A web portal's SDK in the build** (Playgama, CrazyGames, …): the build must also run without the
  portal, with no ads or ad offers, because the site doesn't load it (UNITY.md).
- The game must fill its window at any size, including a short landscape window (about 960×540) and
  a phone either way round.

### 2. Make the art

Open Claude Code in the game repo and ask: **"Make the portfolio assets for this game."** The
`game-marketing-assets` skill reads [ASSET_STANDARD.md](ASSET_STANDARD.md) and this file, shows you
samples to approve, captures real gameplay, records the hover clip and writes `portfolio/game.yml`.

Without Claude Code, make the same files by hand:

```
portfolio/
  game.yml
  icon.png  cover.jpg  poster.jpg  logo.png (optional)
  landscape-01.jpg … (4 or 6)   portrait-01.jpg … portrait-04.jpg
  hover.mp4 (optional)
```

Sizes, counts and limits are in [ASSET_STANDARD.md](ASSET_STANDARD.md). Any other file in the
folder is an error.

### 3. Fill in game.yml

```yaml
slug: my-game                 # the page address (/games/my-game/); never change it later
title: My Game
version: 1.0.0                # raise it for every publish
webgl: Builds/WebGL           # the WebGL build folder (index.html at its top), relative to the game repo
apk: Builds/my-game.apk       # the APK, relative to the game repo; webgl and/or apk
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
accent: '#1f8fff'             # game page header background, under white text: mid-to-dark
platforms: [ios]              # only platforms the builds can't show; web and android are added from them
minAndroid: '7.0'
changelog: Fixed the jump on small phones.   # also the APK release's notes
trailerYouTubeId: dQw4w9WgXcQ
links:
  playStore: https://play.google.com/store/apps/details?id=…
  appStore: https://…
  itch: https://…
  steam: https://…
  github: https://…
```

A misspelt key is an error, so a typo can't silently drop a field.

### 4. Check, then publish

From this repo:

```sh
npm run game:check -- ../My-Game       # changes nothing; fix what it lists and run it again
npm run game:publish -- ../My-Game
```

When it prints **Pushed**, the site updates in about 2 minutes (progress: the repo's **Actions**
tab). Open the game page and the play page on a desktop and a phone.

Commit `portfolio/` in the game repo as usual.

## Updating a game

Rebuild it or change `portfolio/`, raise `version` in `game.yml`, and publish again. Each version is
published once, so a browser never mixes files from two builds. The page always follows `game.yml`;
the first publish date stays unless `releaseDate` is set.

## Hiding a game

Add `hidden: true` to the top block of `src/content/games/<slug>/index.md`, then commit and push. The
game leaves every page, its own pages and its build included, but its files stay in this repo. Delete
the line to show it again. Publishing an update keeps it hidden. This repo and its releases are
public, so an APK can still be found on GitHub.

To publish a new game hidden from the start, add `--hidden`:
`npm run game:publish -- ../My-Game --hidden`. Its APK goes into a **draft** release, which only this
repo's members can see. To reveal it later, delete `hidden: true` from its `index.md`, commit and push,
and publish the release: `gh release edit <slug>-v<version> --draft=false` (until then the page's
download link gives a 404).

## Removing a game

In this repo, delete `src/content/games/<slug>/` and `public/builds/<slug>/`, then commit and push.
Its APK releases can be deleted on GitHub under **Releases**.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Play page is blank | Absolute asset paths (Vite `base: './'`), or `webgl` points one folder too high or low |
| `game:check`: "can't serve Unity's compressed build files" | Turn Decompression Fallback on and rebuild (UNITY.md) |
| `game:check`: file over 100 MB | GitHub refuses it. Shrink the build (texture compression, stripping) |
| Menu or title cut off in the play page | The game doesn't handle short windows; test at 960×540 |
| `game:check`: accent too light | Pick a darker `accent` |
| "is already published" | Raise `version` in `game.yml` |
| "has uncommitted changes" | Someone edited that game's folder by hand; commit or discard it first |
| "is on branch …" or "commits that are not pushed yet" | Publish from `main`, with your own commits pushed first |
| "The GitHub CLI (gh) is needed" | Install it and run `gh auth login` (only needed for APKs) |
| `git pull` or `git push` failed | Run `gh auth setup-git`, or resolve the local conflict. If it says committed but not pushed, `git push` once fixed |
| Site near 1 GB | Remove old games (above) |
| Page not updated after 5 minutes | Check the **Actions** tab on GitHub for a failed deploy and its log |
