/**
 * Single-object operations on the private bucket (admin only — see middleware).
 *   PUT    ?key=...&type=...   upload body (<= ~95 MB; larger files use /api/admin/mpu)
 *   GET    ?key=...            download (used for private backups)
 *   DELETE ?key=...            delete one object
 *   DELETE ?prefix=...         delete every object under a folder (e.g. old WebGL build)
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { json, validKey, validPrefix } from '../../../lib/admin-keys';
import { serveObject, contentInfo } from '../../../lib/r2';
import { budgetError } from '../../../lib/storage';

export const prerender = false;

export const PUT: APIRoute = async ({ request, url }) => {
  const key = url.searchParams.get('key');
  if (!validKey(key)) return json({ error: 'Invalid key' }, 400);
  if (!request.body) return json({ error: 'Empty body' }, 400);
  const size = Number(request.headers.get('content-length'));
  if (!Number.isFinite(size) || size <= 0) return json({ error: 'Missing Content-Length' }, 411);
  const overBudget = await budgetError(env.BUCKET, size, key);
  if (overBudget) return json({ error: overBudget }, 507);
  const contentType = url.searchParams.get('type') || contentInfo(key).type;

  const obj = await env.BUCKET.put(key, request.body, { httpMetadata: { contentType } });
  return json({ key: obj?.key, size: obj?.size, etag: obj?.etag });
};

export const GET: APIRoute = async ({ request, url }) => {
  const key = url.searchParams.get('key');
  if (!validKey(key)) return json({ error: 'Invalid key' }, 400);
  return serveObject(env.BUCKET, key, request, {
    download: key.split('/').pop(),
    cacheControl: 'private, no-store',
  });
};

export const DELETE: APIRoute = async ({ url }) => {
  const key = url.searchParams.get('key');
  const prefix = url.searchParams.get('prefix');

  if (key) {
    if (!validKey(key)) return json({ error: 'Invalid key' }, 400);
    await env.BUCKET.delete(key);
    return json({ deleted: 1 });
  }

  if (!validPrefix(prefix) || !prefix.endsWith('/') || prefix.split('/').length < 3) {
    // Require something like "games/my-game/" so a whole top-level folder can't be wiped by mistake.
    return json({ error: 'Invalid prefix' }, 400);
  }
  let deleted = 0;
  let cursor: string | undefined;
  do {
    const page = await env.BUCKET.list({ prefix, cursor, limit: 1000 });
    const keys = page.objects.map((o) => o.key);
    if (keys.length) await env.BUCKET.delete(keys);
    deleted += keys.length;
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return json({ deleted });
};
