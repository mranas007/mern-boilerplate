import express from 'express';
import authRoutes from '../routers/authRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);

// health check
router.get('/health', (req, res) => res.json({ status: 'ok' }));

export default router;
