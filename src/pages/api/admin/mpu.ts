/**
 * Multipart uploads for big files (Unity backups, large WebGL .data files).
 * Each part is sent through the Worker (free plan request limit is 100 MB,
 * the browser sends 50 MB parts) and written straight into R2.
 *
 *   POST ?action=create&key=..&size=..&type=..         -> { uploadId }  (size: total bytes, checked against the storage budget)
 *   PUT  ?action=part&key=..&uploadId=..&part=N  body  -> { partNumber, etag }
 *   POST ?action=complete&key=..&uploadId=..  {parts}  -> { key, size }
 *   POST ?action=abort&key=..&uploadId=..              -> { aborted: true }
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { json, validKey } from '../../../lib/admin-keys';
import { contentInfo } from '../../../lib/r2';
import { budgetError } from '../../../lib/storage';

export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  const action = url.searchParams.get('action');
  const key = url.searchParams.get('key');
  if (!validKey(key)) return json({ error: 'Invalid key' }, 400);

  if (action === 'create') {
    const size = Number(url.searchParams.get('size'));
    if (!Number.isFinite(size) || size <= 0) return json({ error: 'Missing size' }, 400);
    const overBudget = await budgetError(env.BUCKET, size, key);
    if (overBudget) return json({ error: overBudget }, 507);
    const contentType = url.searchParams.get('type') || contentInfo(key).type;
    const upload = await env.BUCKET.createMultipartUpload(key, { httpMetadata: { contentType } });
    return json({ key: upload.key, uploadId: upload.uploadId });
  }

  const uploadId = url.searchParams.get('uploadId');
  if (!uploadId) return json({ error: 'Missing uploadId' }, 400);
  const upload = env.BUCKET.resumeMultipartUpload(key, uploadId);

  if (action === 'complete') {
    const { parts } = (await request.json()) as { parts: R2UploadedPart[] };
    if (!Array.isArray(parts) || parts.length === 0) return json({ error: 'No parts' }, 400);
    parts.sort((a, b) => a.partNumber - b.partNumber);
    const obj = await upload.complete(parts);
    return json({ key: obj.key, size: obj.size });
  }

  if (action === 'abort') {
    await upload.abort();
    return json({ aborted: true });
  }

  return json({ error: 'Unknown action' }, 400);
};

export const PUT: APIRoute = async ({ request, url }) => {
  const key = url.searchParams.get('key');
  const uploadId = url.searchParams.get('uploadId');
  const partNumber = Number(url.searchParams.get('part'));
  if (!validKey(key) || !uploadId || !Number.isInteger(partNumber) || partNumber < 1 || partNumber > 10000) {
    return json({ error: 'Bad part request' }, 400);
  }
  if (!request.body) return json({ error: 'Empty body' }, 400);
  const upload = env.BUCKET.resumeMultipartUpload(key, uploadId);
  const part = await upload.uploadPart(partNumber, request.body);
  return json(part);
};
