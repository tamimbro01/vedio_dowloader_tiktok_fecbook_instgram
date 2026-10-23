/**
 * API service for communicating with backend
 */

export async function fetchVideoInfo(url, expectedPlatform = null) {
  const response = await fetch('/api/download/info', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url,
      expectedPlatform,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    const errorMsg = data.error || 'Failed to extract video information.';
    const error = new Error(errorMsg);
    error.detectedPlatform = data.detectedPlatform;
    throw error;
  }

  return data;
}

export function triggerDownload(downloadUrl, filename = 'video.mp4', originalUrl = '', formatId = '') {
  // If downloadUrl is present, proxy through streaming endpoint to force attachment download
  const params = new URLSearchParams();
  if (downloadUrl) params.append('downloadUrl', downloadUrl);
  if (filename) params.append('filename', filename);
  if (originalUrl) params.append('originalUrl', originalUrl);
  if (formatId) params.append('formatId', formatId);

  const streamUrl = `/api/download/file?${params.toString()}`;
  
  // Create an invisible link to trigger browser download
  const link = document.createElement('a');
  link.href = streamUrl;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
