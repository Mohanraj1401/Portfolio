'use client';

import Link from 'next/link';
import { Bot, Send, Sparkles, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Turn } from '@/lib/assistant';

const suggestions = [
  'Who is Movigo?', 'What are his cybersecurity skills?', 'Explain Network Guardian PRO.',
  'Tell me about his AWS project.', 'What internship experience does he have?',
  'Where can I find his GitHub?', 'How can I contact him?',
];

export function AssistantWidget() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [messages, setMessages] = useState<Turn[]>([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [local, setLocal] = useState(false);
  const controller = useRef<AbortController | null>(null);

  function clear() {
    controller.current?.abort();
    controller.current = null;
    setMessages([]);
    setInput('');
    setNotice('');
    setLocal(false);
    setPending(false);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || controller.current) return;
    const next = [...messages, {role: 'user' as const, content}];
    const request = new AbortController();
    controller.current = request;
    setInput('');
    setNotice('');
    setPending(true);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({messages: next.slice(-11)}),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(12000)]),
      });
      const result = await response.json();
      if (request.signal.aborted) return;
      if (!response.ok) {
        setNotice(result.message || 'MOVI AI is temporarily unavailable.');
        setInput(content);
        return;
      }
      setLocal(result.mode === 'local');
      setMessages([...next, {role: 'assistant', content: result.message}]);
    } catch {
      if (!request.signal.aborted) {
        setNotice('MOVI AI is temporarily unavailable.');
        setInput(content);
      }
    } finally {
      if (controller.current === request) {
        controller.current = null;
        setPending(false);
      }
    }
  }

  return <>
    <button className="assistant-trigger" ref={trigger} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Bot size={20}/> MOVI AI
    </button>
    <dialog ref={dialog} className="chat-dialog" aria-labelledby="chat-title" onClose={() => trigger.current?.focus()}>
      <ChatWindow messages={messages} pending={pending} local={local} notice={notice} input={input} setInput={setInput}
        send={send} clear={clear} close={() => dialog.current?.close()}/>
    </dialog>
  </>;
}

function ChatWindow({messages, pending, local, notice, input, setInput, send, clear, close}: {
  messages: Turn[]; pending: boolean; local: boolean; notice: string; input: string;
  setInput: (value: string) => void; send: (value: string) => void; clear: () => void; close: () => void;
}) {
  const history = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [messages, pending]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }
  return <>
    <div className="chat-header"><span className="focus-icon"><Sparkles size={19}/></span><div><h2 id="chat-title">MOVI AI</h2><p>Portfolio assistant</p></div>
      <button type="button" className="icon-button" aria-label="Clear chat" onClick={clear}><Trash2 size={17}/></button>
      <button type="button" className="icon-button" aria-label="Close chat" onClick={close}><X size={21}/></button>
    </div>
    <div className="chat-history" ref={history} role="log" aria-label="Conversation" aria-live="polite">
      <ChatMessage role="assistant" content="Ask me about Movigo’s skills, projects, education, or internship."/>
      {messages.map((message, i) => <ChatMessage key={i} {...message}/>)}
      {pending && <p className="thinking">MOVI AI is thinking<span>…</span></p>}
    </div>
    {!messages.length && <div className="suggestions">{suggestions.map(question => <button type="button" key={question} disabled={pending} onClick={() => send(question)}>{question}</button>)}</div>}
    {local && <p className="chat-status">Limited mode · Suggested questions have preset answers.</p>}
    {notice && <p className="chat-status" role="status">{notice}</p>}
    <form className="chat-form" onSubmit={submit}><label className="sr-only" htmlFor="assistant-question">Ask a question</label>
      <input id="assistant-question" value={input} placeholder="Ask a portfolio question…" maxLength={600} onChange={event => setInput(event.target.value)}/>
      <button type="submit" className="icon-button" disabled={pending || !input.trim()} aria-label="Send question"><Send size={18}/></button>
    </form>
    <p className="chat-footer"><Link href="/contact" onClick={close}>Contact Movigo</Link></p>
  </>;
}

function ChatMessage({role, content}: Turn) {
  return <p className={`chat-message ${role}`}>
    <span className="sr-only">{role === 'user' ? 'You: ' : 'MOVI AI: '}</span>{content}
  </p>;
}
