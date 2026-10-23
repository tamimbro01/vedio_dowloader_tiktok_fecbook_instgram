import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { getGuidesByPlatform } from '../data/guidesData';

export default function PlatformGuides({ platform = 'facebook' }) {
  const guides = getGuidesByPlatform(platform);

  const getPlatformMeta = () => {
    switch (platform) {
      case 'facebook':
        return {
          title: 'Facebook Guides & Tutorials',
          subtitle: 'Step-by-step human guides to download Facebook videos, save Reels with audio, and transfer files directly into your iPhone Camera Roll or Android Gallery.',
          badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        };
      case 'tiktok':
        return {
          title: 'TikTok Guides & Tutorials',
          subtitle: 'Learn how to remove TikTok bouncing watermarks, download trending audio, and keep clean videos forever in your phone gallery.',
          badgeColor: 'bg-neutral-900 text-white border-neutral-800',
        };
      case 'instagram':
        return {
          title: 'Instagram Guides & Tutorials',
          subtitle: 'Detailed tutorials for saving Instagram Reels, HD stories, and public video clips without quality loss or missing sound.',
          badgeColor: 'bg-pink-50 text-pink-700 border-pink-200',
        };
      default:
        return {
          title: 'Related Guides & Tutorials',
          subtitle: 'Master mobile and desktop video downloads with our complete walk-throughs.',
          badgeColor: 'bg-[#F0FDF4] text-[#166534] border-[#DCFCE7]',
        };
    }
  };

  const meta = getPlatformMeta();

  if (!guides || guides.length === 0) return null;

  return (
    <section className="mt-16 pt-10 border-t border-[#E5EDE7]" id="platform-guides">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-xs font-semibold text-[#166534] mb-2">
            <BookOpen className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Tutorials & How-To Guides</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#17211B] tracking-tight">
            {meta.title}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#647067] max-w-2xl">
            {meta.subtitle}
          </p>
        </div>

        <Link
          to="/guides"
          className="text-xs sm:text-sm font-bold text-[#16A34A] hover:text-[#166534] inline-flex items-center gap-1 shrink-0"
        >
          <span>View all guides</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {guides.map((guide) => (
          <article
            key={guide.id}
            className="card-glass rounded-xl p-5 flex flex-col justify-between card-hover border border-[#E5EDE7] hover:border-[#16A34A]/50 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${meta.badgeColor}`}>
                  {guide.platformLabel}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[#647067]">
                  <Clock className="w-3 h-3 text-[#16A34A]" />
                  {guide.readTime}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-[#17211B] group-hover:text-[#16A34A] transition-colors leading-snug mb-2">
                <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h3>

              <p className="text-xs text-[#647067] line-clamp-2 leading-relaxed mb-3">
                {guide.excerpt}
              </p>

              <div className="space-y-1 mb-4">
                {guide.keyHighlights?.slice(0, 2).map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#17211B]">
                    <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" />
                    <span className="truncate">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5EDE7] flex items-center justify-between">
              <span className="text-[10px] text-[#647067]">{guide.publishedDate}</span>
              <Link
                to={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#16A34A] group-hover:translate-x-1 transition-transform"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
