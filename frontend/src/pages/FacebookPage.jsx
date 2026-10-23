import React, { useEffect } from 'react';
import SharedDownloader from '../components/SharedDownloader';
import InstructionsCard from '../components/InstructionsCard';
import PlatformGuides from '../components/PlatformGuides';
import FaqAccordion from '../components/FaqAccordion';

const fbInstructions = [
  {
    title: 'Find the Facebook Video',
    desc: 'Open Facebook and locate the public video, Reel, or Watch stream you want to save.',
  },
  {
    title: 'Copy the Video Link',
    desc: 'Click on the Share button below the video, then select "Copy Link" or copy the browser URL.',
  },
  {
    title: 'Paste and Download',
    desc: 'Paste the copied URL in the input above and click Download to pick HD or SD quality.',
  },
];

const fbFaqs = [
  {
    q: 'Can I download Facebook Reels and Watch videos?',
    a: 'Yes, SnapFlow supports public Facebook Reels, standard feed videos, and Facebook Watch clips.',
  },
  {
    q: 'What video quality is available for Facebook videos?',
    a: 'Depending on the original uploaded video, we provide Full HD (1080p), HD (720p), and SD (Standard Definition) MP4 downloads.',
  },
  {
    q: 'Why does an error say the Facebook video cannot be found?',
    a: 'If a Facebook video is set to "Friends only", inside a private group, or geo-restricted, it cannot be downloaded publicly.',
  },
  {
    q: 'Can I download live streams from Facebook?',
    a: 'Only completed Facebook live streams that have been published as public videos can be downloaded. Active live broadcasts in real-time cannot be saved.',
  },
];

export default function FacebookPage() {
  useEffect(() => {
    document.title = 'Facebook Video Downloader — Download FB Reels & Videos in HD | SnapFlow';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Downloader Section */}
      <SharedDownloader
        platformContext="facebook"
        title="Facebook Video Downloader"
        subtitle="Download public Facebook videos, Reels, and Watch clips in HD 1080p and SD MP4 formats."
        placeholderText="Paste Facebook video or Reel link here (e.g. https://www.facebook.com/...)"
      />

      <div className="mt-12">
        <InstructionsCard platform="Facebook" steps={fbInstructions} />
      </div>

      {/* Facebook Specific SEO Guides & Tutorials */}
      <PlatformGuides platform="facebook" />

      <FaqAccordion
        title="Facebook Downloader FAQs"
        subtitle="Everything you need to know about downloading Facebook videos safely."
        items={fbFaqs}
      />
    </div>
  );
}
