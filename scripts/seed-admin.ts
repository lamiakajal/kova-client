/**
 * Creates the first administrator account, or promotes an existing account.
 *
 * Usage: npm run seed:admin
 * Reads ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD from .env.local.
 */
import { auth } from '../src/lib/auth';
import { db, mongoClient } from '../src/lib/mongodb';

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || 'Kova Admin';

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env.local');
  }

  const users = db.collection('users');
  const existing = await users.findOne({ email });

  if (!existing) {
    await auth.api.signUpEmail({ body: { name, email, password } });
    console.info(`Created account for ${email}`);
  }

  const result = await users.updateOne(
    { email },
    { $set: { role: 'admin', sellerStatus: null, isBanned: false, emailVerified: true } },
  );

  if (result.matchedCount === 0) {
    throw new Error('The account could not be found after creation');
  }

  console.info(`${email} is now an administrator`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => mongoClient.close());
