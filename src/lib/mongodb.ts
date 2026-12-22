import { attachDatabasePool } from '@vercel/functions';
import { MongoClient } from 'mongodb';

interface MongoGlobal {
  kovaMongoClient?: MongoClient;
  kovaMongoClosing?: boolean;
  kovaMongoReconnecting?: boolean;
}

// One client per server instance, kept on globalThis in every environment so that hot reloads,
// separate route bundles and repeated serverless invocations all share the same connection pool.
const globalForMongo = globalThis as unknown as MongoGlobal;

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    minPoolSize: 0,
    // Short idle time: sockets left open while a function is suspended go stale.
    maxIdleTimeMS: 5_000,
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
    retryWrites: true,
  });

  // If the topology is ever closed without us asking for it, reconnect instead of leaving
  // every later request failing with MongoTopologyClosedError.
  client.on('topologyClosed', () => {
    if (globalForMongo.kovaMongoClosing || globalForMongo.kovaMongoReconnecting) return;
    globalForMongo.kovaMongoReconnecting = true;
    client
      .connect()
      .catch((error: unknown) => {
        console.error('[mongodb] reconnect failed', error);
      })
      .finally(() => {
        globalForMongo.kovaMongoReconnecting = false;
      });
  });

  // On Vercel, closes idle connections before the function is suspended (no-op elsewhere).
  attachDatabasePool(client);

  return client;
}

export const mongoClient = (globalForMongo.kovaMongoClient ??= createClient());

export const db = mongoClient.db(process.env.MONGODB_DB_NAME || 'kova');

/** Only for one-off scripts. The app itself must never close the shared client. */
export async function closeMongo() {
  globalForMongo.kovaMongoClosing = true;
  await mongoClient.close();
}
