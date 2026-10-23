import React from 'react';
import { Share2, Link2, Download, Check } from 'lucide-react';

export default function InstructionsCard({ platform = 'Facebook', steps = [] }) {
  return (
    <div className="card-glass rounded-2xl p-6 border border-[#E5EDE7] mb-12 shadow-sm">
      <h3 className="text-lg font-bold text-[#17211B] mb-4 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]"></span>
        How to copy a video link from {platform}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {steps.map((st, i) => (
          <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAF9] border border-[#E5EDE7]">
            <span className="w-6 h-6 rounded-full bg-[#16A34A] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <div className="text-xs sm:text-sm text-[#17211B] leading-snug">
              <p className="font-semibold">{st.title}</p>
              <p className="text-[#647067] mt-1">{st.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
