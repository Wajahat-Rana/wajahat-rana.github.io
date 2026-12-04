import type { ImageMetadata } from 'astro';
import { assetProblems, isPortrait, type Shape } from './asset-standard';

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

type GameArt = { id: string; filePath?: string; data: { icon: string; cover: string; poster: string; screenshots: string[] } };
type GameBuild = GameArt & { data: { webgl: boolean; webglOrientation: Shape | 'both' } };

/** 2:3 portrait art for game cards and the home hero. */
export const posterOf = (game: GameArt) => requireImage(game.filePath, game.data.poster);

/** Square app icon. */
export const iconOf = (game: GameArt) => requireImage(game.filePath, game.data.icon);

/** Screenshots split by shape, each group in the order the CMS lists them. */
export function screenshotsOf(game: GameArt) {
  const shots = game.data.screenshots.map((s) => requireImage(game.filePath, s));
  return { landscape: shots.filter((s) => !isPortrait(s)), portrait: shots.filter(isPortrait) };
}

function requiredShapes({ data }: GameBuild): Shape[] {
  if (!data.webgl) return [];
  return data.webglOrientation === 'both' ? ['landscape', 'portrait'] : [data.webglOrientation];
}

/** Fails the build when a game's art breaks docs/ASSET_STANDARD.md. */
export function assertAssetStandard(game: GameBuild) {
  const named = (name: string) => ({ name, img: requireImage(game.filePath, name) });
  const problems = assetProblems({
    icon: named(game.data.icon),
    cover: named(game.data.cover),
    poster: named(game.data.poster),
    screenshots: game.data.screenshots.map(named),
  }, requiredShapes(game));
  if (problems.length) {
    throw new Error(`Game "${game.id}" does not meet docs/ASSET_STANDARD.md:\n  - ${problems.join('\n  - ')}`);
  }
}
