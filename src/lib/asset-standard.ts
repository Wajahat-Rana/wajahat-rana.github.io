import type { ImageMetadata } from 'astro';

/**
 * The game asset standard (docs/ASSET_STANDARD.md) as data. Every layout on the
 * site is built for exactly these shapes, so the build refuses a published game
 * whose images don't match: a wrong ratio would be cropped or letterboxed.
 */
export const ASSET_STANDARD = {
  icon: { ratio: 1, label: 'square', minWidth: 512 },
  cover: { ratio: 16 / 9, label: '16:9', minWidth: 1280 },
  poster: { ratio: 2 / 3, label: '2:3', minWidth: 800 },
  landscape: { ratio: 16 / 9, label: '16:9', minWidth: 1280, counts: [4, 6] },
  portrait: { ratio: 9 / 16, label: '9:16', minWidth: 720, counts: [4] },
} as const;

/** File sizes, checked by the publish pipeline (the site build only sees dimensions). */
export const FILE_LIMITS = {
  imageBytes: 1.5 * 1024 ** 2,
  folderBytes: 8 * 1024 ** 2,
  hoverClipBytes: 1024 ** 2,
} as const;

const RATIO_TOLERANCE = 0.01;

/**
 * The accent is the game page header's background under white text. 3:1 is WCAG's minimum for large text
 * (the header's title and buttons); the site's default accent, #1f8fff, is 3.3:1.
 */
export const MIN_ACCENT_CONTRAST = 3;

/** WCAG contrast ratio of white text on a #rrggbb background. */
export function contrastWithWhite(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

export interface NamedImage {
  name: string;
  img: ImageMetadata;
}

export const isPortrait = (img: ImageMetadata) => img.height > img.width;

function fits(img: ImageMetadata, spec: { ratio: number; minWidth: number }) {
  return Math.abs(img.width / img.height / spec.ratio - 1) <= RATIO_TOLERANCE && img.width >= spec.minWidth;
}

export type Shape = 'landscape' | 'portrait';

/**
 * One readable message per rule the game breaks; empty when it meets the standard.
 * `requiredShapes` are the screenshot sets the game's WebGL build needs, because the
 * play frame and its preview take the build's shape.
 */
export function assetProblems(
  art: { icon: NamedImage; cover: NamedImage; poster: NamedImage; screenshots: NamedImage[] },
  requiredShapes: Shape[],
): string[] {
  const problems: string[] = [];
  const check = (field: string, { name, img }: NamedImage, spec: { ratio: number; label: string; minWidth: number }) => {
    if (!fits(img, spec)) {
      problems.push(`${field} ${name} is ${img.width}×${img.height}; it must be ${spec.label}, at least ${spec.minWidth}px wide.`);
    }
  };

  check('Icon', art.icon, ASSET_STANDARD.icon);
  check('Cover', art.cover, ASSET_STANDARD.cover);
  check('Poster', art.poster, ASSET_STANDARD.poster);

  if (art.screenshots.length === 0) problems.push('No screenshots. Add landscape and/or portrait screenshots.');
  for (const key of ['landscape', 'portrait'] as const) {
    const spec = ASSET_STANDARD[key];
    const shots = art.screenshots.filter((s) => isPortrait(s.img) === (key === 'portrait'));
    shots.forEach((s) => check('Screenshot', s, spec));
    if (shots.length === 0 && requiredShapes.includes(key)) {
      problems.push(`No ${key} screenshots, but the WebGL build runs ${key}. Add ${spec.counts.join(' or ')}.`);
    } else if (shots.length > 0 && !(spec.counts as readonly number[]).includes(shots.length)) {
      problems.push(`${shots.length} ${key} screenshots; use ${spec.counts.join(' or ')} so every gallery row is full.`);
    }
  }
  return problems;
}
