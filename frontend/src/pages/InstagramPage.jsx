import React, { useEffect } from 'react';
import SharedDownloader from '../components/SharedDownloader';
import InstructionsCard from '../components/InstructionsCard';
import PlatformGuides from '../components/PlatformGuides';
import FaqAccordion from '../components/FaqAccordion';

const igInstructions = [
  {
    title: 'Open Instagram & Locate Reel',
    desc: 'Find the public Instagram Reel or video post you wish to download.',
  },
  {
    title: 'Copy the Share Link',
    desc: 'Tap the three dots (...) or the Paper Airplane / Share icon and select "Copy Link".',
  },
  {
    title: 'Paste and Save to Device',
    desc: 'Paste the link above and click Download to save the video directly to your photo album or downloads.',
  },
];

const igFaqs = [
  {
    q: 'Can I download Instagram Reels and video posts?',
    a: 'Yes, SnapFlow supports all public Instagram Reels, feed video posts, and IG video clips.',
  },
  {
    q: 'Can I download from private Instagram accounts?',
    a: 'No. Instagram restricts media from private accounts to authorized followers only. We do not bypass privacy controls or login requirements.',
  },
  {
    q: 'Can I download Instagram Stories?',
    a: 'Only if the story is publicly accessible through an open post link. Expired stories or private stories cannot be processed.',
  },
  {
    q: 'Do you store or log my Instagram credentials?',
    a: 'Never. SnapFlow never asks for your Instagram password, cookies, or account tokens. It works 100% anonymously.',
  },
];

export default function InstagramPage() {
  useEffect(() => {
    document.title = 'Instagram Video Downloader — Save Reels & Videos in MP4 | SnapFlow';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Downloader Section */}
      <SharedDownloader
        platformContext="instagram"
        title="Instagram Video Downloader"
        subtitle="Save public Instagram Reels and videos quickly in high quality MP4 format directly to your device."
        placeholderText="Paste Instagram Reel or video link here (e.g. https://www.instagram.com/reel/...)"
      />

      <div className="mt-12">
        <InstructionsCard platform="Instagram" steps={igInstructions} />
      </div>

      {/* Instagram Specific SEO Guides & Tutorials */}
      <PlatformGuides platform="instagram" />

      <FaqAccordion
        title="Instagram Downloader FAQs"
        subtitle="Common questions regarding Instagram video, Reel formats, and permissions."
        items={igFaqs}
      />
    </div>
  );
}
