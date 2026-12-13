import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectDatabase() {
  if (!config.mongoUri) {
    console.warn('MongoDB is not configured. Add MONGODB_URI to the project .env file.');
    return false;
  }

  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });
  console.info('Connected to MongoDB.');
  return true;
}
