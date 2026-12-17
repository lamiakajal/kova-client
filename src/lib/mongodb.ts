import { MongoClient } from 'mongodb';

const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }
  return new MongoClient(uri, { maxPoolSize: 10 });
}

/** Reuses one client across hot reloads and serverless invocations. */
export const mongoClient = globalForMongo.mongoClient ?? createClient();

if (process.env.NODE_ENV !== 'production') {
  globalForMongo.mongoClient = mongoClient;
}

export const db = mongoClient.db(process.env.MONGODB_DB_NAME || 'kova');
