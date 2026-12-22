'use client';

import { AlertTriangle, CheckCircle2, Info, Loader2, XCircle } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { SuccessModalHost } from './success-modal';

const iconClass = 'size-[18px]';

export function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <>
      <Sonner
        theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        position="top-right"
        gap={12}
        offset={{ top: 80, right: 20 }}
        mobileOffset={{ top: 72, left: 16, right: 16 }}
        closeButton
        icons={{
          success: <CheckCircle2 className={`${iconClass} text-success`} />,
          error: <XCircle className={`${iconClass} text-danger`} />,
          warning: <AlertTriangle className={`${iconClass} text-pending`} />,
          info: <Info className={`${iconClass} text-verified`} />,
          loading: <Loader2 className={`${iconClass} animate-spin text-muted`} />,
        }}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              'group relative flex w-full items-start gap-3 rounded-2xl border border-line bg-surface p-4 pr-10 text-ink shadow-[0_8px_30px_rgb(0_0_0/0.08)] dark:shadow-[0_8px_30px_rgb(0_0_0/0.45)]',
            icon: 'mt-0.5 shrink-0',
            content: 'flex flex-col gap-0.5',
            title: 'text-sm font-semibold leading-snug',
            description: 'text-sm leading-snug text-muted',
            closeButton:
              '!left-auto !right-3 !top-3 !size-6 !translate-x-0 !translate-y-0 !rounded-full !border !border-line !bg-surface !text-muted hover:!bg-subtle hover:!text-ink',
            actionButton:
              'ml-auto shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-fg hover:bg-primary-hover',
            cancelButton:
              'shrink-0 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-subtle',
          },
        }}
        {...props}
      />
      <SuccessModalHost />
    </>
  );
}
