'use client';

import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useId, useState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';

export interface SuccessOptions {
  title: string;
  message: string;
  /** Label of the main button. Defaults to "Done". */
  ctaLabel?: string;
  /** When set, the main button links here. Otherwise it simply closes the modal. */
  href?: string;
}

type Listener = (options: SuccessOptions) => void;
const listeners = new Set<Listener>();

/** Opens the centred success confirmation from anywhere in the client code. */
export function showSuccess(options: SuccessOptions) {
  listeners.forEach((listener) => listener(options));
}

/** Mounted once in the app. Renders whichever confirmation `showSuccess` asks for. */
export function SuccessModalHost() {
  const [options, setOptions] = useState<SuccessOptions | null>(null);
  const titleId = useId();

  useEffect(() => {
    listeners.add(setOptions);
    return () => {
      listeners.delete(setOptions);
    };
  }, []);

  useEffect(() => {
    if (!options) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOptions(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [options]);

  const close = () => setOptions(null);

  return (
    <AnimatePresence>
      {options && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-sm rounded-3xl border border-line bg-surface p-8 text-center shadow-[0_20px_60px_rgb(0_0_0/0.25)]"
          >
            <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-success-soft text-success">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </span>
            <h2 id={titleId} className="mt-5 font-serif text-2xl tracking-tight text-ink">
              {options.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{options.message}</p>
            <div className="mt-7">
              {options.href ? (
                <Link
                  href={options.href}
                  onClick={close}
                  autoFocus
                  className={buttonVariants({ size: 'lg', className: 'w-full' })}
                >
                  {options.ctaLabel ?? 'Continue'}
                </Link>
              ) : (
                <Button size="lg" className="w-full" onClick={close} autoFocus>
                  {options.ctaLabel ?? 'Done'}
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
