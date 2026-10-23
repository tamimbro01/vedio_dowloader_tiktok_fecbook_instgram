import React, { useEffect } from 'react';
import SharedDownloader from '../components/SharedDownloader';
import PlatformShortcuts from '../components/PlatformShortcuts';
import FeatureCards from '../components/FeatureCards';
import HowItWorks from '../components/HowItWorks';
import GuidesSection from '../components/GuidesSection';
import FaqAccordion from '../components/FaqAccordion';

const homeFaqs = [
  {
    q: 'Which social platforms are supported?',
    a: 'SnapFlow currently supports downloading public videos from Facebook (including Watch and Reels), TikTok (with watermark-free direct MP4 support), and Instagram (Reels and public video posts).',
  },
  {
    q: 'Do I need to sign up or create an account?',
    a: 'No! SnapFlow is 100% free with zero registration, login, or subscription required. You can paste any link and start downloading instantly.',
  },
  {
    q: 'Can I download private videos or videos from private accounts?',
    a: 'No. SnapFlow respects creator privacy and platform permissions. Only videos that are publicly accessible without authentication can be extracted.',
  },
  {
    q: 'Where are downloaded videos saved on my phone or computer?',
    a: 'Downloaded files are saved directly into your browser default "Downloads" folder, or your Photos / Files gallery on iOS and Android devices.',
  },
  {
    q: 'Is there a limit to how many videos I can download?',
    a: 'There are no artificial limits. Reasonable rate limits are applied per IP to ensure server stability and fair use for all visitors.',
  },
];

export default function HomePage() {
  useEffect(() => {
    document.title = 'SnapFlow — Download Videos. Simply. (Facebook, TikTok, Instagram)';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Downloader Section */}
      <SharedDownloader
        platformContext={null}
        title="Download Videos. Simply."
        subtitle="Paste any Facebook, TikTok, or Instagram video link below to save it in high quality MP4."
        placeholderText="Paste video link here (Facebook, TikTok, Instagram)..."
      />

      {/* Platform Shortcuts */}
      <PlatformShortcuts />

      {/* Features */}
      <FeatureCards />

      {/* 3-Step Flow */}
      <HowItWorks />

      {/* Guides & Tutorials (SEO & AdSense Knowledge Base) */}
      <GuidesSection />

      {/* FAQs */}
      <FaqAccordion items={homeFaqs} />
    </div>
  );
}
