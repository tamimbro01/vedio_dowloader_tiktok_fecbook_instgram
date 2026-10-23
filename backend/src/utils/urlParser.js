/**
 * URL validation and platform detection
 */

const ALLOWED_PLATFORMS = {
  FACEBOOK: 'facebook',
  TIKTOK: 'tiktok',
  INSTAGRAM: 'instagram',
};

const PLATFORM_PATTERNS = {
  [ALLOWED_PLATFORMS.FACEBOOK]: [
    /^(?:https?:\/\/)?(?:www\.|m\.|web\.)?(?:facebook\.com|fb\.watch|fb\.gg)\/.+/i,
  ],
  [ALLOWED_PLATFORMS.TIKTOK]: [
    /^(?:https?:\/\/)?(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\/.+/i,
  ],
  [ALLOWED_PLATFORMS.INSTAGRAM]: [
    /^(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:p|reel|reels|tv|stories)\/[a-zA-Z0-9_-]+/i,
    /^(?:https?:\/\/)?(?:www\.)?instagram\.com\/share\/[a-zA-Z0-9_-]+/i,
  ],
};

const ALLOWED_HOSTS = [
  'facebook.com',
  'www.facebook.com',
  'm.facebook.com',
  'web.facebook.com',
  'fb.watch',
  'fb.gg',
  'tiktok.com',
  'www.tiktok.com',
  'm.tiktok.com',
  'vm.tiktok.com',
  'vt.tiktok.com',
  'instagram.com',
  'www.instagram.com',
];

/**
 * Validate URL string and prevent SSRF
 */
export function validateAndParseUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { valid: false, error: 'Please enter a valid URL.' };
  }

  const trimmed = rawUrl.trim();
  let parsedUrl;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    parsedUrl = new URL(withProtocol);
  } catch {
    return { valid: false, error: 'Malformed URL format. Please check the link and try again.' };
  }

  // Only allow http / https
  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    return { valid: false, error: 'Only HTTP and HTTPS protocols are allowed.' };
  }

  // Prevent local/internal IP or localhost SSRF
  const hostname = parsedUrl.hostname.toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname === '::1' ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    /^192\.168\./.test(hostname) ||
    /^10\./.test(hostname) ||
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(hostname)
  ) {
    return { valid: false, error: 'Internal and local network URLs are prohibited.' };
  }

  // Check if hostname matches any allowed host or ends with an allowed domain
  const isAllowedHost = ALLOWED_HOSTS.some(
    (allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`)
  );

  if (!isAllowedHost) {
    return {
      valid: false,
      error: 'Unsupported platform. Only Facebook, TikTok, and Instagram URLs are supported.',
    };
  }

  // Identify specific platform
  let detectedPlatform = null;
  const fullUrl = parsedUrl.toString();

  for (const [platform, patterns] of Object.entries(PLATFORM_PATTERNS)) {
    if (patterns.some((pattern) => pattern.test(fullUrl))) {
      detectedPlatform = platform;
      break;
    }
  }

  if (!detectedPlatform) {
    if (hostname.includes('facebook') || hostname.includes('fb.')) {
      detectedPlatform = ALLOWED_PLATFORMS.FACEBOOK;
    } else if (hostname.includes('tiktok')) {
      detectedPlatform = ALLOWED_PLATFORMS.TIKTOK;
    } else if (hostname.includes('instagram')) {
      detectedPlatform = ALLOWED_PLATFORMS.INSTAGRAM;
    } else {
      return {
        valid: false,
        error: 'Could not recognize a supported Facebook, TikTok, or Instagram video URL format.',
      };
    }
  }

  return {
    valid: true,
    platform: detectedPlatform,
    normalizedUrl: fullUrl,
    hostname,
  };
}
