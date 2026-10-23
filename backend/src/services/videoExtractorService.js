import { YtDlpProvider } from './ytdlpProvider.js';
import { TikTokProvider } from './tiktokProvider.js';

/**
 * Unified Video Extractor Service
 * Orchestrates platform-specific adapters and the core engine
 */
export class VideoExtractorService {
  /**
   * Extract video info based on platform and URL
   */
  static async extract(url, platform) {
    if (platform === 'tiktok') {
      // 1. Try TikTok dedicated provider first (provides clean No-Watermark MP4 directly)
      const tiktokData = await TikTokProvider.extract(url);
      if (tiktokData && tiktokData.formats && tiktokData.formats.length > 0) {
        return tiktokData;
      }
    }

    // 2. Primary extraction via yt-dlp engine
    const info = await YtDlpProvider.extractInfo(url);
    return info;
  }
}
