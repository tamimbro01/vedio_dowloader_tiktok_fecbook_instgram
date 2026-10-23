import axios from 'axios';

/**
 * Dedicated TikTok fallback and no-watermark provider
 */
export class TikTokProvider {
  static async extract(url) {
    try {
      const response = await axios.post(
        'https://www.tikwm.com/api/',
        new URLSearchParams({
          url: url,
          count: '12',
          cursor: '0',
          web: '1',
          hd: '1',
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
          timeout: 15000,
        }
      );

      const resData = response.data;
      if (!resData || resData.code !== 0 || !resData.data) {
        return null;
      }

      const data = resData.data;
      const formats = [];

      // No-watermark HD
      if (data.hdplay) {
        formats.push({
          formatId: 'tikwm-hd',
          quality: 'HD Without Watermark',
          ext: 'mp4',
          resolution: '1080p HD',
          filesize: data.hd_size || null,
          hasAudio: true,
          directUrl: data.hdplay.startsWith('http') ? data.hdplay : `https://www.tikwm.com${data.hdplay}`,
        });
      }

      // No-watermark Standard
      if (data.play) {
        formats.push({
          formatId: 'tikwm-nowm',
          quality: 'Standard (Without Watermark)',
          ext: 'mp4',
          resolution: '720p',
          filesize: data.size || null,
          hasAudio: true,
          directUrl: data.play.startsWith('http') ? data.play : `https://www.tikwm.com${data.play}`,
        });
      }

      // Watermark standard
      if (data.wmplay) {
        formats.push({
          formatId: 'tikwm-wm',
          quality: 'With Watermark',
          ext: 'mp4',
          resolution: 'Standard',
          filesize: data.wm_size || null,
          hasAudio: true,
          directUrl: data.wmplay.startsWith('http') ? data.wmplay : `https://www.tikwm.com${data.wmplay}`,
        });
      }

      // Audio only
      if (data.music) {
        formats.push({
          formatId: 'tikwm-music',
          quality: 'Original Audio (MP3)',
          ext: 'mp3',
          resolution: 'Audio',
          filesize: null,
          hasAudio: true,
          directUrl: data.music.startsWith('http') ? data.music : `https://www.tikwm.com${data.music}`,
        });
      }

      return {
        id: data.id,
        title: data.title || 'TikTok Video',
        description: data.title || '',
        thumbnail: data.cover ? (data.cover.startsWith('http') ? data.cover : `https://www.tikwm.com${data.cover}`) : null,
        duration: data.duration || null,
        uploader: (data.author && (data.author.nickname || data.author.unique_id)) || 'TikTok Creator',
        webpageUrl: url,
        formats: formats,
        sourceExtractor: 'TikTokDirect',
      };
    } catch (err) {
      console.warn('[TikTokProvider] TikWM fallback request failed:', err.message);
      return null;
    }
  }
}
