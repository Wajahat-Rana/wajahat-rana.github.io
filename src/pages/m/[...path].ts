/**
 * Public media (hover clips, trailers, large images):  /m/<path>  ->  media/<path>
 * Supports Range requests, which Safari needs for <video>.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { safeKeyPart, serveObject } from '../../lib/r2';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const path = safeKeyPart(params.path);
  if (!path || path.endsWith('/')) return new Response('Not found', { status: 404 });
  return serveObject(env.BUCKET, `media/${path}`, request, { cacheControl: 'public, max-age=86400' });
};
