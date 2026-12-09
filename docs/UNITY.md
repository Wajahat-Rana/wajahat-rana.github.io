# Unity → website checklist

## WebGL build settings

In **File → Build Profiles** (or Build Settings), switch the platform to **Web**. Then open
**Player Settings → Publishing Settings**:

| Setting | Value | Why |
|---|---|---|
| Compression Format | **Gzip** | Small download that the browser decompresses quickly. |
| Decompression Fallback | **On** | Required. GitHub Pages can't send the headers Unity's compressed files need; with the fallback, Unity's loader decompresses them itself. `game:check` refuses a build without it. |
| Data Caching | On | Faster second load. |

(Compression Format **Disabled** also works, with a bigger download.)

Also check **Player Settings → Resolution and Presentation**:
- Use the **Default** or **Minimal** WebGL template. The site's play page wraps the build in a frame
  with its own toolbar and fullscreen button.
- The canvas must fill the window at any size. Set `webglOrientation` in `portfolio/game.yml` to the
  shapes the build supports: `landscape`, `portrait` or `both`.
- Don't enable multithreading (WebAssembly threads): it needs server headers GitHub Pages can't send.

Keep the download small: strip unused packages, compress textures, and use
**IL2CPP Code Optimization: Disk Size** for release builds. No single build file may be over 100 MB.

## Android

Build a **release APK** (`.apk`, not `.aab`) signed with your keystore. Players can't install
`.aab` files directly. The APK is attached to a GitHub release, so it may be up to 2 GB.

## Publish

1. Build WebGL into a folder such as `Builds/WebGL/` (it contains `index.html`, `Build/` and
   `TemplateData/`), and/or build the APK.
2. Point `webgl` and `apk` in `portfolio/game.yml` at them, and raise `version`.
3. From the site repo: `npm run game:publish -- ../My-Unity-Game` ([PUBLISHING.md](PUBLISHING.md)).

The game is then playable at `/play/<slug>/`, and the game page shows a Download APK button with a
QR code for desktop visitors.

## The game's own repo

Use a GitHub repo per project, with [unity.gitignore](unity.gitignore) as its `.gitignore`. It keeps
`Library/`, `Temp/` and other regenerated folders out, and also `Builds/` and `*.apk`: publishing reads
the builds from your computer, so they don't need to be in Git. To keep builds in the repo anyway,
delete the `/[Bb]uilds/` and `*.apk` lines; GitHub then refuses any single file over 100 MB.
