import { Router } from 'express';
import { DownloadController } from '../controllers/downloadController.js';
import { apiRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Information endpoint
router.post('/info', apiRateLimiter, DownloadController.getInfo);

// Streaming download endpoints (supports both POST and GET)
router.post('/file', DownloadController.streamFile);
router.get('/file', DownloadController.streamFile);

export default router;
