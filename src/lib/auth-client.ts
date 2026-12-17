'use client';

import { inferAdditionalFields, jwtClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import type { Auth } from './auth';

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  plugins: [inferAdditionalFields<Auth>(), jwtClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
