# Game asset standard

Every game on the site uses the same small set of assets in fixed shapes. Each
layout is built for exactly these shapes, so nothing is ever cropped, stretched or
letterboxed. Make only what is listed here.

The build checks shapes and counts (`src/lib/asset-standard.ts`). A game whose art
breaks a rule stops the build and lists every problem. `npm run game:check` runs the
same rules, plus the file limits, before publishing.

## The set

| Asset | Size | Format | Required | Where it shows |
|---|---|---|---|---|
| Icon | 1024×1024 (square, min 512) | PNG | Yes | Game page header, play page, home page rows |
| Cover | 1920×1080 (16:9, min 1280 wide) | JPG | Yes | Game page hero, home showcase, landscape play preview, link previews |
| Poster | 800×1200 (2:3) | JPG | Yes | Game cards, home page hero |
| Landscape screenshots | 1920×1080 (16:9), **4 or 6** | JPG | When the game runs landscape | Two-column gallery |
| Portrait screenshots | 1080×1920 (9:16), **4** | JPG | When the game runs portrait | Four-across row (2×2 on phones) |
| Logo | Transparent, about 1600 wide | PNG | Optional | Replaces the text title on the game page |
| Hover clip | 600×900 (2:3) | MP4 | Optional | Plays when a card is hovered (desktop only) |
| Trailer | YouTube video | YouTube ID | Optional | Game page |

The icon, cover and 800×1200 poster are also the sizes Google Play and the web game
portals ask for, so one set covers the site, the stores and the portals.

## Which screenshots a game needs

Screenshots belong to the game, not to a platform. The site sorts them by shape.

| How the game runs | Screenshots |
|---|---|
| Landscape only (WebGL or Android) | 4 or 6 landscape |
| Portrait only | 4 portrait |
| Both (a WebGL build that fills any screen, or landscape WebGL plus portrait Android) | 4 or 6 landscape **and** 4 portrait |

The build enforces this for WebGL games through `webglOrientation`: the play frame
takes the build's shape, so its screenshots must exist in that shape. A WebGL build
that fills any screen shape can supply both sets: capture it at 1920×1080 and at
1080×1920.

## Composition rules

- **Icon:** opaque, square corners (the site rounds them), no text, one clear subject.
- **Cover:** key art and the title logo. Keep the logo and main subject inside the
  central 90%, because link previews (LinkedIn, X) trim the edges slightly.
- **Poster:** title logo in the top third, key art below, 5% margin on every side.
- **Screenshots:** real captures of play at full resolution. No device frames, no
  added captions or marketing text. The game's own HUD stays. Show variety: different
  levels, worlds or moments, plus at most one menu or meta screen. Put the strongest
  first: the first portrait screenshot is also the play preview for portrait-only games.
- **Hover clip:** 4–6 seconds of gameplay that loops cleanly, cropped to 2:3, H.264,
  no audio, **1 MB or less**. Publishing copies it to `public/builds/<slug>/hover-<version>.mp4`.

## Files

They are made in the game repo's `portfolio/` folder (docs/PUBLISHING.md), and publishing
copies the images next to the game's `index.md` in `src/content/games/<slug>/`:

```
icon.png  cover.jpg  poster.jpg  logo.png
landscape-01.jpg … landscape-06.jpg
portrait-01.jpg … portrait-04.jpg
```

- JPG at quality 90 for everything except the icon and logo. The site makes its own
  WebP copies at the sizes each layout needs, so larger originals don't help.
- Each image **1.5 MB or less**, and a game's folder **8 MB or less**. Git stores every
  version forever.
- Publishing copies WebGL builds to `public/builds/<slug>/<version>/`, keeping only the current
  version on the site, and attaches APKs to a GitHub release per version (`docs/PUBLISHING.md`).

## WebGL builds

- The page's canvas must fill its window (width and height 100%), so the site can
  frame the build at any size. Set `webglOrientation` to the shapes the build supports:
  `landscape`, `portrait` or `both`.
- With `both`, desktop visitors get a phone-view toggle on the play page.

## Not part of the standard

Portrait covers, wide hero videos, feature graphics, captioned promo screenshots and
extra screenshots. Make them for a store listing if it needs them, but they don't go
on the site.
