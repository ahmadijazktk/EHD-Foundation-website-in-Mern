import { MongoClient } from 'mongodb';

// One MongoClient is reused across requests (and across warm serverless invocations).
let clientPromise;

async function ensureIndexes(db) {
  await Promise.all([
    db.collection('submissions').createIndex({ code: 1 }, { unique: true }),
    db.collection('submissions').createIndex({ type: 1, createdAt: -1 }),
    db.collection('submissions').createIndex({ year: 1, month: 1 }),
    // Rate-limit hits expire on their own after 15 minutes.
    db.collection('rateHits').createIndex({ createdAt: 1 }, { expireAfterSeconds: 15 * 60 }),
    db.collection('rateHits').createIndex({ key: 1, createdAt: 1 }),
  ]);
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  const dbName = process.env.MONGODB_DB || 'ehd';
  if (!clientPromise) {
    clientPromise = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 10000 })
      .connect()
      .then(async (client) => {
        await ensureIndexes(client.db(dbName));
        return client;
      })
      .catch((err) => {
        clientPromise = undefined; // allow a retry on the next request
        throw err;
      });
  }
  const client = await clientPromise;
  return client.db(dbName);
}
