# Unity → website checklist

## WebGL build settings

In **File → Build Profiles** (or Build Settings), switch the platform to **Web/WebGL**. Then open **Player Settings → Publishing Settings**:

| Setting | Value | Why |
|---|---|---|
| Compression Format | **Brotli** | Smallest download. The site sends the right `Content-Encoding: br` header. |
| Decompression Fallback | **Off** | Not needed, since the server handles the headers. Turn it **on** only if you host the build somewhere else that can't set headers. |
| Name Files As Hashes | On (recommended) | Lets browsers cache build files safely across updates. |
| Data Caching | On | Faster second load. |

Also check **Player Settings → Resolution and Presentation**:
- Use the **Default** or **Minimal** WebGL template. The site's player page wraps the build in an iframe with its own toolbar and fullscreen button.
- Set `webglOrientation` in the game's `portfolio/game.yml` to the shapes the build supports: `landscape`, `portrait` or `both`.

Tips:
- Keep the first download small: strip unused packages, crunch-compress textures, and use **IL2CPP Code Optimization: Disk Size** for release builds.

## Publish
1. Build WebGL into a folder such as `Builds/WebGL/` (it contains `index.html`, `Build/` and `TemplateData/`), and/or build a **release APK** (`.apk`, not `.aab`) signed with your keystore. Players can't install `.aab` files directly.
2. Point `webgl` and `apk` in `portfolio/game.yml` at them, and raise `version`.
3. From this repo: `npm run game:publish -- ../My-Unity-Game` ([PUBLISHING.md](PUBLISHING.md)).

The build is then playable at `/play/<slug>`, and the game page shows a Download APK button with a QR code for desktop visitors.

## Backups
- **Version history:** a private GitHub repo per project, with [unity.gitignore](unity.gitignore) as its `.gitignore`.
- **Snapshots:** `npm run backup:unity -- "/path/to/Project"`, then upload the zip at `/admin/files` → **Back up a Unity project**.

Restore a snapshot by downloading it from the **Backups** tab, unzipping it and opening the folder in Unity Hub. Unity rebuilds `Library/` on first open.
