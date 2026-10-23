import React from 'react';
import { Copy, ArrowRight, DownloadCloud, PlaySquare } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Copy,
    title: 'Copy the Video Link',
    description: 'Find any public video on Facebook, TikTok, or Instagram. Tap Share and copy the URL to your clipboard.',
  },
  {
    step: '02',
    icon: PlaySquare,
    title: 'Paste into SnapFlow',
    description: 'Paste the link into the search bar above. SnapFlow automatically inspects the formats and streams.',
  },
  {
    step: '03',
    icon: DownloadCloud,
    title: 'Choose Quality & Save',
    description: 'Select your preferred resolution (1080p, 720p, or MP3 audio) and tap Download to save it immediately.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-12 border-t border-[#E5EDE7]">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#F0FDF4] px-3 py-1 rounded-full border border-[#DCFCE7]">
          Three Easy Steps
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight mt-3">
          How It Works
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#647067]">
          No technical know-how or third-party desktop software installation required.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-[#E5EDE7] shadow-sm">
              <span className="text-4xl font-extrabold text-[#DCFCE7] select-none absolute top-4 right-4">
                {item.step}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#16A34A] to-[#22C55E] flex items-center justify-center text-white mb-5 shadow-md shadow-[#16A34A]/20">
                <Icon className="w-7 h-7 stroke-[2]" />
              </div>
              <h3 className="text-lg font-bold text-[#17211B] mb-2">{item.title}</h3>
              <p className="text-sm text-[#647067] leading-relaxed max-w-xs">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
