/**
 * GET ?size=N  -> 200 { ok: true } or 507 { error }
 * Checks a whole multi-file upload (a game version, from scripts/publish) against the storage
 * budget before anything is uploaded, so a refusal can't leave a half-uploaded version.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { json } from '../../../lib/admin-keys';
import { budgetError } from '../../../lib/storage';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const size = Number(url.searchParams.get('size'));
  if (!Number.isFinite(size) || size <= 0) return json({ error: 'Missing size' }, 400);
  const overBudget = await budgetError(env.BUCKET, size);
  return overBudget ? json({ error: overBudget }, 507) : json({ ok: true });
};
