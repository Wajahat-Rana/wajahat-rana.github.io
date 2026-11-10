/**
 * Helpers for streaming files out of the private R2 bucket.
 * Unity WebGL builds ship pre-compressed files (*.br / *.gz) which must be sent
 * with the matching Content-Encoding and the MIME type of the *inner* file.
 */

const MIME: Record<string, string> = {
  html: 'text/html; charset=utf-8',
  htm: 'text/html; charset=utf-8',
  js: 'application/javascript',
  mjs: 'application/javascript',
  json: 'application/json',
  css: 'text/css',
  wasm: 'application/wasm',
  data: 'application/octet-stream',
  unityweb: 'application/octet-stream',
  symbols: 'application/octet-stream',
  bundle: 'application/octet-stream',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  mp4: 'video/mp4',
  webm: 'video/webm',
  mp3: 'audio/mpeg',
  ogg: 'audio/ogg',
  wav: 'audio/wav',
  txt: 'text/plain; charset=utf-8',
  xml: 'application/xml',
  zip: 'application/zip',
  pdf: 'application/pdf',
  apk: 'application/vnd.android.package-archive',
  aab: 'application/octet-stream',
  ttf: 'font/ttf',
  otf: 'font/otf',
  woff: 'font/woff',
  woff2: 'font/woff2',
};

export function contentInfo(key: string): { type: string; encoding?: 'br' | 'gzip' } {
  let name = key.toLowerCase();
  let encoding: 'br' | 'gzip' | undefined;
  if (name.endsWith('.br')) {
    encoding = 'br';
    name = name.slice(0, -3);
  } else if (name.endsWith('.gz')) {
    encoding = 'gzip';
    name = name.slice(0, -3);
  }
  const ext = name.split('.').pop() ?? '';
  return { type: MIME[ext] ?? 'application/octet-stream', encoding };
}

/** Reject anything that could escape the intended prefix. */
export function safeKeyPart(path: string | undefined): string | null {
  if (!path) return null;
  const decoded = decodeURIComponent(path);
  if (decoded.includes('..') || decoded.includes('\\') || decoded.startsWith('/') || decoded.length > 512) return null;
  return decoded;
}

interface ServeOptions {
  download?: string; // filename for Content-Disposition: attachment
  cacheControl?: string;
}

/**
 * Stream an R2 object with ETag / conditional / Range support.
 * Pre-compressed objects are passed through untouched (encodeBody: 'manual').
 */
export async function serveObject(
  bucket: R2Bucket,
  key: string,
  request: Request,
  opts: ServeOptions = {},
): Promise<Response> {
  const { type, encoding } = contentInfo(key);
  // Byte ranges on pre-compressed bodies would be meaningless to the browser.
  const wantsRange = !encoding && request.headers.has('range');

  const obj = await bucket.get(key, {
    onlyIf: request.headers,
    range: wantsRange ? request.headers : undefined,
  });
  if (obj === null) return new Response('Not found', { status: 404 });

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('etag', obj.httpEtag);
  headers.set('content-type', type);
  headers.set('accept-ranges', encoding ? 'none' : 'bytes');
  headers.set('cache-control', opts.cacheControl ?? 'public, max-age=3600');
  headers.set('x-content-type-options', 'nosniff');
  if (encoding) {
    headers.set('content-encoding', encoding);
    headers.set('vary', 'accept-encoding');
  }
  if (opts.download) {
    headers.set('content-disposition', `attachment; filename="${opts.download.replace(/"/g, '')}"`);
  }

  // `onlyIf` precondition failed -> object without body
  if (!('body' in obj)) {
    return new Response(null, { status: 304, headers });
  }

  let status = 200;
  if (obj.range && wantsRange) {
    const r = obj.range as { offset?: number; length?: number; suffix?: number };
    const offset = r.suffix !== undefined ? obj.size - r.suffix : (r.offset ?? 0);
    const length = r.suffix !== undefined ? r.suffix : (r.length ?? obj.size - offset);
    headers.set('content-range', `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    headers.set('content-length', String(length));
    status = 206;
  } else {
    headers.set('content-length', String(obj.size));
  }

  return new Response(obj.body, {
    status,
    headers,
    // Tell the Workers runtime the body is already compressed; don't re-encode it.
    encodeBody: encoding ? 'manual' : 'automatic',
  });
}
