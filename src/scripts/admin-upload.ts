/**
 * Browser-side upload engine for the admin file manager.
 * Small files go in one request; anything over SINGLE_MAX is sent as a
 * multipart upload in PART_SIZE chunks (each well under the Workers 100 MB
 * request-body limit), with retries per part.
 */
const SINGLE_MAX = 90 * 1024 * 1024;
const PART_SIZE = 50 * 1024 * 1024;
const PART_CONCURRENCY = 3;
const RETRIES = 3;

type Progress = (bytesDone: number) => void;

/** status 0 = network failure. */
class HttpError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** Client errors and a full storage budget won't succeed on a retry. */
const retryable = (e: unknown) => !(e instanceof HttpError) || e.status === 0 || (e.status >= 500 && e.status !== 507);

function xhrPut(url: string, body: Blob, onProgress?: Progress): Promise<any> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    xhr.responseType = 'json';
    xhr.upload.onprogress = (e) => onProgress?.(e.loaded);
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response);
      else if (xhr.status === 401) reject(new HttpError('Session expired — sign in again.', 401));
      else reject(new HttpError(xhr.response?.error || `Upload failed (HTTP ${xhr.status})`, xhr.status));
    };
    xhr.onerror = () => reject(new HttpError('Network error', 0));
    xhr.send(body);
  });
}

async function request(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new HttpError(data.error || `HTTP ${res.status}`, res.status);
  return data;
}

const post = (url: string, body?: unknown) =>
  request(url, {
    method: 'POST',
    headers: body ? { 'content-type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

/** Throws the server's message when `bytes` more would pass the storage budget. */
export async function checkBudget(bytes: number, replacing?: string) {
  await request(`/api/admin/budget?${new URLSearchParams({ size: String(bytes), ...(replacing ? { replacing } : {}) })}`);
}

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  let last: unknown;
  for (let i = 0; i < RETRIES; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      if (!retryable(e)) break;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw last;
}

export async function mapLimit<T>(items: T[], limit: number, fn: (item: T, i: number) => Promise<void>) {
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      await fn(items[i], i);
    }
  });
  await Promise.all(workers);
}

export async function uploadFile(key: string, file: File, onProgress?: Progress) {
  const q = (extra: Record<string, string>) => new URLSearchParams({ key, ...extra }).toString();

  if (file.size <= SINGLE_MAX) {
    return withRetry(() => xhrPut(`/api/admin/object?${q({})}`, file, onProgress));
  }

  const { uploadId } = await post(`/api/admin/mpu?${q({ action: 'create', size: String(file.size) })}`);
  const count = Math.ceil(file.size / PART_SIZE);
  const loaded = new Array<number>(count).fill(0);
  const parts: { partNumber: number; etag: string }[] = [];
  try {
    await mapLimit(
      Array.from({ length: count }, (_, i) => i),
      PART_CONCURRENCY,
      async (i) => {
        const blob = file.slice(i * PART_SIZE, Math.min(file.size, (i + 1) * PART_SIZE));
        const part = await withRetry(() =>
          xhrPut(`/api/admin/mpu?${q({ action: 'part', uploadId, part: String(i + 1) })}`, blob, (n) => {
            loaded[i] = n;
            onProgress?.(loaded.reduce((a, b) => a + b, 0));
          }),
        );
        loaded[i] = blob.size;
        parts.push({ partNumber: part.partNumber, etag: part.etag });
      },
    );
    return await post(`/api/admin/mpu?${q({ action: 'complete', uploadId })}`, { parts });
  } catch (err) {
    await post(`/api/admin/mpu?${q({ action: 'abort', uploadId })}`).catch(() => {});
    throw err;
  }
}

export async function apiDelete(target: { key: string } | { prefix: string }) {
  const res = await fetch(`/api/admin/object?${new URLSearchParams(target as Record<string, string>)}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as any).error || `HTTP ${res.status}`);
  return res.json();
}

export async function apiList(prefix: string): Promise<{ key: string; size: number; uploaded: string }[]> {
  const res = await fetch(`/api/admin/list?prefix=${encodeURIComponent(prefix)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return ((await res.json()) as any).objects;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v.toFixed(v < 10 ? 1 : 0)} ${units[u]}`;
}
