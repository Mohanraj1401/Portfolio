import { createHmac } from 'node:crypto';
import { Redis } from '@upstash/redis';
import { ipAddress } from '@vercel/functions';
import { reply } from './http';

const counters = new Map<string, number>();
const increment = `
  local client = tonumber(redis.call('GET', KEYS[1]) or '0')
  local global = tonumber(redis.call('GET', KEYS[2]) or '0')
  if client >= tonumber(ARGV[1]) or global >= tonumber(ARGV[2]) then return 0 end
  for i = 1, 2 do
    if redis.call('INCR', KEYS[i]) == 1 then redis.call('EXPIRE', KEYS[i], ARGV[3]) end
  end
  return 1
`;

function positiveInt(value: string | undefined, fallback: number) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

export async function rateLimit(request: Request, scope: 'assistant' | 'contact') {
  const assistant = scope === 'assistant';
  const window = assistant ? 60 : 600;
  const now = Math.floor(Date.now() / 1000);
  const bucket = Math.floor(now / window);
  const retry = window - now % window;
  const quota = positiveInt(assistant ? process.env.ASSISTANT_RATE_LIMIT : process.env.CONTACT_RATE_LIMIT, assistant ? 8 : 3);
  const total = positiveInt(assistant ? process.env.ASSISTANT_GLOBAL_LIMIT : process.env.CONTACT_GLOBAL_LIMIT, assistant ? 60 : 20);
  const secret = process.env.RATE_LIMIT_SECRET;
  const ip = process.env.VERCEL ? ipAddress(request) ?? 'unknown' : 'local';
  const identity = createHmac('sha256', secret || 'local-development').update(ip).digest('hex').slice(0, 24);
  const key = `movigo:{${process.env.VERCEL_ENV ?? 'local'}:${scope}}:`;
  const clientKey = `${key}${identity}:${bucket}`;
  const globalKey = `${key}all:${bucket}`;
  let allowed: boolean;
  try {
    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN && secret) {
      const redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
        signal: AbortSignal.timeout(2500),
        retry: false,
      });
      allowed = await redis.eval(increment, [clientKey, globalKey], [quota, total, retry + 1]) === 1;
    } else if (process.env.NODE_ENV === 'development' && !process.env.VERCEL) {
      for (const existing of counters.keys()) {
        if (existing.startsWith(key) && !existing.endsWith(`:${bucket}`)) counters.delete(existing);
      }
      const client = counters.get(clientKey) ?? 0;
      const global = counters.get(globalKey) ?? 0;
      allowed = client < quota && global < total;
      if (allowed) {
        counters.set(clientKey, client + 1);
        counters.set(globalKey, global + 1);
      }
    } else {
      return reply('This service is temporarily unavailable.', 503);
    }
  } catch {
    return reply('This service is temporarily unavailable.', 503);
  }
  if (!allowed) return reply('Too many requests. Please try again shortly.', 429, {'Retry-After': String(retry)});
}
