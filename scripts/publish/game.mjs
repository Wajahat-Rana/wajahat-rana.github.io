/**
 * Reads a game repo's portfolio/ folder and its release builds, and checks them
 * against docs/ASSET_STANDARD.md using the same rules as the site build.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readdir, readFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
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
const IGNORED = /(^|\/)(\.DS_Store|Thumbs\.db|__MACOSX(\/.*)?)$/;
/** Each file is uploaded from memory in one request (R2's single upload limit is 5 GB). */
const MAX_BUILD_FILE_BYTES = 512 * 1024 ** 2;

export class GameError extends Error {
  constructor(problems) {
    super(`The game does not meet docs/ASSET_STANDARD.md or docs/PUBLISHING.md:\n  - ${problems.join('\n  - ')}`);
  }
}

/** "v1.2.0" or "1.2.0" -> "1.2.0" */
export function versionOf(tag) {
  const match = /^v?(\d+\.\d+\.\d+[\w.-]*)$/.exec(tag ?? '');
  if (!match) throw new GameError([`Release tag "${tag}" must be a version like v1.2.0.`]);
  return match[1];
}

/**
 * Loads and validates everything needed to publish. Throws GameError listing every problem.
 * @param gameDir    root of the game repo (contains portfolio/)
 * @param releaseDir folder holding the release's .zip (WebGL) and/or .apk, or undefined
 */
export async function loadGame(gameDir, releaseDir) {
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

  const builds = releaseDir ? await loadBuilds(releaseDir, problems) : { webgl: undefined, apk: undefined };
  if (builds.webgl && !meta.webglOrientation) problems.push('game.yml webglOrientation is required when the release has a WebGL build.');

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

/** The release's WebGL zip (extracted) and APK. At most one of each. */
async function loadBuilds(releaseDir, problems) {
  const files = await readdir(releaseDir);
  const zips = files.filter((f) => f.toLowerCase().endsWith('.zip'));
  const apks = files.filter((f) => f.toLowerCase().endsWith('.apk'));
  if (zips.length > 1) problems.push(`The release has ${zips.length} .zip files; attach only the WebGL build.`);
  if (apks.length > 1) problems.push(`The release has ${apks.length} .apk files; attach only one.`);

  let webgl;
  if (zips.length === 1) {
    const out = await mkdtemp(join(tmpdir(), 'webgl-'));
    execFileSync('unzip', ['-q', '-o', join(releaseDir, zips[0]), '-d', out]);
    const root = await webglRoot(out);
    if (!root) problems.push(`${zips[0]} has no index.html at its top level (or inside a single top-level folder).`);
    else webgl = { root, files: await listFiles(root) };
  }
  const apk = apks.length === 1 ? { path: join(releaseDir, apks[0]), size: (await stat(join(releaseDir, apks[0]))).size } : undefined;
  if (!zips.length && !apks.length) problems.push('The release has no WebGL .zip and no .apk attached.');
  for (const file of [...(webgl?.files ?? []), ...(apk ? [{ rel: apks[0], size: apk.size }] : [])]) {
    if (file.size > MAX_BUILD_FILE_BYTES) problems.push(`${file.rel} is ${mb(file.size)}; build files must be ${mb(MAX_BUILD_FILE_BYTES)} or less.`);
  }
  return { webgl, apk };
}

/** Unity zips are either the build itself or one folder containing it. */
async function webglRoot(dir) {
  if (existsSync(join(dir, 'index.html'))) return dir;
  const entries = (await readdir(dir, { withFileTypes: true })).filter((e) => !IGNORED.test(e.name));
  if (entries.length === 1 && entries[0].isDirectory() && existsSync(join(dir, entries[0].name, 'index.html'))) {
    return join(dir, entries[0].name);
  }
  return undefined;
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
