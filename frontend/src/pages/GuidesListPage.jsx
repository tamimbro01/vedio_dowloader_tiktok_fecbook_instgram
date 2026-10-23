import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Video,
  Share2,
  HelpCircle
} from 'lucide-react';
import { GUIDES } from '../data/guidesData';

export default function GuidesListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  useEffect(() => {
    document.title = 'Guides & Tutorials — How to Download Facebook, TikTok, & Instagram Videos | SnapFlow';
    window.scrollTo(0, 0);

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = 'Explore complete human-written guides and tutorials on downloading Facebook, TikTok, and Instagram videos to iPhone Camera Roll, Android Gallery, and PC in 1080p HD.';
  }, []);

  const filterTabs = [
    { id: 'all', label: 'All Guides' },
    { id: 'facebook', label: 'Facebook Guides' },
    { id: 'tiktok', label: 'TikTok Guides' },
    { id: 'instagram', label: 'Instagram Guides' },
  ];

  const filteredGuides = GUIDES.filter((guide) => {
    const matchesPlatform = selectedPlatform === 'all' || guide.platform === selectedPlatform;
    const matchesSearch =
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPlatform && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-xs font-semibold text-[#166534] mb-3">
          <BookOpen className="w-4 h-4 text-[#16A34A]" />
          <span>Knowledge Base & Tutorials</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17211B] tracking-tight">
          Social Video Downloader Guides & Tutorials
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#647067] leading-relaxed">
          Step-by-step human walk-throughs to help you save public videos, Reels, and TikTok clips to your iPhone Camera Roll, Android Gallery, and desktop computers in original quality.
        </p>

        {/* Search Bar */}
        <div className="mt-6 max-w-lg mx-auto relative">
          <Search className="w-5 h-5 text-[#647067] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides (e.g. iPhone, Camera Roll, Reels, Android)..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-[#E5EDE7] focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 text-sm outline-none shadow-xs transition-all"
          />
        </div>

        {/* Platform Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPlatform(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedPlatform === tab.id
                  ? 'bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/20'
                  : 'bg-white text-[#647067] border border-[#E5EDE7] hover:border-[#BBF7D0] hover:text-[#17211B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guides Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="card-glass rounded-2xl p-6 flex flex-col justify-between card-hover border border-[#E5EDE7] hover:border-[#16A34A]/40 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border bg-[#F0FDF4] text-[#166534] border-[#DCFCE7]">
                    {guide.platformLabel}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#647067]">
                    <Clock className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>{guide.readTime}</span>
                  </div>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-[#17211B] group-hover:text-[#16A34A] transition-colors leading-snug mb-2">
                  <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-[#647067] line-clamp-3 leading-relaxed mb-4">
                  {guide.excerpt}
                </p>

                <div className="space-y-1.5 mb-4 pt-3 border-t border-[#F0FDF4]">
                  {guide.keyHighlights?.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-[#17211B]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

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
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E5EDE7] max-w-md mx-auto">
          <HelpCircle className="w-10 h-10 text-[#647067] mx-auto mb-2" />
          <h3 className="text-base font-bold text-[#17211B]">No matching tutorials found</h3>
          <p className="text-xs text-[#647067] mt-1 mb-4">
            Try adjusting your search keywords or clear your filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedPlatform('all');
            }}
            className="px-4 py-2 rounded-xl bg-[#16A34A] text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* SEO Advisory Box */}
      <div className="mt-16 card-glass rounded-2xl p-6 sm:p-8 border border-[#E5EDE7]">
        <h3 className="text-base sm:text-lg font-bold text-[#17211B] mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#16A34A]" />
          <span>Why Bookmark SnapFlow Video Guides?</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#647067] leading-relaxed">
          Social media platforms change their web layouts and security headers regularly. Our editorial team updates these guides continuously to guarantee that instructions for iOS Safari, Apple Photos, Android Chrome, and Windows/Mac browsers stay accurate, reliable, and virus-free.
        </p>
      </div>
    </div>
  );
}
