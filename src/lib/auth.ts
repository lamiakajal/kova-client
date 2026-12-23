import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { nextCookies } from 'better-auth/next-js';
import { ObjectId } from 'mongodb';
import { jwt } from 'better-auth/plugins';
import { db, mongoClient } from './mongodb';
import { getPasswordError } from './validators/auth';

const baseURL =
  process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client: mongoClient }),
  trustedOrigins: [baseURL],

  // Google sign-in is only switched on when its credentials are set.
  socialProviders:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : undefined,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
  },

  user: {
    modelName: 'users',
    additionalFields: {
      // Server-controlled fields: clients can never set these directly.
      role: { type: 'string', required: false, defaultValue: 'user', input: false },
      sellerStatus: { type: 'string', required: false, input: false },
      isBanned: { type: 'boolean', required: false, defaultValue: false, input: false },
      wishlist: { type: 'string[]', required: false, input: false },

      // Profile fields editable by the account owner.
      phone: { type: 'string', required: false },
      address: { type: 'string', required: false },
      businessName: { type: 'string', required: false },
      businessDescription: { type: 'string', required: false },

      // Registration intent: translated into role and sellerStatus below.
      accountType: { type: 'string', required: false },
    },
  },

  session: {
    modelName: 'sessions',
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  account: { modelName: 'accounts' },
  verification: { modelName: 'verifications' },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const body = ctx.body as { password?: string; newPassword?: string } | undefined;
      const candidate =
        ctx.path === '/sign-up/email'
          ? body?.password
          : ctx.path === '/change-password' || ctx.path === '/reset-password'
            ? body?.newPassword
            : undefined;

      if (candidate !== undefined) {
        const message = getPasswordError(candidate);
        if (message) throw new APIError('BAD_REQUEST', { message });
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const wantsToSell = user.accountType === 'sell';
          return {
            data: {
              ...user,
              // Only `user` and `seller` can be created through sign-up. Admins are seeded.
              role: wantsToSell ? 'seller' : 'user',
              sellerStatus: wantsToSell ? 'pending' : null,
              isBanned: false,
              wishlist: [],
            },
          };
        },
        after: async (user) => {
          // Sellers who sign up directly enter the same review queue as upgrade requests.
          if (user.accountType !== 'sell') return;
          await db.collection('sellerApplications').insertOne({
            userId: new ObjectId(user.id),
            businessName: user.businessName ?? '',
            businessDescription: user.businessDescription ?? '',
            nidOrDocument: null,
            source: 'registration',
            status: 'pending',
            reviewedBy: null,
            reviewedAt: null,
            note: null,
            createdAt: new Date(),
          });
        },
      },
    },
    session: {
      create: {
        before: async (session, ctx) => {
          const account = await ctx?.context.internalAdapter.findUserById(session.userId);
          if ((account as { isBanned?: boolean } | null)?.isBanned) {
            throw new APIError('FORBIDDEN', { message: 'This account has been suspended' });
          }
        },
      },
    },
  },

  plugins: [
    jwt({
      jwt: {
        issuer: baseURL,
        audience: baseURL,
        expirationTime: '15m',
        // Keep the token small: the API reloads the account from the database anyway.
        definePayload: ({ user }) => ({ email: user.email }),
      },
    }),
    // Must stay last so cookies set in server actions are applied.
    nextCookies(),
  ],
});

export type Auth = typeof auth;
