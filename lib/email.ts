import { z } from 'zod';

type ContactMessage = {name: string; email: string; subject: string; message: string};
type Sender = {apiKey: string; from: string; to: string};

export async function deliverContact(sender: Sender, message: ContactMessage, send = fetch) {
  const result = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: {'Authorization': `Bearer ${sender.apiKey}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      from: sender.from, to: [sender.to], reply_to: message.email,
      subject: `Portfolio inquiry · ${message.subject}`,
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    }),
    signal: AbortSignal.timeout(8000),
  });

  return result.ok && z.object({id: z.string().min(1)}).safeParse(await result.json()).success;
}
