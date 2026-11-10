/**
 * Serves Unity WebGL builds from R2:  /g/<slug>/index.html  ->  games/<slug>/index.html
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { safeKeyPart, serveObject } from '../../lib/r2';

export const prerender = false;

export const GET: APIRoute = async ({ url, request, redirect }) => {
  // Use the raw pathname: Astro's rest param drops the trailing slash we rely on.
  const raw = url.pathname.replace(/^\/g\//, '');
  if (!raw) return new Response('Not found', { status: 404 });
  // "/g/my-game" -> "/g/my-game/" so the build's relative URLs (Build/..., TemplateData/...) resolve.
  if (!raw.includes('/')) return redirect(`/g/${raw}/`, 301);

  let path = safeKeyPart(raw);
  if (!path) return new Response('Bad path', { status: 400 });
  if (path.endsWith('/')) path += 'index.html';

  const isHtml = path.endsWith('.html');
  const res = await serveObject(env.BUCKET, `games/${path}`, request, {
    // HTML is revalidated quickly so a re-uploaded build shows up; Unity's hashed
    // build files can be cached for a day.
    cacheControl: isHtml ? 'public, max-age=60' : 'public, max-age=86400',
  });
  if (res.status === 404 && /^[^/]+\/index\.html$/.test(path)) return missingBuild();
  return res;
};

/** Friendly page shown inside the player when no WebGL build has been uploaded yet. */
function missingBuild() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Build coming soon</title>
<style>html,body{height:100%;margin:0}body{display:grid;place-items:center;background:#05050a;color:#ecebf7;font:16px/1.6 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
h1{font-size:22px;margin:0 0 8px}p{margin:0;color:#9b9ab3;max-width:34ch}.ring{width:56px;height:56px;margin:0 auto 20px;border-radius:50%;border:2px solid #22e4ff;box-shadow:0 0 24px #22e4ff80}</style></head>
<body><div><div class="ring"></div><h1>Build coming soon</h1><p>The browser version of this game hasn't been uploaded yet. Check back shortly!</p></div></body></html>`;
  return new Response(html, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
