import React, { useEffect } from 'react';
import { FileText, AlertTriangle, Scale, ShieldAlert } from 'lucide-react';

export default function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service — SnapFlow';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card-glass rounded-2xl p-6 sm:p-10 border border-[#E5EDE7] shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center text-[#16A34A]">
            <FileText className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight">Terms of Service</h1>
            <p className="text-xs text-[#647067] mt-0.5">Effective Date: October 2026</p>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#17211B] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              1. Acceptance of Terms
            </h2>
            <p className="text-[#647067]">
              By accessing and using SnapFlow, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please refrain from using the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              2. Permitted and Acceptable Use
            </h2>
            <p className="text-[#647067]">
              SnapFlow is provided exclusively for personal, fair-use, and educational purposes. You agree to use the service only to download video content that:
            </p>
            <ul className="list-disc pl-5 text-[#647067] space-y-1">
              <li>You personally own or have authored.</li>
              <li>You have obtained explicit consent or license from the original content owner to download and archive.</li>
              <li>Is published under Creative Commons or in the public domain.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              3. Copyright and Intellectual Property
            </h2>
            <p className="text-[#647067]">
              Users are solely responsible for ensuring their usage respects intellectual property laws and international copyright regulations. SnapFlow does not claim ownership or license rights over any third-party media accessed through its interface.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              4. Prohibited Misuse
            </h2>
            <p className="text-[#647067]">
              You expressly agree not to:
            </p>
            <ul className="list-disc pl-5 text-[#647067] space-y-1">
              <li>Use the platform to distribute unauthorized commercial copies of copyrighted work.</li>
              <li>Bypass or tamper with DRM protections, authentication gates, or private user barriers.</li>
              <li>Launch automated bot scripts or denial-of-service attempts that disrupt service availability.</li>
              <li>Use the service for harassment, infringement, or unlawful distribution.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              5. Trademark & Non-Affiliation Disclaimer
            </h2>
            <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E5EDE7] text-xs text-[#647067] space-y-2">
              <p>
                <strong>SnapFlow is an independent utility and is NOT affiliated with, sponsored by, or endorsed by Meta Platforms Inc. (Facebook, Instagram) or ByteDance Ltd. (TikTok).</strong>
              </p>
              <p>
                Facebook, Instagram, and TikTok trademarks, logos, and brand assets are the exclusive property of their respective trademark owners.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              6. Service Availability & Limitation of Liability
            </h2>
            <p className="text-[#647067]">
              The service is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind. SnapFlow reserves the right to modify, suspend, or limit access at any time without prior notice.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
