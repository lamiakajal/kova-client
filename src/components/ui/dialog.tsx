'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { useEffect, useId, useState, type ReactNode } from 'react';
import { Button } from './button';
import { Textarea } from './textarea';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  tone?: 'primary' | 'danger';
  /** Shows an optional note field, e.g. a reason for rejecting something. */
  withNote?: { label: string; placeholder?: string; required?: boolean };
  onConfirm: (note?: string) => Promise<void> | void;
  onClose: () => void;
}

/** Accessible confirmation modal for destructive or irreversible actions. */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  tone = 'primary',
  withNote,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, busy, onClose]);

  async function handleConfirm() {
    setBusy(true);
    try {
      await onConfirm(withNote ? note.trim() || undefined : undefined);
      setNote('');
    } finally {
      setBusy(false);
    }
  }

  const missingNote = Boolean(withNote?.required && note.trim().length === 0);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !busy && onClose()}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-[0_20px_60px_rgb(0_0_0/0.25)]"
          >
            <h2 id={titleId} className="text-lg font-semibold text-ink">
              {title}
            </h2>
            <div className="mt-2 text-sm text-muted">{description}</div>

            {withNote && (
              <div className="mt-5 space-y-2">
                <label htmlFor={`${titleId}-note`} className="text-sm font-medium text-ink">
                  {withNote.label}
                </label>
                <Textarea
                  id={`${titleId}-note`}
                  rows={3}
                  value={note}
                  maxLength={500}
                  placeholder={withNote.placeholder}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={onClose} disabled={busy}>
                Cancel
              </Button>
              <Button
                variant={tone === 'danger' ? 'danger' : 'primary'}
                onClick={handleConfirm}
                disabled={busy || missingNote}
              >
                {busy && <Loader2 className="animate-spin" />}
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
