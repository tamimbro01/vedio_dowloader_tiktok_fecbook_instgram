import { Router } from 'express';
import { YtDlpProvider } from '../services/ytdlpProvider.js';

const router = Router();

router.get('/health', async (req, res) => {
  const ytdlpStatus = await YtDlpProvider.checkAvailability();

  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    engine: {
      ytdlp: ytdlpStatus,
      platforms: ['facebook', 'tiktok', 'instagram'],
    },
  });
});

export default router;
