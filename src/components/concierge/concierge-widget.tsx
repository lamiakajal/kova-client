'use client';

import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, MapPin, RotateCcw, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ListingImage } from '@/components/listings/listing-image';
import { apiFetch } from '@/lib/api-client';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

interface ListingCard {
  id: string;
  title: string;
  price: number;
  condition: string;
  location: string;
  category: string | null;
  image: string | null;
}

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  listings?: ListingCard[];
  failed?: boolean;
}

const suggestions = [
  'I need a used phone under $500',
  'Show me furniture in Lisbon',
  'How do payments work?',
  'How do I become a seller?',
];

const GREETING =
  'Hi, I am Kova Concierge. Tell me what you are looking for, or ask how buying and selling work.';

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1.5 px-1 py-2"
      aria-label="Kova Concierge is typing"
      role="status"
    >
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1.5 rounded-full bg-muted"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: index * 0.15 }}
        />
      ))}
    </div>
  );
}

function MiniCard({ listing, onNavigate }: { listing: ListingCard; onNavigate: () => void }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      onClick={onNavigate}
      className="flex w-56 shrink-0 gap-3 rounded-xl border border-line bg-surface p-2.5 transition-colors hover:bg-subtle"
    >
      <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-subtle">
        <ListingImage src={listing.image ?? undefined} alt="" sizes="56px" />
      </span>
      <span className="min-w-0">
        <span className="line-clamp-1 block text-sm font-medium text-ink">{listing.title}</span>
        <span className="block text-sm font-semibold text-ink">{formatPrice(listing.price)}</span>
        <span className="flex items-center gap-1 text-xs text-muted">
          <MapPin className="size-3 shrink-0" />
          <span className="truncate">{listing.location}</span>
        </span>
      </span>
    </Link>
  );
}

export function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const nextId = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function send(text: string, history: Message[] = messages) {
    const content = text.trim();
    if (!content || loading) return;

    const userMessage: Message = { id: nextId.current++, role: 'user', content };
    const conversation = [...history.filter((message) => !message.failed), userMessage];
    setMessages([...history, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const data = await apiFetch<{ reply: string; listings: ListingCard[] }>('/concierge/chat', {
        method: 'POST',
        auth: false,
        body: {
          messages: conversation
            .slice(-12)
            .map(({ role, content: body }) => ({ role, content: body })),
        },
      });

      setMessages((current) => [
        ...current,
        { id: nextId.current++, role: 'assistant', content: data.reply, listings: data.listings },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: 'assistant',
          failed: true,
          content:
            error instanceof Error ? error.message : 'Something went wrong. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  }

  function retry() {
    const lastUser = [...messages].reverse().find((message) => message.role === 'user');
    if (!lastUser) return;
    const history = messages.slice(
      0,
      messages.findIndex((message) => message.id === lastUser.id),
    );
    void send(lastUser.content, history);
  }

  function reset() {
    setMessages([]);
    setInput('');
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            onClick={() => setOpen(true)}
            aria-label="Open Kova Concierge"
            className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-primary pr-5 pl-4 text-sm font-medium text-primary-fg shadow-[0_8px_30px_rgb(0_0_0/0.18)] transition-colors hover:bg-primary-hover sm:right-6 sm:bottom-6 print:hidden"
          >
            <span className="relative inline-flex">
              <Sparkles className="size-[18px]" />
              <span className="absolute -top-0.5 -right-0.5 size-2 animate-ping rounded-full bg-mark-dot" />
              <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-mark-dot" />
            </span>
            Ask Kova
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Kova Concierge"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-2 bottom-2 z-[65] flex h-[min(38rem,calc(100dvh-5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_60px_rgb(0_0_0/0.25)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[26rem] print:hidden"
          >
            <header className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Sparkles className="size-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">Kova Concierge</p>
                <p className="text-xs text-muted">Find listings and get answers</p>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  aria-label="Start a new chat"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-ink"
                >
                  <RotateCcw className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
              aria-live="polite"
            >
              <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-subtle px-4 py-3 text-sm leading-relaxed text-ink">
                {GREETING}
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      className="rounded-full border border-line px-3.5 py-2 text-left text-xs text-ink transition-colors hover:bg-subtle"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn('flex flex-col gap-2', message.role === 'user' && 'items-end')}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap',
                      message.role === 'user'
                        ? 'rounded-tr-md bg-primary text-primary-fg'
                        : message.failed
                          ? 'rounded-tl-md bg-danger-soft text-danger'
                          : 'rounded-tl-md bg-subtle text-ink',
                    )}
                  >
                    {message.content}
                    {message.failed && (
                      <button
                        type="button"
                        onClick={retry}
                        className="mt-2 block text-xs font-medium underline"
                      >
                        Try again
                      </button>
                    )}
                  </div>

                  {message.listings && message.listings.length > 0 && (
                    <div className="-mx-4 flex w-[calc(100%+2rem)] gap-2.5 overflow-x-auto px-4 pb-1">
                      {message.listings.map((listing) => (
                        <MiniCard
                          key={listing.id}
                          listing={listing}
                          onNavigate={() => setOpen(false)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="w-fit rounded-2xl rounded-tl-md bg-subtle px-3">
                  <TypingDots />
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="border-t border-line p-3">
              <div className="flex items-end gap-2 rounded-2xl border border-line bg-subtle p-1.5 focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/20">
                <label htmlFor="concierge-input" className="sr-only">
                  Message Kova Concierge
                </label>
                <textarea
                  id="concierge-input"
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  maxLength={1000}
                  autoFocus
                  placeholder="Ask about listings or how Kova works"
                  className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline-none!"
                />
                <button
                  type="submit"
                  disabled={loading || input.trim().length === 0}
                  aria-label="Send message"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg transition-colors hover:bg-primary-hover disabled:opacity-40"
                >
                  <ArrowUp className="size-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted">
                AI can make mistakes. Check listing details before you buy.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
