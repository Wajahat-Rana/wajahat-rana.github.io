import type { ImageMetadata } from 'astro';

/**
 * The CMS stores images next to each entry as bare filenames ("cover.jpg").
 * This map lets us turn those into optimised Astro image imports at build time.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/**/*.{png,jpg,jpeg,webp,avif,gif,svg}',
  { eager: true },
);

/**
 * Resolve an image reference relative to the folder of a content entry.
 * @param filePath entry.filePath, e.g. "src/content/games/my-game/index.md"
 * @param ref      value from frontmatter, e.g. "cover.jpg" or "./shots/1.png"
 */
export function resolveImage(filePath: string | undefined, ref: string | undefined | null): ImageMetadata | undefined {
  if (!ref) return undefined;
  const dir = (filePath ?? '').replace(/\\/g, '/').replace(/^\.?\/?/, '').split('/').slice(0, -1).join('/');
  const clean = ref.replace(/^\.\//, '');
  const key = `/${dir}/${clean}`.replace(/\/{2,}/g, '/');
  return modules[key]?.default;
}

/** Same as resolveImage but fails the build with a helpful message when the image is missing. */
export function requireImage(filePath: string | undefined, ref: string): ImageMetadata {
  const img = resolveImage(filePath, ref);
  if (!img) {
    throw new Error(`Image "${ref}" not found next to ${filePath}. Upload it from the CMS so it sits in the same folder as the entry.`);
  }
  return img;
}

/** Portrait art for game cards: poster if provided, otherwise the cover. */
export function posterOf(game: { filePath?: string; data: { poster?: string; cover: string } }): ImageMetadata {
  return resolveImage(game.filePath, game.data.poster) ?? requireImage(game.filePath, game.data.cover);
}

/** Square app icon: icon if provided, otherwise the cover (cropped). */
export function iconOf(game: { filePath?: string; data: { icon?: string; cover: string } }): ImageMetadata {
  return resolveImage(game.filePath, game.data.icon) ?? requireImage(game.filePath, game.data.cover);
}
