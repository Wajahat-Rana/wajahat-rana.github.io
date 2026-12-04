/**
 * GET ?size=N&replacing=games/my-game/  -> 200 { ok: true } or 507 { error }
 * Checks a whole multi-file upload (a WebGL build) against the storage budget before
 * anything is deleted or uploaded, so a refusal can't leave a half-replaced build.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { json, validKey, validPrefix } from '../../../lib/admin-keys';
import { budgetError } from '../../../lib/storage';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const size = Number(url.searchParams.get('size'));
  if (!Number.isFinite(size) || size <= 0) return json({ error: 'Missing size' }, 400);
  const replacing = url.searchParams.get('replacing') ?? undefined;
  if (replacing && !(replacing.endsWith('/') ? validPrefix(replacing) : validKey(replacing))) {
    return json({ error: 'Invalid replacing' }, 400);
  }
  const overBudget = await budgetError(env.BUCKET, size, replacing);
  return overBudget ? json({ error: overBudget }, 507) : json({ ok: true });
};
