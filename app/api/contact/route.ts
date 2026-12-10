import { z } from 'zod';
import { deliverContact } from '@/lib/email';
import { parseRequest, reply } from '@/lib/http';
import { rateLimit } from '@/lib/rate-limit';

const plainText = (min: number, max: number) => z.string().trim().min(min).max(max);
const schema = z.object({
  name: plainText(2, 80).regex(/^[^\x00-\x1F\x7F]+$/),
  email: z.string().trim().max(254).email(),
  subject: plainText(3, 120).regex(/^[^\x00-\x1F\x7F]+$/),
  message: z.string().max(3000).transform(message => message.replace(/[^\P{Cc}\n\r\t]/gu, '')).pipe(plainText(10, 3000)),
  website: z.string().max(200).optional(),
}).strict();

export async function POST(request: Request) {
  const parsed = await parseRequest(request, schema, 16384);
  if (parsed.error) return parsed.error;
  const {name, email, subject, message, website} = parsed.data;
  if (website) return reply('Message could not be sent.', 400);
  const limited = await rateLimit(request, 'contact');
  if (limited) return limited;
  const {RESEND_API_KEY, CONTACT_FROM, CONTACT_TO} = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return reply('Email delivery is currently unavailable.', 503);

  try {
    const accepted = await deliverContact({apiKey: RESEND_API_KEY, from: CONTACT_FROM, to: CONTACT_TO}, {name, email, subject, message});
    if (accepted) return reply('Message accepted for delivery.', 200);
  } catch {
    // Treat transport and malformed provider responses as delivery failures.
  }
  return reply('The email provider could not accept your message. Please try again later.', 502);
}
