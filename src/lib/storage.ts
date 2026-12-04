/**
 * R2 storage accounting. R2 is the only part of this site that can bill: storage
 * past the free 10 GB-month is charged to the account's card. Every upload is
 * checked against a lower budget, leaving headroom for a build that is briefly
 * stored twice while it is replaced.
 */

export const STORAGE_BUDGET_BYTES = 8 * 1024 ** 3;

export interface StoredObject {
  key: string;
  size: number;
  uploaded: string;
}

/** Every object under `prefix` (the whole bucket when empty). One Class A list call per 1,000 objects. */
export async function listObjects(bucket: R2Bucket, prefix = ''): Promise<StoredObject[]> {
  const out: StoredObject[] = [];
  let cursor: string | undefined;
  do {
    const page = await bucket.list({ prefix, cursor, limit: 1000 });
    for (const o of page.objects) out.push({ key: o.key, size: o.size, uploaded: o.uploaded.toISOString() });
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return out;
}

/**
 * Error message when writing `bytes` would push the bucket past the budget, otherwise null.
 * `replacing` is the key, or the folder (ending in "/"), that the upload overwrites:
 * its current size is not counted. Unfinished multipart uploads are invisible to
 * list() and are not counted either; R2 expires them after 7 days.
 */
export async function budgetError(bucket: R2Bucket, bytes: number, replacing?: string): Promise<string | null> {
  const replaced = (key: string) => (replacing?.endsWith('/') ? key.startsWith(replacing) : key === replacing);
  const objects = await listObjects(bucket);
  const used = objects.reduce((sum, o) => sum + (replaced(o.key) ? 0 : o.size), 0);
  if (used + bytes <= STORAGE_BUDGET_BYTES) return null;
  const gb = (n: number) => `${(n / 1024 ** 3).toFixed(2)} GB`;
  return `Storage budget reached: ${gb(used)} used, this upload needs ${gb(bytes)}, budget is ${gb(STORAGE_BUDGET_BYTES)} (R2 bills past 10 GB). Delete old builds or backups first.`;
}
