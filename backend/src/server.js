import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/index.js';
import downloadRoutes from './routes/downloadRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Routes
app.use('/api', healthRoutes);
app.use('/api/download', downloadRoutes);

// Root information endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Social Media Video Downloader API',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      health: 'GET /api/health',
      info: 'POST /api/download/info',
      file: 'GET|POST /api/download/file',
    },
  });
});

// Central error handler
app.use(errorHandler);

// Start server
app.listen(config.port, () => {
  console.log(`[Server] Social Video Downloader API running on http://localhost:${config.port}`);
  console.log(`[Server] Environment: ${config.nodeEnv}`);
});
