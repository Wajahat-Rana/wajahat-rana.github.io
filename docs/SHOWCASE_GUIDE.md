# Showcasing a game on the site

From a game in its own GitHub repo to a finished page on the site, on any computer. This guide is
the order of work; the details live in the documents it links:

- [ASSET_STANDARD.md](ASSET_STANDARD.md): which images and clips, their sizes and limits.
- [PUBLISHING.md](PUBLISHING.md): `game.yml`, releases, the publish workflow and its one-time setup.
- [UNITY.md](UNITY.md): Unity WebGL and Android build settings.

```
game repo                                          this repo
1. build works from any folder (one-time)
2. portfolio/  art + clips + game.yml   ──check──► npm run game:check
3. GitHub release: WebGL .zip and/or .apk ───────► Publish game workflow → live page
```

## 1. Set up the computer (once)

| Tool | Why | Get it |
|---|---|---|
| Node.js 24 | the check and the asset scripts | <https://nodejs.org> |
| Git and the GitHub CLI (`gh`) | clone, releases, secrets | <https://git-scm.com>, <https://cli.github.com> |
| Claude Code | makes the assets with the `game-marketing-assets` skill | <https://claude.com/claude-code> |

Sign in with `gh auth login`, using the account that owns the game repos (Wajahat-Rana). Add the
`workflow` scope with `gh auth refresh -h github.com -s workflow` if you'll push workflow files.

**The Claude Code setup (skills, rules, hooks).** It lives in the private repo
`RanaWajahatSaleem/claude-setup`. The account you sign in with needs access to it: add that account as a
collaborator on the repo, or transfer the repo to that account. Then:

```sh
git clone https://github.com/RanaWajahatSaleem/claude-setup.git ~/claude-setup
cd ~/claude-setup && ./install.sh          # Windows: .\install.ps1
```

The installer links the skills into `~/.claude` and installs the marketing toolkit (headless Chromium,
sharp, ffmpeg) in `~/tools/marketing`. Install Node.js first, or re-run the installer after. On a
computer that already has the setup, `cd ~/claude-setup && git pull && ./install.sh` brings the latest skills.

**This repo**, for `game:check`:

```sh
git clone https://github.com/Wajahat-Rana/Portfolio-Website.git
cd Portfolio-Website && npm install
```

## 2. Make the build portable (once per game)

The site serves a WebGL build from `/g/<slug>/<version>/`, not from the domain root, inside its
play page. Before the first release:

- **Relative paths.** Vite: `base: './'` in `vite.config.ts`. Unity builds are relative already; check
  [UNITY.md](UNITY.md) for compression. A build with `/assets/...` URLs shows a blank page on the site.
- **Fills the window** at any size and shape, including a short landscape window (about 960×540) and a
  phone either way round. Menus must not clip.
- **Runs muted** for automated capture: a `?mute=1` URL flag (or equivalent) that starts no audio.
- **A capture hook** (web games): a dev/test object such as `window.__game` that can start a run, read
  the state and steer the player, so screenshots and clips show real play. Dusk Signal's `botPilot` is the
  model. Unity WebGL games need a small `.jslib` bridge for the same; agree on it before capturing.

Check it locally from a nested path, the way the site serves it:

```sh
npm run build
node ~/.claude/skills/game-marketing-assets/scripts/serve.mjs dist 4517 /g/my-game/test/
# open http://localhost:4517/g/my-game/test/
```

## 3. Make the assets

Open Claude Code in the game repo and ask: **"Make the portfolio assets for this game."** The
`game-marketing-assets` skill takes it from there. It reads ASSET_STANDARD.md and PUBLISHING.md from this
repo, then works sample-first:

1. Learns the game: title, display font, palette, modes, controls, the capture hook.
2. Shows **samples** of the icon, cover and poster on one contact sheet with a recommendation.
   Nothing more is made until you approve a direction.
3. Captures real gameplay screenshots in landscape and/or portrait (whatever the build supports), picks
   the strongest 4 or 6 landscape and 4 portrait, and shows them.
4. Records the hover clip: real play, 6 seconds, a seamless loop, 1 MB at most.
5. Writes `portfolio/game.yml`, checking every claim in the description against the game.
6. Runs `game:check` and shows the final contact sheet.

The scripts it writes stay in the game repo under `tools/marketing/`, so the art can be re-rendered
after the game changes. [Dusk Signal](https://github.com/Wajahat-Rana/prototype25/tree/main/tools/marketing)
is the reference: key art from the game's own renderer, bot-flown stills, and the virtual-clock hover clip.

Without Claude Code, make the same files by hand. Any tool works as long as the sizes, counts and file
limits in ASSET_STANDARD.md are exact; `game:check` tells you what's off.

Two things that are easy to get wrong:

- **`accent`** in `game.yml` is the background of the game page's header, under white text. Use a
  mid-to-dark colour, not the game's neon highlight. `game:check` refuses anything under 3:1 contrast.
- **Real screenshots only.** No mock-ups, captions or frames; the site adds its own frame.

## 4. Check

From this repo, with the release files in a folder:

```sh
npm run game:check -- --game ../My-Game --release ../My-Game/release
```

It checks `game.yml`, every image's size, shape and file size, the hover clip, the build zip and APK,
and that the screenshot sets match the WebGL orientation. Fix what it lists and run it again.

## 5. Publish

1. Commit and push `portfolio/` (and `tools/marketing/`) in the game repo.
2. On GitHub, **Releases → Draft a new release**: a tag like `v1.0.0`, with the WebGL build as one
   `.zip` (with `index.html` at its root) and/or the `.apk`. Publish it.
3. With the trigger installed ([PUBLISHING.md](PUBLISHING.md), one-time setup 2), the page goes live
   in about 5 minutes. Without it:
   ```sh
   gh workflow run publish-game.yml --repo Wajahat-Rana/Portfolio-Website -f repo=Wajahat-Rana/My-Game -f tag=v1.0.0
   ```
4. Watch this repo's **Actions** tab. A failed run changes nothing on the live site; fix and re-run it.
5. Open the live game page and the play page on a desktop and a phone.

A private game repo also needs the `GAME_REPOS_TOKEN` secret in this repo (PUBLISHING.md, one-time
setup 3).

## Later

- **Updates:** change the game or `portfolio/`, then publish a new release with a higher tag. The page
  follows `game.yml`; edits made in the CMS are replaced, except hiding a game and its first release date.
- **Renaming or moving the game repo** is fine at any time: the site recognises the repo by its GitHub
  ID. Never change `slug` after the first release; it's the page's address.
- **Removing a game:** see PUBLISHING.md.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Play page is blank or shows "Build coming soon" | Absolute asset paths (step 2), or the zip has an extra folder level above `index.html` |
| Menu or title cut off in the play page | The game's layout doesn't handle short windows; test at 960×540 |
| `game:check`: accent too light | Pick a darker `accent` (step 3) |
| Publish refused: storage budget | R2 is near its 8 GB budget; delete old builds or backups in `/admin/files` |
| Run fails at "Look up the game repo": `Bad credentials (401)` | `GAME_REPOS_TOKEN` holds a wrong value: regenerate the token and update the secret |
| Run fails at "Look up the game repo": `Not Found (404)` | The token can't see the repo: it must be made by the repo's owner, list the repo under its repository access, and have Contents: Read-only (PUBLISHING.md, one-time setup 3) |
| Publish refused: slug belongs to another repo | Another game already uses that slug; choose a new one in `game.yml` |
| Headless renders come out black | See the skill's `references/gotchas.md` (software GL, canvas size limits) |
