import { attachDatabasePool } from '@vercel/functions';
import { MongoClient, type Db } from 'mongodb';

interface MongoGlobal {
  kovaMongoClient?: MongoClient;
  kovaMongoClosing?: boolean;
}

const globalForMongo = globalThis as unknown as MongoGlobal;
const dbName = () => process.env.MONGODB_DB_NAME || 'kova';

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    minPoolSize: 0,
    maxIdleTimeMS: 30_000,
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
    retryWrites: true,
  });

  // A closed client cannot be trusted again. Drop it so the next call builds a fresh one.
  client.on('topologyClosed', () => {
    if (globalForMongo.kovaMongoClient === client) globalForMongo.kovaMongoClient = undefined;
  });

  // On Vercel, keeps the function alive until idle connections are released (no-op elsewhere).
  attachDatabasePool(client);
  return client;
}

/** The shared client for this server instance, created on first use and replaced if it dies. */
function getClient(): MongoClient {
  return (globalForMongo.kovaMongoClient ??= createClient());
}

/**
 * Better Auth keeps whatever `db` and `client` it receives at start-up. These proxies forward
 * every call to the current client, so a replaced client is picked up automatically.
 */
function forward<T extends object>(resolve: () => T): T {
  return new Proxy({} as T, {
    get(_target, property) {
      const target = resolve();
      const value = Reflect.get(target, property, target);
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
}

export const mongoClient = forward<MongoClient>(getClient);
export const db = forward<Db>(() => getClient().db(dbName()));

const TRANSIENT_NAMES = new Set([
  'MongoTopologyClosedError',
  'MongoServerSelectionError',
  'MongoNetworkError',
  'MongoNetworkTimeoutError',
]);

export function isTransientDbError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const { name, code, message, body } = error as {
    name?: string;
    code?: string;
    message?: string;
    body?: { code?: string };
  };
  return (
    (name !== undefined && TRANSIENT_NAMES.has(name)) ||
    message?.includes('Topology is closed') === true ||
    // Better Auth hides the database error behind this code.
    code === 'FAILED_TO_GET_SESSION' ||
    body?.code === 'FAILED_TO_GET_SESSION'
  );
}

/** Runs a server-side auth call once more if the database connection was dropped in between. */
export async function withDbRetry<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (!isTransientDbError(error)) throw error;
    await new Promise((resolve) => setTimeout(resolve, 250));
    return operation();
  }
}

/** Only for one-off scripts. The app itself must never close the shared client. */
export async function closeMongo() {
  globalForMongo.kovaMongoClosing = true;
  const client = globalForMongo.kovaMongoClient;
  globalForMongo.kovaMongoClient = undefined;
  await client?.close();
}
