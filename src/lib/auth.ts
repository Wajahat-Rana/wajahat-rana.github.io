/**
 * Minimal single-admin auth for the file manager.
 * The session cookie is `<expiry>.<HMAC-SHA256(expiry)>` keyed by ADMIN_PASSWORD,
 * so changing the password instantly signs out every session.
 */
import type { AstroCookies } from 'astro';

export const SESSION_COOKIE = 'nf_admin';
const SESSION_HOURS = 12;
export const MIN_PASSWORD_LENGTH = 16;

const enc = new TextEncoder();

function b64url(buf: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

async function hmac(secret: string, data: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(`session:${secret}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

/** Constant-time string comparison (via hashing both sides). */
export async function safeEqual(a: string, b: string) {
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export function passwordConfigured(password: string | undefined): password is string {
  return typeof password === 'string' && password.length >= MIN_PASSWORD_LENGTH;
}

export async function createSession(cookies: AstroCookies, password: string, secure: boolean) {
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  const value = `${exp}.${await hmac(password, String(exp))}`;
  cookies.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure,
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function isAuthenticated(cookies: AstroCookies, password: string | undefined) {
  if (!passwordConfigured(password)) return false;
  const value = cookies.get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const [exp, sig] = value.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(password, exp));
}

export function clearSession(cookies: AstroCookies) {
  cookies.delete(SESSION_COOKIE, { path: '/' });
}
