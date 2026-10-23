import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, Shield, FileText, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E5EDE7] mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#16A34A] flex items-center justify-center text-white">
                <ArrowDownToLine className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-lg font-bold text-[#17211B] tracking-tight">Snap<span className="text-[#16A34A]">Flow</span></span>
            </Link>
            <p className="text-xs text-[#647067] leading-relaxed">
              Fast, privacy-focused online video utility to download public videos from leading platforms in clean MP4 formats.
            </p>
          </div>

          {/* Platform Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17211B] mb-3">Downloaders</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/facebook-downloader" className="text-[#647067] hover:text-[#16A34A] transition-colors">
                  Facebook Downloader
                </Link>
              </li>
              <li>
                <Link to="/tiktok-downloader" className="text-[#647067] hover:text-[#16A34A] transition-colors">
                  TikTok Downloader
                </Link>
              </li>
              <li>
                <Link to="/instagram-downloader" className="text-[#647067] hover:text-[#16A34A] transition-colors">
                  Instagram Downloader
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17211B] mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="text-[#647067] hover:text-[#16A34A] flex items-center gap-1.5 transition-colors">
                  <Shield className="w-3.5 h-3.5 text-[#16A34A]" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-[#647067] hover:text-[#16A34A] flex items-center gap-1.5 transition-colors">
                  <FileText className="w-3.5 h-3.5 text-[#16A34A]" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="bg-[#F8FAF9] p-4 rounded-xl border border-[#E5EDE7] text-xs text-[#647067] space-y-2">
            <span className="font-semibold text-[#17211B] block">Legal Disclaimer:</span>
            <p className="leading-normal">
              SnapFlow is not affiliated with, authorized, maintained, or endorsed by Meta (Facebook, Instagram) or ByteDance (TikTok). All product and company names are trademarks of their respective holders.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E5EDE7] flex flex-col sm:flex-row items-center justify-between text-xs text-[#647067] gap-3">
          <p>© {currentYear} SnapFlow. All rights reserved. For personal, educational, and authorized use only.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:underline">Privacy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
