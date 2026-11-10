/**
 * GET ?prefix=backups/            -> objects under a folder
 * GET ?usage=1                    -> total bytes per top-level folder
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { ALLOWED_PREFIXES, json, validPrefix } from '../../../lib/admin-keys';

export const prerender = false;

async function listAll(prefix: string) {
  const out: { key: string; size: number; uploaded: string }[] = [];
  let cursor: string | undefined;
  do {
    const page = await env.BUCKET.list({ prefix, cursor, limit: 1000 });
    for (const o of page.objects) out.push({ key: o.key, size: o.size, uploaded: o.uploaded.toISOString() });
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor && out.length < 20000);
  return out;
}

export const GET: APIRoute = async ({ url }) => {
  if (url.searchParams.get('usage')) {
    const usage: Record<string, { bytes: number; files: number }> = {};
    for (const p of ALLOWED_PREFIXES) {
      const objs = await listAll(p);
      usage[p.slice(0, -1)] = { bytes: objs.reduce((s, o) => s + o.size, 0), files: objs.length };
    }
    return json({ usage });
  }

  const prefix = url.searchParams.get('prefix');
  if (!validPrefix(prefix)) return json({ error: 'Invalid prefix' }, 400);
  const objects = await listAll(prefix);
  objects.sort((a, b) => b.uploaded.localeCompare(a.uploaded));
  return json({ objects });
};
