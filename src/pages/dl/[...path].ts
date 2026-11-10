/**
 * Public APK downloads:  /dl/<slug>/<file>.apk  ->  apks/<slug>/<file>.apk
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { safeKeyPart, serveObject } from '../../lib/r2';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const path = safeKeyPart(params.path);
  if (!path || path.endsWith('/')) return new Response('Not found', { status: 404 });
  return serveObject(env.BUCKET, `apks/${path}`, request, {
    download: path.split('/').pop(),
    cacheControl: 'public, max-age=300',
  });
};
