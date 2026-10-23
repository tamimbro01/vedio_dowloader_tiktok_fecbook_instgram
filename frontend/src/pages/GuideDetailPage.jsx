import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  Calendar,
  User,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Share2,
  Check,
  ChevronDown,
  Sparkles,
  Smartphone,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { getGuideBySlug, GUIDES } from '../data/guidesData';
import SharedDownloader from '../components/SharedDownloader';

export default function GuideDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const guide = getGuideBySlug(slug);

  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Scroll to top and set dynamic SEO metadata + JSON-LD Schema
  useEffect(() => {
    window.scrollTo(0, 0);

    if (guide) {
      document.title = `${guide.metaTitle} | SnapFlow`;

      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = guide.metaDescription;

      // Inject JSON-LD Schema for Google Rich Snippets (Article + HowTo + FAQPage)
      const schemaScriptId = 'guide-jsonld-schema';
      let existingScript = document.getElementById(schemaScriptId);
      if (existingScript) existingScript.remove();

      const schemaData = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            '@id': `https://snapflow.app/guides/${guide.slug}#article`,
            'headline': guide.title,
            'description': guide.metaDescription,
            'inLanguage': 'en-US',
            'datePublished': '2026-10-01T08:00:00+00:00',
            'dateModified': '2026-10-23T12:00:00+00:00',
            'author': {
              '@type': 'Organization',
              'name': guide.author,
              'url': 'https://snapflow.app'
            },
            'publisher': {
              '@type': 'Organization',
              'name': 'SnapFlow',
              'logo': {
                '@type': 'ImageObject',
                'url': 'https://snapflow.app/logo.png'
              }
            }
          },
          ...(guide.sections.some(s => s.steps) ? [{
            '@type': 'HowTo',
            '@id': `https://snapflow.app/guides/${guide.slug}#howto`,
            'name': guide.title,
            'description': guide.excerpt,
            'step': guide.sections.flatMap(s => s.steps || []).map((step, idx) => ({
              '@type': 'HowToStep',
              'position': idx + 1,
              'name': step.title,
              'itemListElement': [{
                '@type': 'HowToDirection',
                'text': step.detail
              }]
            }))
          }] : []),
          ...(guide.faqs && guide.faqs.length > 0 ? [{
            '@type': 'FAQPage',
            '@id': `https://snapflow.app/guides/${guide.slug}#faq`,
            'mainEntity': guide.faqs.map(faq => ({
              '@type': 'Question',
              'name': faq.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.a
              }
            }))
          }] : [])
        ]
      };

      const script = document.createElement('script');
      script.id = schemaScriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaData);
      document.head.appendChild(script);

      return () => {
        const cleanupScript = document.getElementById(schemaScriptId);
        if (cleanupScript) cleanupScript.remove();
      };
    }
  }, [guide]);

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-[#DC2626] mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#17211B]">Guide Not Found</h1>
        <p className="text-[#647067] mt-2 mb-6 text-sm">
          The tutorial you are looking for might have moved or been updated.
        </p>
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] text-white font-semibold text-sm shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Guides</span>
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const relatedGuides = GUIDES.filter(
    (g) => g.id !== guide.id && (g.platform === guide.platform || g.tags.some((t) => guide.tags.includes(t)))
  ).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#647067] mb-6 flex-wrap" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-[#16A34A] transition-colors">Home</Link>
        <span>/</span>
        <Link to="/guides" className="hover:text-[#16A34A] transition-colors">Guides & Tutorials</Link>
        <span>/</span>
        <span className="text-[#17211B] font-medium truncate max-w-xs">{guide.title}</span>
      </nav>

      {/* Guide Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F0FDF4] text-[#166534] border border-[#DCFCE7]">
            {guide.platformLabel}
          </span>
          <span className="flex items-center gap-1 text-xs text-[#647067] bg-white px-2.5 py-1 rounded-full border border-[#E5EDE7]">
            <Clock className="w-3.5 h-3.5 text-[#16A34A]" />
            {guide.readTime}
          </span>
          <span className="flex items-center gap-1 text-xs text-[#647067] bg-white px-2.5 py-1 rounded-full border border-[#E5EDE7]">
            <Calendar className="w-3.5 h-3.5 text-[#16A34A]" />
            Updated {guide.publishedDate}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#17211B] tracking-tight leading-tight mb-4">
          {guide.title}
        </h1>

        <p className="text-base sm:text-lg text-[#647067] leading-relaxed mb-4">
          {guide.excerpt}
        </p>

        {/* Author & Share Bar */}
        <div className="flex items-center justify-between py-3 border-y border-[#E5EDE7] text-xs text-[#647067]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#16A34A] flex items-center justify-center text-white text-[11px] font-bold">
              SF
            </div>
            <div>
              <span className="font-semibold text-[#17211B] block">{guide.author}</span>
              <span className="text-[10px] text-[#16A34A] font-medium">Verified Guide • SEO & AdSense Compliant</span>
            </div>
          </div>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5EDE7] hover:border-[#16A34A] text-[#17211B] text-xs font-semibold shadow-xs hover:shadow-sm transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                <span className="text-[#16A34A]">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#647067]" />
                <span>Share Guide</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Direct Interactive Downloader Tool on Page */}
      <div className="mb-12">
        <SharedDownloader
          platformContext={guide.platform}
          title={`Download ${guide.platformLabel} Video Now`}
          subtitle={`Paste any public link below to instantly save it using the steps explained in this guide.`}
          placeholderText={`Paste ${guide.platformLabel} link here...`}
        />
      </div>

      {/* Key Highlights Card */}
      {guide.keyHighlights && (
        <div className="card-glass rounded-2xl p-6 mb-10 border border-[#DCFCE7] bg-[#F0FDF4]/50">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-[#16A34A]" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#166534]">
              Key Guide Takeaways
            </h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {guide.keyHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#17211B]">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Table of Contents */}
      <div className="bg-white rounded-2xl p-5 border border-[#E5EDE7] mb-10 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#647067] mb-3">
          Table of Contents
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm">
          {guide.sections.map((section, idx) => (
            <li key={idx}>
              <a
                href={`#section-${idx}`}
                className="text-[#166534] hover:text-[#16A34A] hover:underline flex items-center gap-1.5"
              >
                <span className="text-[#16A34A] font-semibold">{idx + 1}.</span>
                <span>{section.heading}</span>
              </a>
            </li>
          ))}
          {guide.faqs && guide.faqs.length > 0 && (
            <li>
              <a
                href="#faqs-section"
                className="text-[#166534] hover:text-[#16A34A] hover:underline flex items-center gap-1.5"
              >
                <span className="text-[#16A34A] font-semibold">{guide.sections.length + 1}.</span>
                <span>Frequently Asked Questions</span>
              </a>
            </li>
          )}
        </ul>
      </div>

      {/* Main Guide Content Sections */}
      <article className="space-y-10 leading-relaxed text-[#17211B]">
        {guide.sections.map((section, idx) => (
          <section key={idx} id={`section-${idx}`} className="scroll-mt-20">
            <h2 className="text-xl sm:text-2xl font-bold text-[#17211B] mb-3 tracking-tight flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#F0FDF4] text-[#16A34A] border border-[#DCFCE7] flex items-center justify-center text-xs font-extrabold shrink-0">
                {idx + 1}
              </span>
              <span>{section.heading}</span>
            </h2>

            {section.content && (
              <div className="text-sm sm:text-base text-[#4B5563] whitespace-pre-line mb-4">
                {section.content}
              </div>
            )}

            {/* Step-by-Step Breakdown with Visual Numbers */}
            {section.steps && (
              <div className="mt-4 space-y-4">
                {section.steps.map((step, stepIdx) => (
                  <div
                    key={stepIdx}
                    className="card-glass rounded-xl p-4 sm:p-5 border border-[#E5EDE7] hover:border-[#BBF7D0] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-sm">
                        {stepIdx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm sm:text-base font-bold text-[#17211B] mb-1">
                          {step.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* FAQs Section */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section id="faqs-section" className="pt-8 border-t border-[#E5EDE7] scroll-mt-20">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-6 h-6 text-[#16A34A]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#17211B]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="card-glass rounded-xl border border-[#E5EDE7] overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-semibold text-sm sm:text-base text-[#17211B] hover:text-[#16A34A]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#647067] transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#16A34A]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#4B5563] border-t border-[#F0FDF4] leading-relaxed bg-[#F8FAF9]/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </article>

      {/* Legal & Educational Disclaimer Notice (Important for AdSense approval) */}
      <aside className="mt-12 p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-bold">Disclaimer & Fair Use Notice:</strong> SnapFlow is an independent web utility designed for educational, archiving, and fair personal use. We encourage users to respect original content creators' copyrights and platform terms of service. Do not distribute or monetize unauthorized media without proper rights.
        </p>
      </aside>

      {/* Related Guides / Cross-linking */}
      {relatedGuides.length > 0 && (
        <section className="mt-16 pt-8 border-t border-[#E5EDE7]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#17211B]">
              More Helpful Guides You Might Like
            </h3>
            <Link to="/guides" className="text-xs font-bold text-[#16A34A] hover:underline">
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.id}
                to={`/guides/${rel.slug}`}
                className="card-glass rounded-xl p-4 border border-[#E5EDE7] hover:border-[#16A34A] transition-all card-hover group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#166534] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#DCFCE7] mb-2 inline-block">
                    {rel.platformLabel}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-[#17211B] group-hover:text-[#16A34A] transition-colors line-clamp-2 mb-2">
                    {rel.title}
                  </h4>
                  <p className="text-[11px] text-[#647067] line-clamp-2">
                    {rel.excerpt}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#E5EDE7] flex items-center justify-between text-[11px] text-[#16A34A] font-bold">
                  <span>Read Tutorial</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
