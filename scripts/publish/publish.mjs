#!/usr/bin/env node
/**
 * Checks or publishes a game from its repo's portfolio/ folder. See docs/PUBLISHING.md.
 *
 *   check   <game repo>   validate the art, game.yml and the builds it names
 *   publish <game repo>   check, write the game's page and builds into this repo, build the site,
 *                         attach the APK to a GitHub release, then commit and push
 *                         (.github/workflows/deploy.yml puts the site on GitHub Pages)
 *   publish <game repo> --hidden
 *                         the same, with the game hidden from the first push and its APK in a draft
 *                         release, so nothing of it is public until it is revealed
 *
 * Each version's build has its own folder (public/builds/<slug>/<version>/) and only the current
 * version is kept, so a page cached by a browser never mixes two builds.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';
import { SITE_REPO, SITE_URL } from '../../src/lib/site.ts';
import { GameError, loadGame, mb } from './game.mjs';

const SITE = fileURLToPath(new URL('../..', import.meta.url));
const ASTRO = join(SITE, 'node_modules/astro/bin/astro.mjs');
/** GitHub Pages refuses a site over 1 GB; warn well before it. */
const PAGES_LIMIT_BYTES = 1024 ** 3;
const PAGES_WARN_BYTES = 0.8 * PAGES_LIMIT_BYTES;

/** An expected stop: printed as a message, without a stack trace. */
class PublishError extends Error {}

const [command, gameArg, ...flags] = process.argv.slice(2);
const unknown = flags.filter((f) => f !== '--hidden');
if (!['check', 'publish'].includes(command) || !gameArg || unknown.length) {
  console.error('Usage: npm run game:check -- <game repo>\n       npm run game:publish -- <game repo> [--hidden]');
  process.exit(2);
}
/** Publish hidden: kept off every page from the first push (docs/PUBLISHING.md, "Hiding a game"). */
const publishHidden = flags.includes('--hidden');

try {
  // npm runs scripts from this repo's root; resolve the path from where it was typed.
  const game = await loadGame(resolve(process.env.INIT_CWD ?? process.cwd(), gameArg));
  report(game);
  if (command === 'publish') await publish(game);
} catch (err) {
  console.error(err instanceof GameError || err instanceof PublishError ? err.message : err);
  process.exit(1);
}

function report({ meta, webgl, apk, screenshots, hoverClip }) {
  console.log(`✓ ${meta.title} ${meta.version} (${meta.slug}) meets the standard.`);
  console.log(`  ${screenshots.length} screenshots, hover clip: ${hoverClip ? 'yes' : 'no'}`);
  if (webgl) console.log(`  WebGL (${meta.webglOrientation}): ${webgl.files.length} files, ${mb(sum(webgl.files))}`);
  if (apk) console.log(`  APK: ${mb(apk.size)}`);
}

async function publish(game) {
  const { slug, title, version } = game.meta;
  const folders = [`src/content/games/${slug}`, `public/builds/${slug}`];
  syncWithGitHub(folders);

  const live = livePage(folders[0]);
  if (live?.version === version) throw new PublishError(`${title} ${version} is already published. Raise version in game.yml.`);
  if (game.apk) run('gh', '--version'); // fail now, not after the build, when the GitHub CLI is missing
  const release = releaseOf(game);
  release.hidden = Boolean(live?.hidden || publishHidden);

  const inHead = folders.filter((f) => exists(`HEAD:${f}`));
  try {
    await stage(game, release, live);
    console.log('Building the site…');
    try {
      execFileSync(process.execPath, [ASTRO, 'build'], { cwd: SITE, stdio: 'inherit' });
    } catch {
      throw new PublishError('The site build failed (see above).');
    }
    await checkSiteSize();
    if (game.apk) await attachApk(game, release);
    // A pathspec git can't match fails the command: an APK-only game has no builds folder.
    const changed = folders.filter((f) => existsSync(join(SITE, f)) || inHead.includes(f));
    run('git', 'add', '--all', '--', ...changed);
    run('git', 'commit', '--quiet', '-m', `Publish ${title} ${version}`, '--', ...changed);
  } catch (err) {
    run('git', 'reset', '--quiet', '--', ...folders);
    for (const f of folders) await rm(join(SITE, f), { recursive: true, force: true });
    if (inHead.length) run('git', 'checkout', 'HEAD', '--', ...inHead);
    if (!(err instanceof PublishError)) throw err;
    throw new PublishError(`${err.message}\nNothing was committed, and the live site is unchanged.`);
  }

  try {
    run('git', 'push', '--quiet');
  } catch {
    try {
      run('git', 'pull', '--rebase', '--autostash', '--quiet');
      run('git', 'push', '--quiet');
    } catch (err) {
      throw new PublishError(
        `${err.message}\nThe page is committed here but not pushed. Check \`git status\`, fix the problem, ` +
          'then `git push`: the site updates when the push succeeds.',
      );
    }
  }
  console.log(`✓ Pushed. GitHub Pages updates in about 2 minutes: ${SITE_URL}/games/${slug}/`);
  if (release.hidden) console.log('  The game is hidden: it shows on no page until `hidden: true` is removed from its index.md.');
  console.log(`  Progress: https://github.com/${SITE_REPO}/actions`);
}

/** Brings this repo up to date and makes sure the push will carry only this publish, to main. */
function syncWithGitHub(folders) {
  const branch = run('git', 'rev-parse', '--abbrev-ref', 'HEAD');
  if (branch !== 'main') throw new PublishError(`This repo is on branch "${branch}". Switch to main to publish.`);
  if (run('git', 'status', '--porcelain', '--', ...folders)) {
    throw new PublishError(`${folders.join(' or ')} has uncommitted changes. Commit or discard them first.`);
  }
  run('git', 'pull', '--ff-only', '--quiet');
  if (run('git', 'rev-list', '--count', '@{u}..HEAD') !== '0') {
    throw new PublishError('This repo has commits that are not pushed yet. Push or undo them first, so a publish pushes only itself.');
  }
}

/** Where this version's files go in the site, and the URLs its page uses. */
function releaseOf(game) {
  const { slug, version } = game.meta;
  const tag = `${slug}-v${version}`;
  const apkName = `${tag}.apk`;
  return {
    buildDir: join(SITE, 'public/builds', slug),
    webgl: game.webgl ? `/builds/${slug}/${version}/index.html` : undefined,
    hoverClip: game.hoverClip ? `/builds/${slug}/hover-${version}.mp4` : undefined,
    tag,
    apkName,
    apkUrl: game.apk ? `https://github.com/${SITE_REPO}/releases/download/${tag}/${apkName}` : undefined,
  };
}

/** Frontmatter of the game's page in this repo's last commit, or undefined for a new game. */
function livePage(folder) {
  const path = `HEAD:${folder}/index.md`;
  if (!exists(path)) return undefined;
  try {
    const page = parse(/^---\r?\n([\s\S]*?)\r?\n---/.exec(run('git', 'show', path))?.[1] ?? '');
    if (page?.title) return page;
  } catch {
    // an unparseable page is reported below, like one without a title
  }
  throw new PublishError(`Can't read ${folder}/index.md. Fix or remove it, then publish again.`);
}

/** Replaces the game's page folder and its builds folder with what this version describes. */
async function stage(game, release, live) {
  const { meta, images } = game;
  const pageDir = join(SITE, 'src/content/games', meta.slug);
  await rm(pageDir, { recursive: true, force: true });
  await mkdir(pageDir, { recursive: true });
  for (const image of images.all) await copyFile(image.path, join(pageDir, image.name));

  await rm(release.buildDir, { recursive: true, force: true });
  for (const f of game.webgl?.files ?? []) {
    const to = join(release.buildDir, meta.version, f.rel);
    await mkdir(dirname(to), { recursive: true });
    await copyFile(f.path, to);
  }
  if (game.hoverClip) {
    await mkdir(release.buildDir, { recursive: true });
    await copyFile(game.hoverClip.path, join(release.buildDir, `hover-${meta.version}.mp4`));
  }

  const platforms = new Set(meta.platforms);
  if (game.webgl) platforms.add('web');
  if (game.apk || meta.links.playStore) platforms.add('android');
  const today = new Date().toISOString().slice(0, 10);

  // Field names and order follow src/content.config.ts.
  const frontmatter = {
    title: meta.title,
    version: meta.version,
    tagline: meta.tagline,
    status: meta.status,
    hidden: release.hidden || undefined, // --hidden, or set by hand in this repo; an update doesn't reveal the game
    platforms: [...platforms],
    genres: meta.genres,
    releaseDate: meta.releaseDate?.toISOString().slice(0, 10) ?? (live?.releaseDate ? String(live.releaseDate).slice(0, 10) : today),
    engine: meta.engine,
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
    webgl: release.webgl,
    webglOrientation: game.webgl ? meta.webglOrientation : undefined,
    controls: meta.controls,
    apkUrl: release.apkUrl,
    apkSizeMB: game.apk ? Math.round(game.apk.size / 1024 ** 2) : undefined,
    minAndroid: meta.minAndroid,
    changelog: meta.changelog,
    links: Object.keys(meta.links).length ? meta.links : undefined,
  };
  const defined = Object.fromEntries(Object.entries(frontmatter).filter(([, v]) => v !== undefined));
  await writeFile(join(pageDir, 'index.md'), `---\n${stringify(defined)}---\n\n${meta.description.trim()}\n`);
}

async function checkSiteSize() {
  const total = await folderSize(join(SITE, 'dist'));
  if (total > PAGES_LIMIT_BYTES) {
    throw new PublishError(`The site would be ${mb(total)}; GitHub Pages' limit is 1 GB. Remove old games first (docs/PUBLISHING.md).`);
  }
  console.log(`Site size: ${mb(total)} of GitHub Pages' 1 GB.${total > PAGES_WARN_BYTES ? ' Getting close: consider removing old games.' : ''}`);
}

/** Attaches the APK to this version's GitHub release, creating the release when needed. */
async function attachApk(game, release) {
  const tmp = await mkdtemp(join(tmpdir(), 'apk-'));
  const file = join(tmp, release.apkName); // the release asset takes the file's name
  try {
    await copyFile(game.apk.path, file);
    console.log(`Attaching ${release.apkName} to release ${release.tag}…`);
    if (exists(release.tag, 'release')) {
      run('gh', 'release', 'upload', release.tag, file, '--clobber', '--repo', SITE_REPO);
    } else {
      const notes = game.meta.changelog ?? `${game.meta.title} ${game.meta.version} for Android.`;
      // A hidden game's APK waits in a draft (only the repo's members see it) until the game is revealed.
      const draft = release.hidden ? ['--draft'] : [];
      run('gh', 'release', 'create', release.tag, file, '--repo', SITE_REPO, '--title', `${game.meta.title} ${game.meta.version}`, '--notes', notes, ...draft);
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}

/** Whether a git object (e.g. "HEAD:path") or, with kind "release", a GitHub release exists. */
function exists(ref, kind = 'git') {
  const [tool, ...args] = kind === 'release' ? ['gh', 'release', 'view', ref, '--repo', SITE_REPO] : ['git', 'cat-file', '-e', ref];
  try {
    execFileSync(tool, args, { cwd: SITE, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/** Runs git or gh in this repo and returns its output; a failure becomes a readable PublishError. */
function run(tool, ...args) {
  try {
    return execFileSync(tool, args, { cwd: SITE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new PublishError(tool === 'gh' ? 'The GitHub CLI (gh) is needed for APKs: https://cli.github.com' : `${tool} is not installed.`);
    }
    throw new PublishError(`${tool} ${args[0]} failed: ${err.stderr?.trim() || err.message}`);
  }
}

async function folderSize(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) total += (await stat(join(entry.parentPath, entry.name))).size;
  }
  return total;
}

function sum(items) {
  return items.reduce((total, i) => total + i.size, 0);
}
