'use client';
import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setNotice('');
    try {
      const response = await fetch('/api/contact', {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(form))), signal: AbortSignal.timeout(15000)});
      const data = await response.json();
      setNotice(data.message || 'Message could not be sent.');
      if (response.ok) form.reset();
    } catch {
      setNotice('Message could not be sent. Please try again later.');
    } finally {
      setPending(false);
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={80}/></label>
    <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
    <label>Subject<input name="subject" required minLength={3} maxLength={120}/></label>
    <label>Message<textarea name="message" rows={6} required minLength={10} maxLength={3000}/></label>
    <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <button type="submit" className="button primary" disabled={pending}><Send size={17}/>{pending ? 'Sending…' : 'Send message'}</button>
    <p className="form-status" role="status">{notice}</p>
  </form>;
}
