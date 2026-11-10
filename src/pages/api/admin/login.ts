import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createSession, passwordConfigured, safeEqual } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect, url }) => {
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return new Response('Bad origin', { status: 403 });

  const password = env.ADMIN_PASSWORD;
  if (!passwordConfigured(password)) return redirect('/admin/login?error=not-configured', 303);

  const form = await request.formData();
  const attempt = String(form.get('password') ?? '');
  if (!(await safeEqual(attempt, password))) {
    // Slow down guessing.
    await new Promise((r) => setTimeout(r, 1200));
    return redirect('/admin/login?error=wrong', 303);
  }

  await createSession(cookies, password, url.protocol === 'https:');
  return redirect('/admin/files', 303);
};
