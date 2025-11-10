import mongoose from 'mongoose';
import logger from '../utils/logger.js';

/**
 * Connect to MongoDB using mongoose.
 * @param {string} mongoUri
 */
const connectDB = async (mongoUri) => {
  const uri = mongoUri || process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI not provided in env');
  }

  try {
    await mongoose.connect(uri, {
      // recommended mongoose options can be added if needed
    });
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error('MongoDB connection error', err);
    throw err;
  }
};

export default connectDB;
