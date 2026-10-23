import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqAccordion({ items = [], title = 'Frequently Asked Questions', subtitle = 'Got questions? We have answers.' }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="py-12 border-t border-[#E5EDE7]">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-xs font-semibold text-[#166534] mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>Need Help?</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight">
          {title}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#647067]">
          {subtitle}
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-xl border border-[#E5EDE7] overflow-hidden transition-all shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-semibold text-sm sm:text-base text-[#17211B] hover:bg-[#F8FAF9] transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#647067] transition-transform duration-200 shrink-0 ml-3 ${
                    isOpen ? 'rotate-180 text-[#16A34A]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 text-sm text-[#647067] leading-relaxed border-t border-neutral-100 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
