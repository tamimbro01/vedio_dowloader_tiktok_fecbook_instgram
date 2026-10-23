import React, { useState, useEffect } from 'react';
import {
  Search,
  Clipboard,
  X,
  Loader2,
  AlertCircle,
  Download,
  Film,
  CheckCircle2,
  Clock,
  User,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { fetchVideoInfo, triggerDownload } from '../services/api';

/**
 * Format seconds into mm:ss or hh:mm:ss
 */
function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return null;
  const s = Math.floor(seconds);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Format bytes to readable size (MB / KB)
 */
function formatFileSize(bytes) {
  if (!bytes || isNaN(bytes)) return null;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function SharedDownloader({
  platformContext = null, // 'facebook' | 'tiktok' | 'instagram' | null
  placeholderText = 'Paste video link here (Facebook, TikTok, Instagram)...',
  title = 'Download Videos. Simply.',
  subtitle = 'High-speed social video downloader with multi-quality MP4 support. No registration needed.',
}) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [detectedPlatform, setDetectedPlatform] = useState(platformContext);
  const [downloadingFormatId, setDownloadingFormatId] = useState(null);
  const [downloadSuccessToast, setDownloadSuccessToast] = useState(false);

  // Client-side quick platform detection as user types
  useEffect(() => {
    if (!url) {
      setDetectedPlatform(platformContext);
      return;
    }
    const lower = url.toLowerCase();
    if (lower.includes('facebook.com') || lower.includes('fb.watch') || lower.includes('fb.gg')) {
      setDetectedPlatform('facebook');
    } else if (lower.includes('tiktok.com')) {
      setDetectedPlatform('tiktok');
    } else if (lower.includes('instagram.com')) {
      setDetectedPlatform('instagram');
    } else {
      setDetectedPlatform(platformContext);
    }
  }, [url, platformContext]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        setError(null);
      }
    } catch {
      // Clipboard permission might be blocked by browser
      const input = document.getElementById('video-url-input');
      if (input) input.focus();
    }
  };

  const handleClear = () => {
    setUrl('');
    setResult(null);
    setError(null);
    setDetectedPlatform(platformContext);
    setDownloadSuccessToast(false);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const cleanUrl = url.trim();

    if (!cleanUrl) {
      setError('Please paste or enter a valid video link.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setDownloadSuccessToast(false);

    try {
      const res = await fetchVideoInfo(cleanUrl, platformContext);
      setResult(res.data);
      if (res.platform) setDetectedPlatform(res.platform);
    } catch (err) {
      setError(err.message || 'Could not fetch video information. Please verify the URL.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (format) => {
    if (!result) return;
    setDownloadingFormatId(format.formatId);

    const safeTitle = (result.title || 'video')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 50);
    const filename = `${safeTitle}_${format.quality.replace(/[^a-zA-Z0-9]/g, '_')}.${format.ext || 'mp4'}`;

    try {
      triggerDownload(format.directUrl, filename, result.webpageUrl, format.formatId);
      setDownloadSuccessToast(true);
      setTimeout(() => setDownloadSuccessToast(false), 5000);
    } catch (err) {
      console.error('Download trigger error:', err);
      setError('Failed to trigger file download. Please try another quality option.');
    } finally {
      setTimeout(() => {
        setDownloadingFormatId(null);
      }, 1500);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Title & Subtitle */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17211B] tracking-tight leading-tight">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#647067] max-w-xl mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Main Input Form Card */}
      <div className="card-glass rounded-2xl p-3 sm:p-4 shadow-xl border border-[#E5EDE7] transition-all">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-center">
          <div className="relative w-full flex items-center">
            <div className="absolute left-3.5 text-[#647067] pointer-events-none">
              <Search className="w-5 h-5 text-[#16A34A]" />
            </div>

            <input
              id="video-url-input"
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder={placeholderText}
              disabled={loading}
              className="w-full pl-11 pr-24 py-3.5 rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] text-[#17211B] placeholder-[#9CA3AF] text-sm sm:text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:border-transparent transition-all"
            />

            {/* In-input quick actions: Paste & Clear */}
            <div className="absolute right-2 flex items-center gap-1">
              {url ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 rounded-lg text-[#647067] hover:bg-neutral-200/60 hover:text-[#17211B] transition-colors"
                  title="Clear input"
                  aria-label="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePaste}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E5EDE7] text-[#166534] hover:bg-[#F0FDF4] shadow-sm transition-all"
                  title="Paste from clipboard"
                  aria-label="Paste from clipboard"
                >
                  <Clipboard className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Paste</span>
                </button>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#15803D] hover:from-[#15803D] hover:to-[#166534] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#16A34A]/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2 min-w-[140px] shrink-0 active:scale-95 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5 stroke-[2.5]" />
                <span>Download</span>
              </>
            )}
          </button>
        </form>

        {/* Platform Indicator */}
        {detectedPlatform && (
          <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#647067]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              <span>Target Platform:</span>
              <span className="font-semibold capitalize text-[#166534] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#DCFCE7]">
                {detectedPlatform}
              </span>
            </div>
            {!platformContext && (
              <span className="hidden sm:inline text-neutral-400">Supported: Facebook • TikTok • Instagram</span>
            )}
          </div>
        )}
      </div>

      {/* Error Alert Box */}
      {error && (
        <div className="mt-5 p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-3 text-sm text-[#991B1B] animate-in fade-in duration-200">
          <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-[#DC2626]">Error Processing Video</p>
            <p className="mt-0.5 text-[#7F1D1D]">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-[#991B1B] hover:text-[#DC2626] p-1"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="mt-6 card-glass rounded-2xl p-6 border border-[#E5EDE7] animate-pulse space-y-4">
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="w-full sm:w-48 h-36 bg-neutral-200 rounded-xl"></div>
            <div className="flex-1 space-y-3">
              <div className="h-6 bg-neutral-200 rounded w-3/4"></div>
              <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
              <div className="h-4 bg-neutral-200 rounded w-1/3"></div>
              <div className="pt-2 flex gap-2">
                <div className="h-10 bg-neutral-200 rounded w-32"></div>
                <div className="h-10 bg-neutral-200 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification on download started */}
      {downloadSuccessToast && (
        <div className="mt-4 p-3.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-center gap-2.5 text-sm text-[#166534] shadow-sm animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
          <span>Download started! Check your browser's download folder.</span>
        </div>
      )}

      {/* Result Card */}
      {result && !loading && (
        <div className="mt-6 card-glass rounded-2xl p-5 sm:p-6 border border-[#BBF7D0] shadow-xl animate-in fade-in duration-300">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5EDE7] mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#16A34A]" />
              <h3 className="text-base font-bold text-[#17211B]">Video Ready for Download</h3>
            </div>
            <button
              onClick={handleClear}
              className="text-xs font-semibold text-[#647067] hover:text-[#DC2626] flex items-center gap-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Result</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Thumbnail Preview */}
            <div className="relative w-full md:w-56 shrink-0 aspect-video md:aspect-[4/3] bg-neutral-900 rounded-xl overflow-hidden shadow-inner group">
              {result.thumbnail ? (
                <img
                  src={result.thumbnail}
                  alt={result.title || 'Video preview'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400">
                  <Film className="w-10 h-10 stroke-1" />
                  <span className="text-xs mt-1">Preview</span>
                </div>
              )}
              {result.duration && (
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono flex items-center gap-1 backdrop-blur-sm">
                  <Clock className="w-3 h-3 text-[#16A34A]" />
                  {formatDuration(result.duration)}
                </span>
              )}
            </div>

            {/* Video Details & Formats */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-bold text-[#17211B] line-clamp-2 leading-snug">
                  {result.title || 'Social Media Video'}
                </h4>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#647067]">
                  {result.uploader && (
                    <span className="flex items-center gap-1 bg-neutral-100 px-2 py-0.5 rounded-md font-medium text-[#17211B]">
                      <User className="w-3.5 h-3.5 text-[#16A34A]" />
                      {result.uploader}
                    </span>
                  )}
                  {result.webpageUrl && (
                    <a
                      href={result.webpageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#16A34A] hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Original Link
                    </a>
                  )}
                </div>
              </div>

              {/* Quality Options */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#17211B] mb-2.5">
                  Select Format & Quality:
                </p>

                {result.formats && result.formats.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {result.formats.map((fmt, idx) => {
                      const isDownloadingThis = downloadingFormatId === fmt.formatId;
                      const isAudio = fmt.resolution === 'Audio' || fmt.ext === 'mp3' || fmt.ext === 'm4a';
                      const isNoWatermark = fmt.quality.toLowerCase().includes('without watermark') || fmt.quality.toLowerCase().includes('no watermark');

                      return (
                        <button
                          key={fmt.formatId || idx}
                          onClick={() => handleDownload(fmt)}
                          disabled={isDownloadingThis}
                          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                            isNoWatermark
                              ? 'border-[#86EFAC] bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#166534]'
                              : 'border-[#E5EDE7] bg-white hover:border-[#16A34A] hover:bg-[#F8FAF9]'
                          } shadow-sm group`}
                        >
                          <div className="min-w-0 pr-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#17211B] truncate">
                                {fmt.quality}
                              </span>
                              {isNoWatermark && (
                                <span className="text-[10px] font-semibold bg-[#16A34A] text-white px-1.5 py-0.2 rounded">
                                  Popular
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-[#647067] mt-0.5">
                              <span className="uppercase font-mono">{fmt.ext || 'MP4'}</span>
                              {fmt.filesize && (
                                <>
                                  <span>•</span>
                                  <span>{formatFileSize(fmt.filesize)}</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0 p-2 rounded-lg bg-[#16A34A] text-white group-hover:bg-[#15803D] transition-colors">
                            {isDownloadingThis ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Download className="w-4 h-4 stroke-[2.5]" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-neutral-100 text-xs text-[#647067]">
                    No specific quality streams found for this video.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
