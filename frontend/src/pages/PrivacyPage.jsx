import React, { useEffect } from 'react';
import { ShieldCheck, Lock, EyeOff, Server, Mail } from 'lucide-react';

export default function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — SnapFlow';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card-glass rounded-2xl p-6 sm:p-10 border border-[#E5EDE7] shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center text-[#16A34A]">
            <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight">Privacy Policy</h1>
            <p className="text-xs text-[#647067] mt-0.5">Last updated: October 2026</p>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#17211B] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              1. Information We Process
            </h2>
            <p className="text-[#647067]">
              SnapFlow is designed to be an anonymous and hassle-free utility. We do not require account creation, email registration, passwords, or personal identity details to use our services.
            </p>
            <ul className="list-disc pl-5 text-[#647067] space-y-1">
              <li><strong>Submitted Video URLs:</strong> When you submit a URL for extraction, our server processes this link temporarily in memory to inspect public metadata and stream endpoints.</li>
              <li><strong>Technical Server Logs:</strong> Like standard web services, our web server logs standard request headers (such as IP address, user-agent, timestamp, and request path) for performance monitoring, DDoS mitigation, and rate limiting purposes.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              2. How Submitted URLs Are Handled
            </h2>
            <p className="text-[#647067]">
              Submitted video URLs are processed strictly in transit to locate publicly available media streams from the requested platform. We do not store, archive, or build public databases of your personal downloading history or submitted links.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              3. Temporary Data Storage & Streaming
            </h2>
            <p className="text-[#647067]">
              Our backend acts as a streaming proxy or direct link generator. Media streams are piped directly to your web browser. We do not permanently store or host copyright-protected video files on our servers. Any temporary caching data created during chunk transfers is immediately purged upon stream termination.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              4. Third-Party Services & Analytics
            </h2>
            <p className="text-[#647067]">
              We do not sell, rent, or trade your usage information. We may utilize standard privacy-conscious hosting infrastructure and content delivery networks (CDNs) to deliver fast page load speeds globally.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#17211B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              5. Contact Us
            </h2>
            <p className="text-[#647067]">
              If you have any questions or inquiries regarding our privacy practices or data handling, please contact our support team at:
            </p>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] text-sm font-semibold text-[#166534] w-fit">
              <Mail className="w-4 h-4 text-[#16A34A]" />
              <span>privacy@snapflow-app.local</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
