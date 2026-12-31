# 3D environments

Environments are shown as film, not as playable builds. Each one is a folder in
`src/content/environments/<slug>/` (`index.md`, `cover.jpg`, 4 or 6 stills `still-01.jpg` …) and a
folder in `public/media/environments/<slug>/`:

| File | What it is |
|---|---|
| `hero.mp4` + `-sm.mp4` + `.webp` (1920 wide) + `-sm.webp` (960 wide) | Opening shot, title-free, also used on cards |
| `<clip>.mp4` + `-sm.mp4` + `.webp` + `-sm.webp` | The 4 or 5 shots named under `shots:` |
| `trailer.mp4` + `trailer.webp` + `trailer-sm.webp` | The full film with sound, 1080p, about 35 MB or less |

- Clips: silent H.264, 30 fps, 1920 wide (960 for `-sm`), 4 to 8 seconds, looping cleanly, about 4 MB or less.
- Stills: 16:9 or slightly wider, JPG.
- `hidden: true` keeps an environment's pages off the site. Its files in `public/` are still published.
- GitHub refuses files over 100 MB, so keep the 4K masters elsewhere.
