import { Router } from 'express';
import mongoose from 'mongoose';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

const router = Router();

router.get('/', (_request, response) => {
  const database = mongoose.connection.readyState === 1 ? 'connected' : 'not_connected';

  response.status(200).json({
    status: 'ok',
    service: 'ai-resume-analyzer-api',
    timestamp: new Date().toISOString(),
    services: {
      database,
      cloudinary: isCloudinaryConfigured ? 'configured' : 'not_configured',
    },
  });
});

export default router;
