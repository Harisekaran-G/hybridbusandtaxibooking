import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/busBookingDB';

let embeddedMongoInstance: { stop: () => Promise<boolean> } | null = null;

function getLocalMongoPort(uri: string): number | null {
  try {
    const parsed = new URL(uri);
    if (parsed.protocol !== 'mongodb:') return null;
    if (parsed.hostname !== '127.0.0.1' && parsed.hostname !== 'localhost') return null;
    return parsed.port ? parseInt(parsed.port, 10) : 27017;
  } catch {
    return null;
  }
}

async function startEmbeddedMongo(port: number): Promise<void> {
  if (embeddedMongoInstance) return;

  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const dbPath = path.resolve(__dirname, '../../db_data');
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(dbPath, { recursive: true });
  }

  console.log(`🚀 Starting embedded portable MongoDB on port ${port}...`);
  const mongod = await MongoMemoryServer.create({
    instance: {
      port,
      dbPath,
      storageEngine: 'wiredTiger',
    },
  });
  embeddedMongoInstance = mongod;

  const stopEmbedded = async () => {
    if (embeddedMongoInstance) {
      const instance = embeddedMongoInstance;
      embeddedMongoInstance = null;
      await instance.stop();
    }
  };

  process.once('SIGINT', async () => {
    await stopEmbedded();
    process.exit(0);
  });
  process.once('SIGTERM', async () => {
    await stopEmbedded();
    process.exit(0);
  });
}

export const connectDatabase = async (): Promise<void> => {
  const localPort = getLocalMongoPort(MONGODB_URI);

  try {
    await mongoose.connect(
      MONGODB_URI,
      localPort ? { serverSelectionTimeoutMS: 3000 } : undefined
    );
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    if (localPort) {
      try {
        await startEmbeddedMongo(localPort);
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Embedded portable MongoDB connected successfully');
        return;
      } catch (embeddedError) {
        console.error('❌ Embedded MongoDB startup error:', embeddedError);
      }
    }

    console.error('❌ MongoDB connection error:', error);
    console.warn('⚠️  Server will continue without MongoDB. Some features may not work.');
    console.warn('⚠️  Make sure MongoDB is running and try again.');
    // Don't exit - allow server to start without MongoDB
    // Routes that don't require MongoDB (login, getRoutes, getTaxiOptions) will still work
  }
};

export default connectDatabase;
