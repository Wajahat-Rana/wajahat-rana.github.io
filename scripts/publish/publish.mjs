#!/usr/bin/env node
/**
 * Checks or publishes a game from its repo's portfolio/ folder. See docs/PUBLISHING.md.
 *
 *   check   <game repo>   validate the art, game.yml and the builds it names
 *   publish <game repo>   check, write src/content/games/<slug>/, build the site, upload the
 *                         builds through the admin API, then commit and push (Cloudflare deploys)
 *
 * Each version's files have their own keys (games/<slug>/<version>/, versioned APK and hover
 * clip), so the live page keeps working until the new one deploys. Files that neither this
 * version nor the pages in the game's last two commits use are deleted: the last commit may
 * still be deploying, or its deploy may have failed, so the one before it can still be live.
 */
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';
import { LIVE_SITE_URL } from '../../src/lib/site-url.ts';
import { GameError, loadGame, mb } from './game.mjs';
import { SiteError, signIn } from './site-api.mjs';

const SITE = fileURLToPath(new URL('../..', import.meta.url));
const ASTRO = join(SITE, 'node_modules/astro/bin/astro.mjs');

/** An expected stop: printed as a message, without a stack trace. */
class PublishError extends Error {}

const [command, gameArg] = process.argv.slice(2);
if (!['check', 'publish'].includes(command) || !gameArg) {
  console.error('Usage: npm run game:check -- <game repo>\n       npm run game:publish -- <game repo>');
  process.exit(2);
}

try {
  // npm runs scripts from this repo's root; resolve the path from where it was typed.
  const game = await loadGame(resolve(process.env.INIT_CWD ?? process.cwd(), gameArg));
  report(game);
  if (command === 'publish') await publish(game);
} catch (err) {
  const expected = err instanceof GameError || err instanceof SiteError || err instanceof PublishError;
  console.error(expected ? err.message : err);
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
  const folder = `src/content/games/${slug}`;
  syncWithGitHub(folder);

  const live = pageAt('HEAD', folder);
  if (live === null) throw new PublishError(`Can't read ${folder}/index.md. Fix or remove it, then publish again.`);
  if (live?.version === version) throw new PublishError(`${title} ${version} is already published. Raise version in game.yml.`);
  // An unreadable older page never built, so it was never deployed: it has no files to keep.
  const published = git('log', '-2', '--format=%H', '--', folder)
    .split('\n')
    .filter(Boolean)
    .map((sha) => pageAt(sha, folder))
    .filter(Boolean);

  const site = (process.env.SITE_URL || LIVE_SITE_URL).replace(/\/$/, '');
  const client = await signIn(site, await adminPassword(site));
  const release = releaseOf(game);

  try {
    await stage(game, release, live, join(SITE, folder));
    console.log('Building the site…');
    try {
      execFileSync(process.execPath, [ASTRO, 'build'], { cwd: SITE, stdio: 'inherit' });
    } catch {
      throw new PublishError('The site build failed (see above).');
    }
    await upload(client, game, release, published);
  } catch (err) {
    await rm(join(SITE, folder), { recursive: true, force: true });
    if (live) git('checkout', 'HEAD', '--', folder);
    if (!(err instanceof SiteError || err instanceof PublishError)) throw err;
    throw new PublishError(`${err.message}\nNothing was committed, and the live page is unchanged.`);
  }

  git('add', '--', folder);
  git('commit', '--quiet', '-m', `Publish ${title} ${version}`, '--', folder);
  try {
    git('push', '--quiet');
  } catch {
    try {
      git('pull', '--rebase', '--autostash', '--quiet');
      git('push', '--quiet');
    } catch (err) {
      throw new PublishError(
        `${err.message}\nThe files are uploaded and the page is committed here, but not pushed. ` +
          'Check `git status`, fix the problem, then `git push`: the site updates when the push succeeds.',
      );
    }
  }
  console.log(`✓ Pushed. Cloudflare deploys it in 1–3 minutes: ${site}/games/${slug}`);
}

/**
 * Brings this repo up to date and makes sure the push will carry only this publish, to the branch
 * Cloudflare deploys.
 */
function syncWithGitHub(folder) {
  const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
  if (branch !== 'main') throw new PublishError(`This repo is on branch "${branch}". Switch to main to publish.`);
  if (git('status', '--porcelain', '--', folder)) throw new PublishError(`${folder} has uncommitted changes. Commit or discard them first.`);
  git('pull', '--ff-only', '--quiet');
  if (git('rev-list', '--count', '@{u}..HEAD') !== '0') {
    throw new PublishError('This repo has commits that are not pushed yet. Push or undo them first, so a publish pushes only itself.');
  }
}

/** Where this version's files live: their keys in the bucket plus the paths the page refers to. */
function releaseOf(game) {
  const { slug, version } = game.meta;
  const webglBuild = game.webgl ? `${slug}/${version}` : undefined;
  const apkFile = game.apk ? `${slug}/${slug}-v${version}.apk` : undefined;
  const hoverClip = game.hoverClip ? `${slug}/hover-${version}.mp4` : undefined;
  const items = [
    ...(game.webgl?.files ?? []).map((f) => ({ key: `games/${webglBuild}/${f.rel}`, path: f.path, size: f.size })),
    ...(apkFile ? [{ key: `apks/${apkFile}`, path: game.apk.path, size: game.apk.size }] : []),
    ...(hoverClip ? [{ key: `media/${hoverClip}`, path: game.hoverClip.path, size: game.hoverClip.size }] : []),
  ];
  return { webglBuild, apkFile, hoverClip, items };
}

/** Frontmatter of the game's page at a commit: undefined when the game isn't in it, null when it can't be read. */
function pageAt(commit, folder) {
  const path = `${commit}:${folder}/index.md`;
  try {
    execFileSync('git', ['cat-file', '-e', path], { cwd: SITE, stdio: 'ignore' });
  } catch {
    return undefined;
  }
  try {
    const page = parse(/^---\r?\n([\s\S]*?)\r?\n---/.exec(git('show', path))?.[1] ?? '');
    return page?.title ? page : null;
  } catch {
    return null;
  }
}

/** Replaces the game's folder with what this version describes. */
async function stage(game, release, live, folder) {
  const { meta, images } = game;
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
    version: meta.version,
    tagline: meta.tagline,
    status: meta.status,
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
    webgl: Boolean(release.webglBuild),
    webglBuild: release.webglBuild,
    webglOrientation: release.webglBuild ? meta.webglOrientation : undefined,
    controls: meta.controls,
    apkFile: release.apkFile,
    apkSizeMB: game.apk ? Math.round(game.apk.size / 1024 ** 2) : undefined,
    minAndroid: meta.minAndroid,
    changelog: meta.changelog,
    links: Object.keys(meta.links).length ? meta.links : undefined,
  };
  const defined = Object.fromEntries(Object.entries(frontmatter).filter(([, v]) => v !== undefined));
  await writeFile(join(folder, 'index.md'), `---\n${stringify(defined)}---\n\n${meta.description.trim()}\n`);
}

/**
 * Deletes the game's files that neither the published pages nor this version use, then uploads this
 * version. The site refuses, before anything is uploaded, when it would pass the storage budget.
 */
async function upload(client, game, release, published) {
  const { slug } = game.meta;
  const existing = (await Promise.all([`games/${slug}/`, `apks/${slug}/`, `media/${slug}/hover-`].map((p) => client.list(p)))).flat();
  const incoming = new Set(release.items.map((i) => i.key));
  const usedByPage = (page, key) =>
    (page.webglBuild && key.startsWith(`games/${page.webglBuild}/`)) ||
    (page.apkFile && key === `apks/${page.apkFile}`) ||
    (page.hoverClip && key === `media/${page.hoverClip}`);

  const unused = existing.filter((o) => !incoming.has(o.key) && !published.some((page) => usedByPage(page, o.key)));
  await client.removeAll(unused.map((o) => o.key));
  await client.checkBudget(sum(release.items) - sum(existing.filter((o) => incoming.has(o.key))));

  let done = 0;
  await client.putAll(release.items, () => {
    done++;
    if (done % 10 === 0 || done === release.items.length) console.log(`Uploaded ${done}/${release.items.length}`);
  });
  console.log(`Storage: ${unused.length} unused files removed, ${release.items.length} files (${mb(sum(release.items))}) uploaded.`);
}

/** ADMIN_PASSWORD from the environment, or typed without echo. */
function adminPassword(site) {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  if (!process.stdin.isTTY) throw new PublishError('Set ADMIN_PASSWORD, or run this in a terminal to type it.');
  process.stdout.write(`Admin password for ${site}: `);
  return new Promise((done) => {
    let password = '';
    const onData = (chars) => {
      for (const c of chars) {
        if (c === '\u0003') process.exit(130); // Ctrl+C
        if (c === '\r' || c === '\n') {
          process.stdin.off('data', onData).setRawMode(false).pause();
          process.stdout.write('\n');
          return done(password);
        }
        password = c === '\u007f' || c === '\b' ? password.slice(0, -1) : password + c;
      }
    };
    process.stdin.setRawMode(true).setEncoding('utf8');
    process.stdin.on('data', onData).resume();
  });
}

function git(...args) {
  try {
    return execFileSync('git', args, { cwd: SITE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (err) {
    throw new PublishError(`git ${args[0]} failed: ${err.stderr?.trim() || err.message}`);
  }
}

function sum(items) {
  return items.reduce((total, i) => total + i.size, 0);
}
