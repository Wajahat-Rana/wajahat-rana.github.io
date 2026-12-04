#!/usr/bin/env node
/**
 * Publishes a game from its repo's portfolio/ folder and release builds. See docs/PUBLISHING.md.
 *
 *   check  --game <dir> [--release <dir>]                                 validate only
 *   stage  --game <dir> --release <dir> --tag <t> --site <dir> --repo <r> --repo-id <n>
 *                                                                         write src/content/games/<slug>/
 *   upload --game <dir> --release <dir> --tag <t> --site <dir>             upload this release to R2
 *
 * Each release's files have their own keys (games/<slug>/<version>/, versioned APK and hover
 * clip), so the live page keeps working while the new one deploys. "Live" is the page in the
 * site's last commit. Files that neither the live page nor this release use are deleted.
 */
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { parse, stringify } from 'yaml';
import { STORAGE_BUDGET_BYTES } from '../../src/lib/storage.ts';
import { GameError, loadGame, mb, versionOf } from './game.mjs';
import { r2FromEnv } from './r2.mjs';

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: Object.fromEntries(['game', 'release', 'tag', 'site', 'repo', 'repo-id'].map((k) => [k, { type: 'string' }])),
});
const [command] = positionals;
const required = {
  check: ['game'],
  stage: ['game', 'release', 'tag', 'site', 'repo', 'repo-id'],
  upload: ['game', 'release', 'tag', 'site'],
}[command];
if (!required || required.some((k) => !values[k])) {
  console.error('Usage: publish.mjs check|stage|upload --game <dir> [--release <dir>] [--tag <t>] [--site <dir>] [--repo <owner/name> --repo-id <n>]');
  process.exit(2);
}

/** An expected refusal: printed as a message, without a stack trace. */
class BudgetError extends Error {}

try {
  const game = await loadGame(values.game, values.release);
  if (command === 'check') report(game);
  if (command === 'stage') await stage(game, releaseOf(game, values.tag), values.site, { name: values.repo, id: repoId(values['repo-id']) });
  if (command === 'upload') await upload(game, releaseOf(game, values.tag), values.site);
} catch (err) {
  console.error(err instanceof GameError || err instanceof BudgetError ? err.message : err);
  process.exit(1);
}

function report(game) {
  const { meta, webgl, apk } = game;
  console.log(`✓ ${meta.title} (${meta.slug}) meets the standard.`);
  console.log(`  ${game.screenshots.length} screenshots, hover clip: ${game.hoverClip ? 'yes' : 'no'}`);
  if (webgl) console.log(`  WebGL (${meta.webglOrientation}): ${webgl.files.length} files, ${mb(sum(webgl.files))}`);
  if (apk) console.log(`  APK: ${mb(apk.size)}`);
}

/** Where this release's files live: R2 keys plus the paths the page refers to. */
function releaseOf(game, tag) {
  const version = versionOf(tag);
  const slug = game.meta.slug;
  const webglBuild = game.webgl ? `${slug}/${version}` : undefined;
  const apkFile = game.apk ? `${slug}/${slug}-v${version}.apk` : undefined;
  const hoverClip = game.hoverClip ? `${slug}/hover-${version}.mp4` : undefined;
  const items = [
    ...(game.webgl?.files ?? []).map((f) => ({ key: `games/${webglBuild}/${f.rel}`, path: f.path, size: f.size })),
    ...(apkFile ? [{ key: `apks/${apkFile}`, path: game.apk.path, size: game.apk.size }] : []),
    ...(hoverClip ? [{ key: `media/${hoverClip}`, path: game.hoverClip.path, size: game.hoverClip.size }] : []),
  ];
  return { version, webglBuild, apkFile, hoverClip, items };
}

/** Frontmatter of the game's page in the site's last commit, or undefined for a new game. */
function livePage(siteDir, slug) {
  try {
    const text = execFileSync('git', ['-C', siteDir, 'show', `HEAD:src/content/games/${slug}/index.md`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return parse(/^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '') ?? {};
  } catch {
    return undefined;
  }
}

/**
 * Replaces the game's folder in the site with what this release describes. A slug belongs to the repo
 * that first published it, matched by GitHub's repo ID so renaming or transferring the repo keeps it.
 */
async function stage(game, release, siteDir, repo) {
  const { meta, images } = game;
  const live = livePage(siteDir, meta.slug);
  if (live?.sourceRepoId && live.sourceRepoId !== repo.id) {
    throw new GameError([`The slug "${meta.slug}" belongs to ${live.sourceRepo}. Choose another slug in game.yml.`]);
  }

  const folder = join(siteDir, 'src/content/games', meta.slug);
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
  for (const image of images.all) await copyFile(image.path, join(folder, image.name));

  const platforms = new Set(meta.platforms);
  if (game.webgl) platforms.add('web');
  if (game.apk || meta.links.playStore) platforms.add('android');
  const today = new Date().toISOString().slice(0, 10);

  // Field names and order follow src/content.config.ts.
  const frontmatter = {
    title: meta.title,
    tagline: meta.tagline,
    status: meta.status,
    platforms: [...platforms],
    genres: meta.genres,
    releaseDate: meta.releaseDate?.toISOString().slice(0, 10) ?? (live?.releaseDate ? String(live.releaseDate).slice(0, 10) : today),
    engine: meta.engine,
    draft: live?.draft === true, // a game hidden in the CMS stays hidden
    featured: meta.featured,
    order: meta.order,
    accent: meta.accent,
    icon: images.icon.name,
    cover: images.cover.name,
    poster: images.poster.name,
    logo: images.logo?.name,
    screenshots: game.screenshots,
    trailerYouTubeId: meta.trailerYouTubeId,
    hoverClip: release.hoverClip,
    webgl: Boolean(release.webglBuild),
    webglBuild: release.webglBuild,
    webglOrientation: release.webglBuild ? meta.webglOrientation : undefined,
    controls: meta.controls,
    apkFile: release.apkFile,
    apkVersion: release.apkFile ? release.version : undefined,
    apkSizeMB: game.apk ? Math.round(game.apk.size / 1024 ** 2) : undefined,
    minAndroid: meta.minAndroid,
    changelog: meta.changelog,
    links: Object.keys(meta.links).length ? meta.links : undefined,
    sourceRepo: repo.name,
    sourceRepoId: repo.id,
  };
  const defined = Object.fromEntries(Object.entries(frontmatter).filter(([, v]) => v !== undefined));
  await writeFile(join(folder, 'index.md'), `---\n${stringify(defined)}---\n\n${meta.description.trim()}\n`);
  console.log(`Staged ${folder}`);
}

/**
 * Deletes the game's files that neither the live page nor this release use, then uploads
 * this release. Refuses before uploading when the bucket would pass the storage budget.
 */
async function upload(game, release, siteDir) {
  const slug = game.meta.slug;
  const live = livePage(siteDir, slug);
  const r2 = r2FromEnv();

  const owned = (key) => key.startsWith(`games/${slug}/`) || key.startsWith(`apks/${slug}/`) || key.startsWith(`media/${slug}/hover`);
  const liveWebgl = live?.webgl ? `games/${live.webglBuild ?? slug}/` : undefined;
  const usedByLive = (key) =>
    (liveWebgl && key.startsWith(liveWebgl)) || key === `apks/${live?.apkFile}` || key === `media/${stripMedia(live?.hoverClip)}`;
  const incomingKeys = new Set(release.items.map((i) => i.key));

  const existing = await r2.list();
  const unused = existing.filter((o) => owned(o.key) && !usedByLive(o.key) && !incomingKeys.has(o.key));
  await r2.removeAll(unused.map((o) => o.key));

  const removed = new Set(unused.map((o) => o.key));
  const kept = sum(existing.filter((o) => !removed.has(o.key) && !incomingKeys.has(o.key)));
  const incoming = sum(release.items);
  if (kept + incoming > STORAGE_BUDGET_BYTES) {
    throw new BudgetError(
      `Storage budget: ${mb(kept)} is in use (including this game's live release), this release needs ${mb(incoming)}, ` +
        `budget is ${mb(STORAGE_BUDGET_BYTES)}. Nothing was uploaded. Delete old builds or backups in /admin/files first.`,
    );
  }

  let done = 0;
  await r2.putAll(release.items, () => {
    done++;
    if (done % 10 === 0 || done === release.items.length) console.log(`Uploaded ${done}/${release.items.length}`);
  });
  console.log(`R2: ${unused.length} unused files removed, ${release.items.length} files (${mb(incoming)}) uploaded.`);
}

// Function declarations: they are hoisted above the top-level await that uses them.
function repoId(value) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id <= 0) throw new GameError([`--repo-id must be a GitHub repo ID, got "${value}".`]);
  return id;
}

function stripMedia(path) {
  return path?.replace(/^\/?(m\/|media\/)/, '');
}

function sum(items) {
  return items.reduce((total, i) => total + i.size, 0);
}
