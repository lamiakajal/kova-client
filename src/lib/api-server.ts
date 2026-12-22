import { headers } from 'next/headers';
import { ApiError } from './api-error';
import { auth } from './auth';
import { withDbRetry } from './mongodb';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';

/**
 * Authenticated GET from a server component. Exchanges the session cookie for a
 * short-lived JWT and calls the Kova API on behalf of the signed-in account.
 */
export async function serverApiGet<T>(path: string): Promise<T> {
  const requestHeaders = await headers();
  const { token } = await withDbRetry(() => auth.api.getToken({ headers: requestHeaders }));

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
  } catch {
    throw new ApiError(503, 'The marketplace is temporarily unavailable.');
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.error?.message ?? 'Something went wrong. Please try again.',
      payload?.error?.code,
    );
  }

  return payload.data as T;
}
