import { toast } from 'sonner';

interface NotifyOptions {
  description?: string;
  duration?: number;
}

/** Thin wrapper so every toast in the app shares the same API and defaults. */
export const notify = {
  success: (message: string, options?: NotifyOptions) => toast.success(message, options),
  error: (message: string, options?: NotifyOptions) => toast.error(message, options),
  warning: (message: string, options?: NotifyOptions) => toast.warning(message, options),
  info: (message: string, options?: NotifyOptions) => toast.info(message, options),
  loading: (message: string, options?: NotifyOptions) => toast.loading(message, options),
  dismiss: (id?: string | number) => toast.dismiss(id),
  /** Resolves a toast from a pending promise, e.g. while submitting a form. */
  promise: <T>(
    promise: Promise<T>,
    messages: { loading: string; success: string; error: string },
  ) => toast.promise(promise, messages),
};
