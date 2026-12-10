import { z } from 'zod';
import { answer } from '@/lib/assistant';
import { parseRequest, reply } from '@/lib/http';
import { rateLimit } from '@/lib/rate-limit';

const schema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(1400),
  }).strict()).min(1).max(11).refine(messages => messages.every(({role}, i) => role === (i % 2 === 0 ? 'user' : 'assistant')) && messages.length % 2 === 1),
}).strict();

export async function POST(request: Request) {
  const parsed = await parseRequest(request, schema, 16384);
  if (parsed.error) return parsed.error;
  const limited = await rateLimit(request, 'assistant');
  if (limited) return limited;
  try {
    return Response.json(await answer(parsed.data.messages), {headers: {'Cache-Control': 'no-store'}});
  } catch {
    return reply('MOVI AI is temporarily unavailable. Please try again or visit the contact page.', 503);
  }
}
