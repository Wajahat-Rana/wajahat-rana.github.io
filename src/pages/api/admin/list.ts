/**
 * GET ?prefix=backups/            -> objects under a folder
 * GET ?usage=1                    -> bytes per top-level folder, whole-bucket total and the storage budget
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { ALLOWED_PREFIXES, json, validPrefix } from '../../../lib/admin-keys';
import { listObjects, STORAGE_BUDGET_BYTES } from '../../../lib/storage';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  if (url.searchParams.get('usage')) {
    const all = await listObjects(env.BUCKET);
    const usage: Record<string, { bytes: number; files: number }> = {};
    for (const p of ALLOWED_PREFIXES) {
      const objs = all.filter((o) => o.key.startsWith(p));
      usage[p.slice(0, -1)] = { bytes: objs.reduce((s, o) => s + o.size, 0), files: objs.length };
    }
    // The budget counts the whole bucket, including anything added outside these folders.
    const total = all.reduce((s, o) => s + o.size, 0);
    return json({ usage, total, budget: STORAGE_BUDGET_BYTES });
  }

  const prefix = url.searchParams.get('prefix');
  if (!validPrefix(prefix)) return json({ error: 'Invalid prefix' }, 400);
  const objects = await listObjects(env.BUCKET, prefix);
  objects.sort((a, b) => b.uploaded.localeCompare(a.uploaded));
  return json({ objects });
};
