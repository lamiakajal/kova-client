import { MongoClient } from 'mongodb';

interface MongoGlobal {
  kovaMongoClient?: MongoClient;
  kovaMongoClosing?: boolean;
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
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
    retryWrites: true,
  });

  // If the topology is ever closed without us asking for it, reconnect instead of leaving
  // every later request failing with MongoTopologyClosedError.
  client.on('topologyClosed', () => {
    if (globalForMongo.kovaMongoClosing) return;
    client.connect().catch((error: unknown) => {
      console.error('[mongodb] reconnect failed', error);
    });
  });

  return client;
}

export const mongoClient = (globalForMongo.kovaMongoClient ??= createClient());

export const db = mongoClient.db(process.env.MONGODB_DB_NAME || 'kova');

/** Only for one-off scripts. The app itself must never close the shared client. */
export async function closeMongo() {
  globalForMongo.kovaMongoClosing = true;
  await mongoClient.close();
}
