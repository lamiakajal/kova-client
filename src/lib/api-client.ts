'use client';

import { authClient } from './auth-client';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';

let cachedToken: { value: string; expiresAt: number } | null = null;

function decodeExpiry(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
    return typeof payload.exp === 'number' ? payload.exp * 1000 : 0;
  } catch {
    return 0;
  }
}

/** Fetches a short-lived JWT for the signed-in user and reuses it until shortly before expiry. */
async function getAccessToken(): Promise<string | null> {
  if (cachedToken && cachedToken.expiresAt - Date.now() > 30_000) {
    return cachedToken.value;
  }

  const { data } = await authClient.token();
  if (!data?.token) return null;

  cachedToken = { value: data.token, expiresAt: decodeExpiry(data.token) };
  return data.token;
}

export function clearAccessToken() {
  cachedToken = null;
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface ApiOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  /** Skip the bearer token for public endpoints. */
  auth?: boolean;
}

/** Calls the Kova API, attaching the bearer token and normalising error responses. */
export async function apiFetch<T>(
  path: string,
  { body, auth = true, headers, ...init }: ApiOptions = {},
) {
  const requestHeaders = new Headers(headers);
  if (body !== undefined) requestHeaders.set('Content-Type', 'application/json');

  if (auth) {
    const token = await getAccessToken();
    if (token) requestHeaders.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.error?.message ?? 'Something went wrong. Please try again.',
      payload?.error?.code,
    );
  }

  return payload?.data as T;
}
