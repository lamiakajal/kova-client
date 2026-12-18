'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Bell, CheckCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch } from '@/lib/api-client';
import { formatDate } from '@/lib/format';
import type { AppNotification } from '@/lib/types';
import { cn } from '@/lib/utils';

interface NotificationsResponse {
  items: AppNotification[];
  unreadCount: number;
}

const POLL_INTERVAL = 60_000;

export function NotificationBell() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<NotificationsResponse>({ items: [], unreadCount: 0 });

  const load = useCallback(async () => {
    try {
      setData(await apiFetch<NotificationsResponse>('/notifications?limit=10'));
    } catch {
      // Notifications are non-critical; stay quiet if the API is unreachable.
    }
  }, []);

  useEffect(() => {
    const first = window.setTimeout(() => void load(), 0);
    const timer = window.setInterval(() => void load(), POLL_INTERVAL);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  async function openNotification(item: AppNotification) {
    setOpen(false);
    if (!item.isRead) {
      setData((current) => ({
        unreadCount: Math.max(current.unreadCount - 1, 0),
        items: current.items.map((entry) =>
          entry.id === item.id ? { ...entry, isRead: true } : entry,
        ),
      }));
      void apiFetch(`/notifications/${item.id}/read`, { method: 'PATCH' }).catch(() => undefined);
    }
    if (item.link) router.push(item.link);
  }

  async function markAllRead() {
    setData((current) => ({
      unreadCount: 0,
      items: current.items.map((entry) => ({ ...entry, isRead: true })),
    }));
    await apiFetch('/notifications/read-all', { method: 'PATCH' }).catch(() => undefined);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={`Notifications${data.unreadCount ? `, ${data.unreadCount} unread` : ''}`}
        aria-expanded={open}
        onClick={() => {
          setOpen((value) => !value);
          void load();
        }}
        className="relative inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-subtle"
      >
        <Bell className="size-[18px]" />
        {data.unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-verified px-1 text-[10px] leading-4 font-semibold text-white">
            {data.unreadCount > 9 ? '9+' : data.unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-x-4 top-[4.5rem] z-50 origin-top rounded-2xl border border-line bg-surface shadow-[0_12px_40px_rgb(0_0_0/0.12)] sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:mt-3 sm:w-96 dark:shadow-[0_12px_40px_rgb(0_0_0/0.5)]"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-sm font-semibold text-ink">Notifications</p>
              {data.unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => void markAllRead()}
                  className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
                >
                  <CheckCheck className="size-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            <ul className="max-h-96 overflow-y-auto">
              {data.items.length === 0 ? (
                <li className="px-4 py-10 text-center text-sm text-muted">
                  You are all caught up.
                </li>
              ) : (
                data.items.map((item) => (
                  <li key={item.id} className="border-b border-line last:border-b-0">
                    <button
                      type="button"
                      onClick={() => void openNotification(item)}
                      className="flex w-full gap-3 px-4 py-3.5 text-left transition-colors hover:bg-subtle"
                    >
                      <span
                        className={cn(
                          'mt-1.5 size-2 shrink-0 rounded-full',
                          item.isRead ? 'bg-transparent' : 'bg-verified',
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink">{item.title}</span>
                        <span className="mt-0.5 line-clamp-2 block text-xs text-muted">
                          {item.message}
                        </span>
                        <span className="mt-1 block text-[11px] text-muted">
                          {formatDate(item.createdAt)}
                        </span>
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
