/** Only these top-level folders of the bucket can be touched by the admin API. */
export const ALLOWED_PREFIXES = ['games/', 'apks/', 'media/', 'backups/'] as const;

export function validKey(key: string | null): key is string {
  if (!key || key.length > 700) return false;
  if (key.includes('..') || key.includes('\\') || key.startsWith('/') || key.includes('//')) return false;
  if (/[\u0000-\u001f]/.test(key)) return false;
  return ALLOWED_PREFIXES.some((p) => key.startsWith(p) && key.length > p.length);
}

export function validPrefix(prefix: string | null): prefix is string {
  if (!prefix) return false;
  if (prefix.includes('..') || prefix.startsWith('/')) return false;
  return ALLOWED_PREFIXES.some((p) => prefix.startsWith(p));
}

export const json = (data: unknown, status = 200) => Response.json(data, { status });
