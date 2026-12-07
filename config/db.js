import { MongoClient, ServerApiVersion } from "mongodb";

let db;
let connectPromise;

export const connectDB = async () => {
  if (db) return db;

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  if (!connectPromise) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    connectPromise = client
      .connect()
      .then(() => {
        db = client.db("pet-adoption");
        console.log("✅ Connected to MongoDB");
        return db;
      })
      .catch((err) => {
        connectPromise = null;
        console.error("❌ MongoDB connection failed:", err);
        throw err;
      });
  }

  return connectPromise;
};

export const getDB = () => {
  if (!db) throw new Error("DB not initialized");
  return db;
};
// db
