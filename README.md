# Wajahat Rana — game portfolio

**Live:** https://wajahat-rana.github.io

A bright, playful portfolio where visitors play my games in the browser, download them for
Android, read the devlog and find the press kit. Built with [Astro](https://astro.build) and hosted
free on GitHub Pages.

## Showcase a game

Each game lives in its own repo with a `portfolio/` folder (art + `game.yml`) and its builds. From
this repo:

```sh
npm run game:check -- ../My-Game      # checks the art, game.yml and builds; changes nothing
npm run game:publish -- ../My-Game    # puts it on the site
```

The site updates about 2 minutes later. **[docs/PUBLISHING.md](docs/PUBLISHING.md)** is the full
guide: setting up a computer, making the art, `game.yml`, updates, removing a game, troubleshooting.

## How it works

```
npm run game:publish -- ../My-Game
  ├─ art + page   → src/content/games/<slug>/
  ├─ WebGL build  → public/builds/<slug>/<version>/      (served at /play/<slug>/)
  ├─ hover clip   → public/builds/<slug>/hover-<version>.mp4
  ├─ APK          → a GitHub release of this repo        (downloaded from the game page)
  └─ commit + push → .github/workflows/deploy.yml builds the site → GitHub Pages
```

Every push to `main` deploys the site, whether it's a game, a devlog post or a code change. Nothing
needs a password, token or other service: publishing uses your normal GitHub sign-in, and the deploy
uses GitHub's built-in credentials.

### Limits (GitHub's, free plan)

| Limit | Size | What it means |
|---|---|---|
| Whole site | 1 GB | Roughly 30–50 Unity WebGL games. `game:publish` shows the size and warns near the limit. |
| One file in the repo | 100 MB | `game:check` refuses bigger WebGL files. |
| One APK | 2 GB | APKs go to releases, not the site, so they don't count toward the 1 GB. |
| Downloads | ~100 GB a month | A soft limit: roughly 3,000–5,000 plays of a 20–30 MB Unity game. |

Only the current version of each game's build is on the site, but older ones stay in Git history,
so the repo itself keeps growing. GitHub recommends keeping a repo under about 1 GB and asks for
less than 5 GB: around 1 GB, publish fewer interim builds of the same game.

## Other content

- **Devlog posts:** add `src/content/devlog/<post>.md` (frontmatter: `title`, `date`, `excerpt`,
  optional `cover` image next to it, `tags`, `game` slug, `draft`). Commit and push.
- **Studio name, texts, email and socials:** `src/data/studio.json`. Commit and push.
- **Home page picks:** `home` in `studio.json`. `spotlight` is the game embedded to play on the
  home page; `showcase` lists the games, in order, for the "worlds" section above it. Both use
  game slugs, and they come first in every game list.
- **Contact form:** set `web3formsKey` in `studio.json` to a free key from
  [web3forms.com](https://web3forms.com); without it the contact page shows the email address.

## Working on the site

Needs Node.js 24.

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # type check: must report 0 errors
npm run build      # the same build GitHub runs; output in dist/
npm run preview    # serve dist/ as the live site will
```

Change, check, build, then commit and push to `main`. Progress of each deploy:
**Actions** tab on GitHub.

## Project layout

```
src/content/games/<slug>/   one folder per game: index.md + its art (written by game:publish)
src/content/devlog/         devlog posts
src/data/studio.json        studio name, texts, email, socials, home page picks
public/builds/<slug>/       each game's current WebGL build and hover clip (written by game:publish)
src/pages/                  site pages
src/components/             UI components
src/lib/                    helpers; asset-standard.ts holds the art rules, site.ts the site address
scripts/publish/            game:check and game:publish
docs/                       PUBLISHING.md, ASSET_STANDARD.md, UNITY.md
.github/workflows/deploy.yml  builds and deploys to GitHub Pages
```
