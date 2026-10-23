import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { GUIDES } from '../data/guidesData';

export default function GuidesSection() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Guides' },
    { id: 'facebook', label: 'Facebook' },
    { id: 'tiktok', label: 'TikTok' },
    { id: 'instagram', label: 'Instagram' },
  ];

  const filteredGuides = selectedFilter === 'all'
    ? GUIDES
    : GUIDES.filter((g) => g.platform === selectedFilter);

  // Platform styling helpers
  const getPlatformBadge = (platform) => {
    switch (platform) {
      case 'facebook':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'tiktok':
        return 'bg-neutral-900 text-white border-neutral-800';
      case 'instagram':
        return 'bg-pink-50 text-pink-700 border-pink-200';
      default:
        return 'bg-[#F0FDF4] text-[#166534] border-[#DCFCE7]';
    }
  };

  return (
    <section className="mt-20 pt-8 border-t border-[#E5EDE7]" id="guides-section">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-xs font-semibold text-[#166534] mb-3">
          <BookOpen className="w-4 h-4 text-[#16A34A]" />
          <span>Guides & Tutorials</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17211B] tracking-tight">
          Master Social Video Downloads
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#647067] leading-relaxed">
          Comprehensive, step-by-step human guides for iPhone, Android, and PC. Learn how to save videos, reels, and stories directly into your phone gallery without losing quality.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedFilter === tab.id
                  ? 'bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/20 scale-102'
                  : 'bg-white text-[#647067] border border-[#E5EDE7] hover:border-[#BBF7D0] hover:text-[#17211B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <article
            key={guide.id}
            className="card-glass rounded-2xl p-5 sm:p-6 flex flex-col justify-between card-hover transition-all border border-[#E5EDE7] hover:border-[#16A34A]/40 group"
          >
            <div>
              {/* Top metadata */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${getPlatformBadge(
                    guide.platform
                  )}`}
                >
                  {guide.platformLabel}
                </span>
                <div className="flex items-center gap-1 text-[11px] text-[#647067]">
                  <Clock className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>{guide.readTime}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-bold text-[#17211B] group-hover:text-[#16A34A] transition-colors line-clamp-2 leading-snug mb-2">
                <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h3>

              {/* Excerpt */}
              <p className="text-xs sm:text-sm text-[#647067] line-clamp-3 leading-relaxed mb-4">
                {guide.excerpt}
              </p>

              {/* Highlights pills */}
              <div className="space-y-1.5 mb-5 pt-3 border-t border-[#F0FDF4]">
                {guide.keyHighlights?.slice(0, 2).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-xs text-[#17211B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom link */}
            <div className="pt-3 border-t border-[#E5EDE7] flex items-center justify-between">
              <span className="text-[11px] text-[#647067] flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {guide.publishedDate}
              </span>
              <Link
                to={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#16A34A] group-hover:translate-x-1 transition-transform"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* View All CTA */}
      <div className="text-center mt-10">
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#E5EDE7] hover:border-[#16A34A] text-sm font-bold text-[#17211B] hover:text-[#16A34A] shadow-sm hover:shadow-md transition-all"
        >
          <Sparkles className="w-4 h-4 text-[#16A34A]" />
          <span>Browse All Video Downloading Guides & FAQs</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
