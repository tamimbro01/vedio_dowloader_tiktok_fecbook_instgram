import { execFile, spawn } from 'child_process';
import { promisify } from 'util';
import { config } from '../config/index.js';

const execFileAsync = promisify(execFile);

/**
 * Real extraction provider using yt-dlp
 */
export class YtDlpProvider {
  /**
   * Check if yt-dlp is available on the system
   */
  static async checkAvailability() {
    try {
      const { stdout } = await execFileAsync(config.ytdlpPath, ['--version'], { timeout: 5000 });
      return { available: true, version: stdout.trim() };
    } catch (err) {
      return { available: false, error: err.message };
    }
  }

  /**
   * Extract video metadata and format choices
   */
  static async extractInfo(url) {
    try {
      const args = [
        '--dump-single-json',
        '--no-playlist',
        '--no-warnings',
        '--socket-timeout', '15',
        '--geo-bypass',
        url,
      ];

      const { stdout } = await execFileAsync(config.ytdlpPath, args, {
        timeout: config.requestTimeoutMs,
        maxBuffer: 25 * 1024 * 1024,
      });

      const raw = JSON.parse(stdout);
      return this.normalizeMetadata(raw, url);
    } catch (err) {
      const stderr = err.stderr || err.message || '';
      console.error('[YtDlpProvider] Extraction error:', stderr);

      if (stderr.includes('Private video') || stderr.includes('login') || stderr.includes('This content is private')) {
        throw new Error('This content is private or requires an account to view. Only public videos can be processed.');
      }
      if (stderr.includes('Video unavailable') || stderr.includes('does not exist') || stderr.includes('404')) {
        throw new Error('Video not found. The post may have been deleted or the URL is incorrect.');
      }
      if (stderr.includes('Unsupported URL') || stderr.includes('no suitable extractor')) {
        throw new Error('The provided URL is not a recognized video post.');
      }
      if (err.killed || err.signal === 'SIGTERM') {
        throw new Error('Request timed out while connecting to the video provider. Please try again.');
      }

      throw new Error('Unable to extract video information from this link. Please check if the video is publicly accessible.');
    }
  }

  /**
   * Normalize raw yt-dlp metadata to clean standard format
   */
  static normalizeMetadata(data, originalUrl) {
    const rawFormats = data.formats || [];
    const validFormats = [];

    // Collect MP4 / progressive formats
    const videoFormats = rawFormats.filter((f) => {
      const hasVideo = f.vcodec && f.vcodec !== 'none';
      return hasVideo;
    });

    const seenQualities = new Set();

    videoFormats.sort((a, b) => {
      const resA = a.height || (a.resolution ? parseInt(a.resolution, 10) : 0) || 0;
      const resB = b.height || (b.resolution ? parseInt(b.resolution, 10) : 0) || 0;
      return resB - resA;
    });

    for (const f of videoFormats) {
      const height = f.height || (f.resolution ? parseInt(f.resolution, 10) : null);
      let qualityLabel = 'Standard';
      if (height) {
        if (height >= 1080) qualityLabel = `1080p Full HD (${height}p)`;
        else if (height >= 720) qualityLabel = `720p HD (${height}p)`;
        else if (height >= 480) qualityLabel = `480p (${height}p)`;
        else if (height >= 360) qualityLabel = `360p (${height}p)`;
        else qualityLabel = `${height}p`;
      } else if (f.format_note) {
        qualityLabel = f.format_note;
      }

      const key = `${qualityLabel}-${f.ext}`;
      if (!seenQualities.has(key) && seenQualities.size < 6) {
        seenQualities.add(key);

        validFormats.push({
          formatId: f.format_id,
          quality: qualityLabel,
          ext: f.ext === 'mhtml' ? 'mp4' : (f.ext || 'mp4'),
          resolution: f.resolution || (height ? `${height}p` : 'Adaptive'),
          filesize: f.filesize || f.filesize_approx || null,
          hasAudio: f.acodec && f.acodec !== 'none',
          directUrl: f.url || null,
          fps: f.fps || null,
        });
      }
    }

    // Direct progressive format with audio at the very top
    if (data.url) {
      validFormats.unshift({
        formatId: data.format_id || 'best',
        quality: 'Download HD MP4 (with Audio)',
        ext: data.ext || 'mp4',
        resolution: data.resolution || 'HD',
        filesize: data.filesize || data.filesize_approx || null,
        hasAudio: true,
        directUrl: data.url,
      });
    }

    // Audio-only option
    const audioFormat = rawFormats.find((f) => f.vcodec === 'none' && f.acodec && f.acodec !== 'none');
    if (audioFormat) {
      validFormats.push({
        formatId: audioFormat.format_id,
        quality: 'Audio Only (MP3/M4A)',
        ext: audioFormat.ext || 'm4a',
        resolution: 'Audio',
        filesize: audioFormat.filesize || audioFormat.filesize_approx || null,
        hasAudio: true,
        directUrl: audioFormat.url || null,
      });
    }

    return {
      id: data.id,
      title: data.title || 'Social Media Video',
      description: data.description ? data.description.slice(0, 200) : '',
      thumbnail: data.thumbnail || null,
      duration: data.duration || null,
      uploader: data.uploader || data.channel || data.creator || 'Creator',
      webpageUrl: originalUrl,
      formats: validFormats,
      sourceExtractor: data.extractor_key || 'DirectProvider',
    };
  }

  /**
   * Spawn a stream process for direct video download
   */
  static getDownloadStream(url, formatId) {
    const formatArg = formatId ? formatId : 'bestvideo+bestaudio/best';
    const args = [
      '-o', '-',
      '--no-playlist',
      '--no-warnings',
      '--socket-timeout', '20',
      '-f', formatArg,
      url,
    ];

    const child = spawn(config.ytdlpPath, args);
    return child;
  }
}
