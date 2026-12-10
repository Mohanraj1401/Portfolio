import { z } from 'zod';

export function reply(message: string, status: number, headers?: HeadersInit) {
  return Response.json({message}, {status, headers: {'Cache-Control': 'no-store', ...headers}});
}

export async function parseRequest<T>(request: Request, schema: z.ZodType<T>, limit: number) {
  const origin = request.headers.get('origin');
  const sameOrigin = request.headers.get('sec-fetch-site') === 'same-origin';
  if (origin && !sameOrigin && origin !== new URL(request.url).origin && origin !== process.env.SITE_URL) {
    return {error: reply('Request origin is unavailable.', 403)};
  }
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json' || !request.body) {
    return {error: reply('Send a JSON request.', 415)};
  }
  if (Number(request.headers.get('content-length')) > limit) {
    return {error: reply('Request is too large.', 413)};
  }
  const reader = request.body.getReader();
  try {
    let size = 0;
    let value = '';
    const decoder = new TextDecoder('utf-8', {fatal: true});
    for (;;) {
      const {done, value: chunk} = await reader.read();
      if (done) break;
      size += chunk.byteLength;
      if (size > limit) {
        void reader.cancel().catch(() => {});
        return {error: reply('Request is too large.', 413)};
      }
      value += decoder.decode(chunk, {stream: true});
    }
    const parsed = schema.safeParse(JSON.parse(value + decoder.decode()));
    return parsed.success ? {data: parsed.data} : {error: reply('Please check the submitted fields and try again.', 400)};
  } catch {
    return {error: reply('Invalid JSON request.', 400)};
  } finally {
    reader.releaseLock();
  }
}
