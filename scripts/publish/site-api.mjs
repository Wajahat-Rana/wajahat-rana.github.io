/**
 * Talks to the live site's admin API (src/pages/api/admin/) with the admin password, so
 * publishing needs no other credentials and every upload passes the site's storage budget.
 */
import { open, readFile } from 'node:fs/promises';

const CONCURRENCY = 4;
const RETRIES = 3;
/** The Workers Free plan refuses request bodies over 100 MB: bigger files go up in parts. */
const SINGLE_MAX = 90 * 1024 ** 2;
const PART_SIZE = 50 * 1024 ** 2;

export class SiteError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

/** Client errors and a full storage budget (507) won't succeed on a retry. */
const retryable = (e) => !(e instanceof SiteError) || (e.status >= 500 && e.status !== 507);

export async function signIn(site, password) {
  const res = await fetch(`${site}/api/admin/login`, { method: 'POST', body: new URLSearchParams({ password }), redirect: 'manual' });
  const cookie = res.headers.getSetCookie().find((c) => c.startsWith('nf_admin='))?.split(';')[0];
  if (!cookie) {
    const location = res.headers.get('location') ?? '';
    throw new SiteError(location.includes('not-configured') ? `${site} has no ADMIN_PASSWORD set.` : `Sign-in to ${site} failed: wrong admin password?`, res.status);
  }

  async function api(path, init = {}) {
    const res = await fetch(`${site}/api/admin/${path}`, { ...init, headers: { ...init.headers, cookie } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new SiteError(data.error || `${init.method ?? 'GET'} ${path.split('?')[0]}: HTTP ${res.status}`, res.status);
    return data;
  }
  const query = (params) => new URLSearchParams(params).toString();

  async function put(key, path, size) {
    if (size <= SINGLE_MAX) {
      await withRetry(async () => api(`object?${query({ key })}`, { method: 'PUT', body: await readFile(path) }));
      return;
    }
    const { uploadId } = await api(`mpu?${query({ action: 'create', key, size })}`, { method: 'POST' });
    const file = await open(path);
    try {
      const parts = [];
      for (let n = 1, offset = 0; offset < size; n++, offset += PART_SIZE) {
        const chunk = Buffer.alloc(Math.min(PART_SIZE, size - offset));
        await file.read(chunk, 0, chunk.length, offset);
        parts.push(await withRetry(() => api(`mpu?${query({ action: 'part', key, uploadId, part: n })}`, { method: 'PUT', body: chunk })));
      }
      await api(`mpu?${query({ action: 'complete', key, uploadId })}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ parts }),
      });
    } catch (err) {
      await api(`mpu?${query({ action: 'abort', key, uploadId })}`, { method: 'POST' }).catch(() => {});
      throw err;
    } finally {
      await file.close();
    }
  }

  return {
    /** Objects under `prefix` as { key, size }. */
    async list(prefix) {
      return (await api(`list?${query({ prefix })}`)).objects;
    },
    /** Throws the site's message when `bytes` more would pass the storage budget. */
    async checkBudget(bytes) {
      if (bytes > 0) await api(`budget?${query({ size: bytes })}`);
    },
    async removeAll(keys) {
      await inBatches(keys, (key) => api(`object?${query({ key })}`, { method: 'DELETE' }));
    },
    /** Uploads [{ key, path, size }]. */
    async putAll(items, onDone) {
      await inBatches(items, async (item) => {
        try {
          await put(item.key, item.path, item.size);
        } catch (err) {
          throw new SiteError(`Uploading ${item.key} failed: ${err.message}`, err.status);
        }
        onDone?.(item);
      });
    },
  };
}

async function inBatches(items, fn) {
  for (let i = 0; i < items.length; i += CONCURRENCY) await Promise.all(items.slice(i, i + CONCURRENCY).map(fn));
}

async function withRetry(fn) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === RETRIES || !retryable(err)) throw err;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}
