import React, { useEffect } from 'react';
import SharedDownloader from '../components/SharedDownloader';
import InstructionsCard from '../components/InstructionsCard';
import PlatformGuides from '../components/PlatformGuides';
import FaqAccordion from '../components/FaqAccordion';

const tiktokInstructions = [
  {
    title: 'Open TikTok & Choose Video',
    desc: 'Browse TikTok on your mobile app or web browser to find the video you want to save.',
  },
  {
    title: 'Tap Share & Copy Link',
    desc: 'Tap the Share icon on the right side of the screen and choose "Copy Link".',
  },
  {
    title: 'Paste and Get No-Watermark MP4',
    desc: 'Paste the link into the box above and select the Without Watermark HD option to download.',
  },
];

const tiktokFaqs = [
  {
    q: 'Can I download TikTok videos without watermark?',
    a: 'Yes! Whenever the TikTok CDN source provides the clean video stream, SnapFlow lets you save the video without any watermark.',
  },
  {
    q: 'Do I need to install TikTok app or any browser extensions?',
    a: 'No. SnapFlow works entirely in your web browser on mobile phones, tablets, and desktop computers without any software installation.',
  },
  {
    q: 'Can I convert TikTok video to MP3 audio?',
    a: 'Yes. In the quality selection list, you will find an "Original Audio (MP3)" option whenever audio extraction is available.',
  },
  {
    q: 'Why did my TikTok download link fail?',
    a: 'Make sure the TikTok video is not from a private account and has not been deleted by the creator or restricted in your region.',
  },
];

export default function TikTokPage() {
  useEffect(() => {
    document.title = 'TikTok Video Downloader — Without Watermark HD | SnapFlow';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Downloader Section */}
      <SharedDownloader
        platformContext="tiktok"
        title="TikTok Video Downloader"
        subtitle="Save high-definition TikTok videos without watermark in MP4 format. Clean, fast, and free."
        placeholderText="Paste TikTok video link here (e.g. https://www.tiktok.com/@user/video/...)"
      />

      <div className="mt-12">
        <InstructionsCard platform="TikTok" steps={tiktokInstructions} />
      </div>

      {/* TikTok Specific SEO Guides & Tutorials */}
      <PlatformGuides platform="tiktok" />

      <FaqAccordion
        title="TikTok Downloader FAQs"
        subtitle="Common questions regarding TikTok downloads and watermark-free media."
        items={tiktokFaqs}
      />
    </div>
  );
}
