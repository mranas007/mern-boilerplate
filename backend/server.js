import app from './app.js';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './src/config/database.js';
import logger from './src/utils/logger.js';

dotenv.config({ silent: true });

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    // Connect to DB
    await connectDB(process.env.MONGO_URI);

    const server = app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = async () => {
      logger.info('Shutting down server...');
      server.close(() => {
        mongoose.connection.close(false, () => {
          logger.info('Mongo connection closed.');
          process.exit(0);
        });
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
}

start();