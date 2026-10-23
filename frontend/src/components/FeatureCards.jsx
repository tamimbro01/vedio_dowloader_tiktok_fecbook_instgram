import React from 'react';
import { Zap, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Direct server-side stream extraction starts processing your video in milliseconds without buffering delay.',
  },
  {
    icon: Sparkles,
    title: 'Original Source Quality',
    description: 'Download the highest resolutions available up to 1080p Full HD with crisp audio and clean MP4 output.',
  },
  {
    icon: ShieldCheck,
    title: '100% Free & No Account',
    description: 'No registration, no personal data, no subscription fees. Just paste your link and download directly.',
  },
];

export default function FeatureCards() {
  return (
    <section className="py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight">
          Engineered for Speed & Simplicity
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#647067]">
          Everything you need to save your favorite public media without ads, watermarks, or bloat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <div
              key={index}
              className="card-glass rounded-2xl p-6 border border-[#E5EDE7] card-hover flex flex-col items-start transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center text-[#16A34A] mb-4">
                <Icon className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h3 className="text-lg font-bold text-[#17211B] mb-2">{feat.title}</h3>
              <p className="text-sm text-[#647067] leading-relaxed">{feat.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
