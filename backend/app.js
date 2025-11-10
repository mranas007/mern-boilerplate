import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';

import routes from './src/routes/index.js';
import { errorHandler } from './src/middlewares/errorHandler.js';
import logger from './src/utils/logger.js';

const app = express();
dotenv.config({ silent: true });

// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

// HTTP request logger
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev', {
  stream: { write: (msg) => logger.info(msg.trim()) },
}));

// API routes
app.use('/api', routes);

// Error handler (should be last middleware)
app.use(errorHandler);

export default app;