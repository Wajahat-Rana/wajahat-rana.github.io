/**
 * Minimal R2 client over its S3-compatible API (list, put, delete).
 * Credentials: an R2 API token scoped to the one bucket, "Object Read & Write".
 */
import { readFile } from 'node:fs/promises';
import { AwsClient } from 'aws4fetch';

const CONCURRENCY = 4;

export function r2FromEnv(env = process.env) {
  const missing = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY'].filter((k) => !env[k]);
  if (missing.length) throw new Error(`Missing R2 credentials: ${missing.join(', ')}.`);
  const client = new AwsClient({
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    service: 's3',
    region: 'auto',
  });
  // R2_ENDPOINT only for buckets with a jurisdiction, e.g. https://<account>.eu.r2.cloudflarestorage.com
  const endpoint = env.R2_ENDPOINT || `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
  const base = `${endpoint}/${env.R2_BUCKET || 'studio-files'}`;
  const objectUrl = (key) => `${base}/${key.split('/').map(encodeURIComponent).join('/')}`;

  async function send(url, init, what) {
    const res = await client.fetch(url, init);
    if (!res.ok) throw new Error(`R2 ${what} failed: HTTP ${res.status} ${await res.text()}`);
    return res;
  }

  return {
    /** Every object under `prefix` as { key, size }. One Class A call per 1,000 objects. */
    async list(prefix = '') {
      const out = [];
      let token;
      do {
        const params = new URLSearchParams({ 'list-type': '2', prefix, ...(token ? { 'continuation-token': token } : {}) });
        const xml = await (await send(`${base}?${params}`, { method: 'GET' }, `list ${prefix}`)).text();
        for (const [, body] of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
          out.push({ key: unescapeXml(tag(body, 'Key')), size: Number(tag(body, 'Size')) });
        }
        token = tag(xml, 'IsTruncated') === 'true' ? unescapeXml(tag(xml, 'NextContinuationToken')) : undefined;
      } while (token);
      return out;
    },

    /** Uploads [{ key, path }], CONCURRENCY at a time. */
    async putAll(items, onDone) {
      for (let i = 0; i < items.length; i += CONCURRENCY) {
        await Promise.all(
          items.slice(i, i + CONCURRENCY).map(async ({ key, path }) => {
            await send(objectUrl(key), { method: 'PUT', body: await readFile(path) }, `upload ${key}`);
            onDone?.(key);
          }),
        );
      }
    },

    /** Deletes are free on R2. */
    async removeAll(keys) {
      for (let i = 0; i < keys.length; i += CONCURRENCY) {
        await Promise.all(keys.slice(i, i + CONCURRENCY).map((key) => send(objectUrl(key), { method: 'DELETE' }, `delete ${key}`)));
      }
    },
  };
}

const tag = (xml, name) => new RegExp(`<${name}>([\\s\\S]*?)</${name}>`).exec(xml)?.[1] ?? '';
const unescapeXml = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
