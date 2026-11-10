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
- If the game targets phones in portrait, set the game's **WebGL orientation** to *portrait* in the CMS.

Tips:
- Keep the first download small: strip unused packages, crunch-compress textures, and use **IL2CPP Code Optimization: Disk Size** for release builds.
- Test locally with `npm run preview`, which uses Cloudflare's real runtime, after uploading at `/admin/files`.

## Upload the build
1. Build into a folder such as `Builds/WebGL/`. It contains `index.html`, `Build/` and `TemplateData/`.
2. Open `/admin/files` → **Upload WebGL build**.
3. Enter the game slug and choose that folder. Leave "Delete the previous build first" ticked.
4. In the CMS, tick **Has a WebGL build** on the game and save.

The build is then playable at `/play/<slug>`. The raw build is at `/g/<slug>/`.

## Android APK
1. Build a **release APK** (`.apk`, not `.aab`) signed with your keystore. Players can't install `.aab` files directly.
2. Upload it at `/admin/files` → **Upload Android APK** with the version number.
3. Paste the shown **APK file** path, version and size into the game in the CMS.

The game page then shows a Download APK button and a QR code for desktop visitors.

## Backups
- **Version history:** a private GitHub repo per project, with [unity.gitignore](unity.gitignore) as its `.gitignore`.
- **Snapshots:** `npm run backup:unity -- "/path/to/Project"`, then upload the zip at `/admin/files` → **Back up a Unity project**.

Restore a snapshot by downloading it from the **Backups** tab, unzipping it and opening the folder in Unity Hub. Unity rebuilds `Library/` on first open.
