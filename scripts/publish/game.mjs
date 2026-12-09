/**
 * Reads a game repo's portfolio/ folder and the builds its game.yml points to, and checks them
 * against docs/ASSET_STANDARD.md (the same rules as the site build) and GitHub's limits.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { imageSize } from 'image-size';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { assetProblems, contrastWithWhite, FILE_LIMITS, isPortrait, MIN_ACCENT_CONTRAST } from '../../src/lib/asset-standard.ts';
import { ORIENTATIONS, PLATFORMS, STATUSES } from '../../src/lib/game-fields.ts';

const url = z.url().optional();

/** portfolio/game.yml. Strict: a misspelt key is an error, not a silently ignored field. */
const GameYml = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lowercase words joined by hyphens, e.g. my-game'),
  title: z.string().min(1),
  version: z.string({ error: 'required: the version being published, like 1.2.0' }).regex(/^\d+\.\d+\.\d+[\w.-]*$/, 'a version like 1.2.0'),
  webgl: z.string().min(1).optional(),
  apk: z.string().min(1).optional(),
  tagline: z.string().min(1).max(120),
  description: z.string().min(1),
  genres: z.array(z.string().min(1)).min(1),
  platforms: z.array(z.enum(PLATFORMS)).default([]),
  status: z.enum(STATUSES).default('released'),
  releaseDate: z.coerce.date().optional(),
  engine: z.string().default('Unity'),
  featured: z.boolean().default(false),
  order: z.number().int().default(100),
  accent: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, 'a hex colour like #1f8fff')
    .refine((hex) => contrastWithWhite(hex) >= MIN_ACCENT_CONTRAST, {
      error: (issue) =>
        `${issue.input} is too light for the page header's white text (contrast ${contrastWithWhite(String(issue.input)).toFixed(1)}:1, ` +
        `needs ${MIN_ACCENT_CONTRAST}:1). Pick a darker colour.`,
    })
    .optional(),
  webglOrientation: z.enum(ORIENTATIONS).optional(),
  controls: z.string().optional(),
  minAndroid: z.string().optional(),
  changelog: z.string().optional(),
  trailerYouTubeId: z.string().regex(/^[\w-]{11}$/, 'the 11-character ID after watch?v=').optional(),
  links: z.strictObject({ playStore: url, appStore: url, itch: url, steam: url, github: url }).default({}),
});

const IMAGE_FILE = /^(icon\.png|(cover|poster)\.(jpg|png)|logo\.png|(landscape|portrait)-\d{2}\.(jpg|png))$/;
const IGNORED = /(^|\/)(\.DS_Store|Thumbs\.db)$/;
/** GitHub refuses a pushed file over 100 MB; the APK goes to a release, where 2 GB is the limit. */
const MAX_WEBGL_FILE_BYTES = 100 * 1024 ** 2;
const MAX_APK_BYTES = 2 * 1024 ** 3;
/**
 * GitHub Pages can't send the Content-Encoding header that Unity's .br/.gz build files need, so such
 * a build shows a blank page. Unity's Decompression Fallback (files named .unityweb) works anywhere.
 */
const NEEDS_SERVER_DECOMPRESSION = /\.(br|gz)$/;

export class GameError extends Error {
  constructor(problems) {
    super(`The game does not meet docs/ASSET_STANDARD.md or docs/PUBLISHING.md:\n  - ${problems.join('\n  - ')}`);
  }
}

/**
 * Loads and validates everything needed to publish. Throws GameError listing every problem.
 * @param gameDir root of the game repo (contains portfolio/)
 */
export async function loadGame(gameDir) {
  const problems = [];
  const dir = join(gameDir, 'portfolio');
  if (!existsSync(join(dir, 'game.yml'))) throw new GameError([`No portfolio/game.yml in ${gameDir}.`]);

  const parsed = GameYml.safeParse(parse(await readFile(join(dir, 'game.yml'), 'utf8')) ?? {});
  if (!parsed.success) {
    for (const issue of parsed.error.issues) problems.push(`game.yml ${issue.path.join('.') || '(root)'}: ${issue.message}`);
    throw new GameError(problems);
  }
  const meta = parsed.data;

  const names = (await readdir(dir)).filter((n) => n !== 'game.yml' && !IGNORED.test(n));
  for (const n of names) {
    if (!IMAGE_FILE.test(n) && n !== 'hover.mp4') problems.push(`portfolio/${n} is not part of the standard. Remove or rename it.`);
  }

  const images = {};
  let folderBytes = 0;
  for (const name of names.filter((n) => IMAGE_FILE.test(n)).sort()) {
    const bytes = await readFile(join(dir, name));
    folderBytes += bytes.length;
    if (bytes.length > FILE_LIMITS.imageBytes) problems.push(`${name} is ${mb(bytes.length)}; images must be ${mb(FILE_LIMITS.imageBytes)} or less.`);
    const { width, height } = imageSize(bytes);
    images[name] = { name, path: join(dir, name), img: { width, height } };
  }
  if (folderBytes > FILE_LIMITS.folderBytes) problems.push(`Images total ${mb(folderBytes)}; the limit is ${mb(FILE_LIMITS.folderBytes)}.`);

  const pick = (stem) => images[`${stem}.png`] ?? images[`${stem}.jpg`];
  const icon = pick('icon');
  const cover = pick('cover');
  const poster = pick('poster');
  for (const [label, file] of [['icon.png', icon], ['cover.jpg', cover], ['poster.jpg', poster]]) {
    if (!file) problems.push(`portfolio/${label} is missing.`);
  }
  const screenshots = Object.values(images).filter((i) => /^(landscape|portrait)-/.test(i.name));
  for (const s of screenshots) {
    const named = s.name.startsWith('portrait') ? 'portrait' : 'landscape';
    if (named !== (isPortrait(s.img) ? 'portrait' : 'landscape')) problems.push(`${s.name} is ${s.img.width}×${s.img.height}, which is not ${named}.`);
  }

  const hoverPath = join(dir, 'hover.mp4');
  const hoverClip = existsSync(hoverPath) ? { path: hoverPath, size: (await stat(hoverPath)).size } : undefined;
  if (hoverClip && hoverClip.size > FILE_LIMITS.hoverClipBytes) {
    problems.push(`hover.mp4 is ${mb(hoverClip.size)}; it must be ${mb(FILE_LIMITS.hoverClipBytes)} or less.`);
  }

  const builds = await loadBuilds(gameDir, meta, problems);
  if (builds.webgl && !meta.webglOrientation) problems.push('game.yml webglOrientation is required with a WebGL build.');

  if (icon && cover && poster) {
    const required = !builds.webgl ? [] : meta.webglOrientation === 'both' ? ['landscape', 'portrait'] : [meta.webglOrientation];
    problems.push(...assetProblems({ icon, cover, poster, screenshots }, required));
  }
  if (problems.length) throw new GameError(problems);

  const shotsOf = (shape) => screenshots.filter((s) => s.name.startsWith(shape)).map((s) => s.name);
  return {
    meta,
    images: { icon, cover, poster, logo: images['logo.png'], all: Object.values(images) },
    screenshots: [...shotsOf('landscape'), ...shotsOf('portrait')],
    hoverClip,
    ...builds,
  };
}

/** The WebGL build folder and the APK named in game.yml, relative to the game repo. */
async function loadBuilds(gameDir, meta, problems) {
  if (!meta.webgl && !meta.apk) problems.push('game.yml needs webgl (the build folder) and/or apk (the .apk file).');

  let webgl;
  if (meta.webgl) {
    const root = resolve(gameDir, meta.webgl);
    if (!existsSync(join(root, 'index.html'))) problems.push(`webgl: ${meta.webgl} is not a build folder with index.html at its top.`);
    else webgl = { root, files: await listFiles(root) };
  }

  let apk;
  if (meta.apk) {
    const path = resolve(gameDir, meta.apk);
    if (!meta.apk.toLowerCase().endsWith('.apk')) problems.push(`apk: ${meta.apk} is not an .apk file (players can't install an .aab).`);
    else if (!existsSync(path)) problems.push(`apk: ${meta.apk} does not exist.`);
    else apk = { rel: meta.apk, path, size: (await stat(path)).size };
  }

  for (const file of webgl?.files ?? []) {
    if (file.size > MAX_WEBGL_FILE_BYTES) problems.push(`${file.rel} is ${mb(file.size)}; GitHub refuses files over ${mb(MAX_WEBGL_FILE_BYTES)}.`);
  }
  const compressed = (webgl?.files ?? []).filter((f) => NEEDS_SERVER_DECOMPRESSION.test(f.rel));
  if (compressed.length) {
    problems.push(
      `${compressed[0].rel}: GitHub Pages can't serve Unity's compressed build files. In Player Settings → Publishing Settings, ` +
        'turn Decompression Fallback on (or set Compression Format to Disabled) and rebuild (docs/UNITY.md).',
    );
  }
  if (apk && apk.size > MAX_APK_BYTES) problems.push(`${apk.rel} is ${mb(apk.size)}; GitHub release files must be under 2 GB.`);
  return { webgl, apk };
}

async function listFiles(root) {
  const out = [];
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const rel = relative(root, path).split('\\').join('/');
    if (!IGNORED.test(rel)) out.push({ rel, path, size: (await stat(path)).size });
  }
  return out;
}

export const mb = (bytes) => `${(bytes / 1024 ** 2).toFixed(1)} MB`;
