import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';
import { isAuthenticated } from './lib/auth';

const PUBLIC_ADMIN_PATHS = new Set(['/admin/login', '/api/admin/login']);

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.isPrerendered) return next();

  const { pathname } = context.url;
  const isAdminPage = pathname === '/admin/files' || pathname.startsWith('/admin/files/');
  const isAdminApi = pathname.startsWith('/api/admin/');

  if ((isAdminPage || isAdminApi) && !PUBLIC_ADMIN_PATHS.has(pathname)) {
    // CSRF: state-changing requests must come from our own origin.
    if (isAdminApi && !['GET', 'HEAD'].includes(context.request.method)) {
      const origin = context.request.headers.get('origin');
      if (origin && origin !== context.url.origin) {
        return new Response('Bad origin', { status: 403 });
      }
    }
    const ok = await isAuthenticated(context.cookies, env.ADMIN_PASSWORD);
    if (!ok) {
      if (isAdminApi) return Response.json({ error: 'Unauthorized' }, { status: 401 });
      return context.redirect('/admin/login');
    }
  }

  const response = await next();
  if (isAdminPage || isAdminApi || pathname === '/admin/login') {
    response.headers.set('cache-control', 'no-store');
    response.headers.set('x-robots-tag', 'noindex');
  }
  return response;
});
