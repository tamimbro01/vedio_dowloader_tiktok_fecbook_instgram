import axios from 'axios';
import { validateAndParseUrl } from '../utils/urlParser.js';
import { VideoExtractorService } from '../services/videoExtractorService.js';
import { YtDlpProvider } from '../services/ytdlpProvider.js';

/**
 * Controller for metadata extraction and streaming downloads
 */
export class DownloadController {
  /**
   * POST /api/download/info
   */
  static async getInfo(req, res, next) {
    try {
      const { url, expectedPlatform } = req.body;

      // 1. Validate URL & detect platform
      const parsed = validateAndParseUrl(url);
      if (!parsed.valid) {
        return res.status(400).json({
          success: false,
          error: parsed.error,
        });
      }

      // Check if user is on a dedicated page and submitted a mismatching platform
      if (expectedPlatform && expectedPlatform !== parsed.platform) {
        return res.status(400).json({
          success: false,
          error: `This page is dedicated to ${expectedPlatform.toUpperCase()} videos, but you pasted a ${parsed.platform.toUpperCase()} URL. Please use the ${parsed.platform.toUpperCase()} downloader page or the homepage.`,
          detectedPlatform: parsed.platform,
        });
      }

      // 2. Extract information using real extraction engine
      const metadata = await VideoExtractorService.extract(parsed.normalizedUrl, parsed.platform);

      // 3. Format response for frontend
      return res.status(200).json({
        success: true,
        platform: parsed.platform,
        data: metadata,
      });
    } catch (err) {
      return next(err);
    }
  }

  /**
   * GET/POST /api/download/file
   * Streams video file with attachment headers so browser triggers Save dialog
   */
  static async streamFile(req, res, next) {
    try {
      const downloadUrl = req.method === 'POST' ? req.body.downloadUrl : req.query.downloadUrl;
      const originalUrl = req.method === 'POST' ? req.body.originalUrl : req.query.originalUrl;
      const formatId = req.method === 'POST' ? req.body.formatId : req.query.formatId;
      const filename = (req.method === 'POST' ? req.body.filename : req.query.filename) || 'video.mp4';
      const cleanFilename = filename.replace(/[/\\?%*:|"<>]/g, '_');

      // Set headers for download
      res.setHeader('Content-Disposition', `attachment; filename="${cleanFilename}"`);
      res.setHeader('Content-Type', cleanFilename.endsWith('.mp3') ? 'audio/mpeg' : 'video/mp4');

      // Scenario A: Direct CDN URL provided
      if (downloadUrl && /^https?:\/\//i.test(downloadUrl)) {
        try {
          const response = await axios({
            method: 'get',
            url: downloadUrl,
            responseType: 'stream',
            timeout: 60000,
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
              Referer: originalUrl || 'https://www.tiktok.com/',
            },
          });

          if (response.headers['content-length']) {
            res.setHeader('Content-Length', response.headers['content-length']);
          }

          response.data.pipe(res);

          req.on('close', () => {
            if (response.data && typeof response.data.destroy === 'function') {
              response.data.destroy();
            }
          });
          return;
        } catch (streamErr) {
          console.warn('[DownloadController] Direct stream failed, falling back to engine stream:', streamErr.message);
        }
      }

      // Scenario B: Fall back to yt-dlp binary streaming
      if (originalUrl) {
        const streamProcess = YtDlpProvider.getDownloadStream(originalUrl, formatId);

        streamProcess.stdout.pipe(res);

        streamProcess.stderr.on('data', (data) => {
          console.error('[yt-dlp stream stderr]:', data.toString());
        });

        streamProcess.on('error', (err) => {
          console.error('[yt-dlp stream error]:', err);
          if (!res.headersSent) {
            res.status(500).json({ success: false, error: 'Streaming process failed.' });
          }
        });

        req.on('close', () => {
          streamProcess.kill('SIGTERM');
        });
        return;
      }

      return res.status(400).json({
        success: false,
        error: 'Missing downloadUrl or originalUrl parameters.',
      });
    } catch (err) {
      return next(err);
    }
  }
}
