import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import type { Project } from '../types';
import { Reveal } from './ui/MotionPrimitives';

type ReviewCategory = 'all' | 'ai' | 'mobile' | 'web-fintech' | 'operations';

interface TestimonialEntry {
  key: string;
  projectId: number | null;
  projectName: string;
  projectType: string;
  country: string;
  year: number | null;
  quote: string;
  reviewerName: string;
  reviewerRole: string;
  initials: string;
  rating: number;
  category: Exclude<ReviewCategory, 'all'>;
}

const FILTER_TABS: Array<{ id: ReviewCategory; label: string }> = [
  { id: 'all', label: 'All Reviews' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'web-fintech', label: 'Web & FinTech' },
  { id: 'operations', label: 'Operations' },
];

const FALLBACK_TESTIMONIALS: TestimonialEntry[] = [
  {
    key: 'fallback-buet',
    projectId: null,
    projectName: 'eChawkbazarBD',
    projectType: 'Web, App & eCommerce',
    country: 'Bangladesh',
    year: 2020,
    quote:
      'Working with Brinotech was a smooth and dependable experience. Their professionalism, adherence to milestones, and ability to translate requirements into production code make them a standout engineering partner.',
    reviewerName: 'Anis Majumdar',
    reviewerRole: 'Project Manager, BUET',
    initials: 'AM',
    rating: 5,
    category: 'web-fintech',
  },
  {
    key: 'fallback-insideshop',
    projectId: null,
    projectName: 'Inside Shop',
    projectType: 'eCommerce Platform (App & Web)',
    country: 'Bangladesh',
    year: 2022,
    quote:
      'Brinotech understood our platform requirements accurately from day one. Their technical depth, UI craft, and commitment to handing over every milestone on schedule exceeded expectations.',
    reviewerName: 'Md. Yeasin',
    reviewerRole: 'Managing Director, Inside Shop',
    initials: 'MY',
    rating: 5,
    category: 'mobile',
  },
  {
    key: 'fallback-fasttrading',
    projectId: null,
    projectName: 'Fast Trading & Engineering BD',
    projectType: 'Enterprise Web Platform',
    country: 'Bangladesh',
    year: 2021,
    quote:
      'Partnering with Brinotech to build our industrial business platform was effortless and reliable. Their team delivered a polished, fast website that directly supported our commercial growth.',
    reviewerName: 'Md. Rabiul Islam',
    reviewerRole: 'Fast Trading & Engineering BD',
    initials: 'RI',
    rating: 5,
    category: 'operations',
  },
];

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(dr|mr|mrs|ms|md|prof)\.?\s+/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function classifyReview(project: Project): Exclude<ReviewCategory, 'all'> {
  const haystack = `${project.type || ''} ${project.name || ''}`.toLowerCase();
  if (haystack.includes('rag') || haystack.includes('llm') || haystack.includes('voice') || /\bai\b/.test(haystack)) {
    return 'ai';
  }
  if (haystack.includes('supply chain') || haystack.includes('port') || haystack.includes('dispatch') || haystack.includes('informative')) {
    return 'operations';
  }
  if (haystack.includes('fintech') || haystack.includes('treasury') || haystack.includes('settlement')) {
    return 'web-fintech';
  }
  if (haystack.includes('app') || haystack.includes('ios') || haystack.includes('android') || haystack.includes('telehealth')) {
    return 'mobile';
  }
  return 'web-fintech';
}

function cleanQuote(raw: string): string {
  return raw
    .replace(/\.([A-Za-z])/g, '. $1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function StarRating({ rating, inverse = false }: { rating: number; inverse?: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-0.5 shrink-0"
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`w-4 h-4 ${
            idx < rating
              ? 'fill-[#fbac3b] text-[#fbac3b]'
              : inverse
                ? 'text-slate-600'
                : 'text-slate-300'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const AUTOPLAY_INTERVAL_MS = 7000;

export function ClientTestimonialsCarousel() {
  const { projects, navigate } = useSite();
  const prefersReducedMotion = useReducedMotion();

  const allReviews = useMemo<TestimonialEntry[]>(() => {
    const derived = projects
      .filter(
        (p) =>
          Boolean(p.project_reviewer_testimonial && p.project_reviewer_testimonial.trim()) &&
          Boolean(p.project_reviewer_name && p.project_reviewer_name.trim())
      )
      .map<TestimonialEntry>((p) => {
        const reviewerName = String(p.project_reviewer_name || '').trim();
        const reviewerRole = String(p.project_reviewer_occupation || 'Verified Partner')
          .replace(/,([A-Za-z])/g, ', $1')
          .trim();
        return {
          key: `proj-${p.id}`,
          projectId: p.id,
          projectName: p.name,
          projectType: (p.type || 'Custom Software').trim(),
          country: (p.client_country || 'Global').trim(),
          year: p.year ?? null,
          quote: cleanQuote(String(p.project_reviewer_testimonial || '')),
          reviewerName,
          reviewerRole,
          initials: getInitials(reviewerName),
          rating: 5,
          category: classifyReview(p),
        };
      });

    return derived.length > 0 ? derived : FALLBACK_TESTIMONIALS;
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState<ReviewCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const visibleTabs = useMemo(() => {
    return FILTER_TABS.filter(
      (tab) => tab.id === 'all' || allReviews.some((r) => r.category === tab.id)
    );
  }, [allReviews]);

  const filteredReviews = useMemo(() => {
    if (activeCategory === 'all') return allReviews;
    const matches = allReviews.filter((r) => r.category === activeCategory);
    return matches.length > 0 ? matches : allReviews;
  }, [activeCategory, allReviews]);

  const count = filteredReviews.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeReview = filteredReviews[safeIndex] || allReviews[0];

  const upNextReviews = useMemo(() => {
    if (count <= 1) return [];
    const items: Array<{ review: TestimonialEntry; idx: number }> = [];
    const maxItems = Math.min(3, count - 1);
    for (let offset = 1; offset <= maxItems; offset += 1) {
      const idx = (safeIndex + offset) % count;
      items.push({ review: filteredReviews[idx], idx });
    }
    return items;
  }, [filteredReviews, safeIndex, count]);

  const avgRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, item) => acc + item.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const handleSelectCategory = (nextCat: ReviewCategory) => {
    setActiveCategory(nextCat);
    setActiveIndex(0);
    setDirection(1);
  };

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (count <= 1) return;
      const wrapped = ((nextIdx % count) + count) % count;
      setDirection(nextIdx >= safeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [count, safeIndex]
  );

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Autoplay interval — pauses automatically on hover, focus, manual pause, reduced motion, or hidden tab
  useEffect(() => {
    if (!isAutoPlaying || isHoverPaused || prefersReducedMotion || count <= 1) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        goNext();
      }
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHoverPaused, prefersReducedMotion, count, goNext]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) >= 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const formatCounter = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Enterprise partner testimonials and ratings"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoverPaused(false);
        }
      }}
      className="py-12 sm:py-16 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Overall Partner Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <Reveal className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
              Client Endorsements
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              What Our Enterprise Partners Say
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              Verified delivery feedback from banking, healthcare, SaaS, logistics, and commerce teams across Europe, Middle East, and Asia.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="shrink-0">
            <div className="flex items-center gap-3.5 sm:border-l sm:border-slate-200 sm:pl-6">
              <span className="text-3xl font-extrabold text-slate-900 font-[var(--font-display)] tabular-nums leading-none">
                {avgRating}
              </span>
              <div>
                <div className="mb-1">
                  <StarRating rating={5} />
                </div>
                <p className="text-xs font-semibold text-slate-500 mb-0 tabular-nums">
                  {allReviews.length} Verified Partner Reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Filter Tabs & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Filter partner reviews by solution area"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full"
          >
            {visibleTabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0">
            <span className="text-xs font-semibold text-slate-500 tabular-nums mr-1">
              <strong className="text-slate-900">{formatCounter(safeIndex + 1)}</strong>
              <span className="mx-1 text-slate-300">/</span>
              {formatCounter(count)}
            </span>

            {!prefersReducedMotion && count > 1 && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'}
                aria-pressed={!isAutoPlaying}
                className="w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#fbac3b] hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            )}

            <button
              type="button"
              onClick={goPrev}
              disabled={count <= 1}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[#fbac3b] hover:bg-[#fbac3b] hover:text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={count <= 1}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[#fbac3b] hover:bg-[#fbac3b] hover:text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Asymmetric Carousel Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Primary Spotlight Review */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className={`${
              upNextReviews.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'
            } rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-9 lg:p-11 flex flex-col justify-between min-h-[340px] sm:min-h-[360px] select-none touch-pan-y`}
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeReview.key}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? 18 : -18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -18 : 18 }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mb-6">
                    <StarRating rating={activeReview.rating} />
                    <span className="text-xs font-bold text-slate-900 tabular-nums">
                      {activeReview.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {activeReview.country}
                    </span>
                    {activeReview.year && (
                      <>
                        <span className="text-slate-300" aria-hidden="true">
                          &middot;
                        </span>
                        <span className="text-xs font-medium text-slate-600 tabular-nums">
                          {activeReview.year}
                        </span>
                      </>
                    )}
                    <span className="text-slate-300" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {activeReview.projectType}
                    </span>
                  </div>

                  <blockquote className="text-lg sm:text-xl lg:text-[23px] font-medium text-slate-900 leading-[1.6] tracking-[-0.01em] mb-8">
                    &ldquo;{activeReview.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-full bg-[#0f172a] text-[#fbac3b] font-[var(--font-display)] font-bold text-sm flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {activeReview.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-bold text-slate-900 mb-0 truncate">
                        {activeReview.reviewerName}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mb-0 truncate">
                        {activeReview.reviewerRole}
                      </p>
                    </div>
                  </div>

                  {activeReview.projectId && (
                    <a
                      href={`/projects/${activeReview.projectId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/projects/${activeReview.projectId}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-[#d97706] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Dark Navy "Up Next" Queue Panel */}
          {upNextReviews.length > 0 && (
            <div className="lg:col-span-4 rounded-2xl bg-[#0b1120] text-white p-6 sm:p-7 flex flex-col">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-4">
                More Partner Reviews
              </p>

              <div className="flex flex-col divide-y divide-white/10 flex-1">
                {upNextReviews.map(({ review, idx }) => (
                  <button
                    key={review.key}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className="group py-4 first:pt-1 last:pb-1 text-left transition-opacity hover:opacity-100 opacity-85 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <StarRating rating={review.rating} inverse />
                      <span className="text-xs text-slate-400 truncate">
                        {review.country}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white group-hover:text-[#fbac3b] transition-colors mb-0.5 truncate">
                      {review.reviewerName}
                    </p>
                    <p className="text-xs text-slate-300 mb-0 line-clamp-1">
                      {review.projectName}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-5 mt-4 border-t border-white/10">
                <a
                  href="/portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/portfolio');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#fbac3b] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore All Delivered Builds</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Slide Indicator Strip */}
        {count > 1 && (
          <div
            className="flex items-center justify-center gap-2 mt-7"
            role="tablist"
            aria-label="Choose a partner testimonial slide"
          >
            {filteredReviews.map((item, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show review ${idx + 1} of ${count} from ${item.reviewerName}`}
                  onClick={() => goToIndex(idx)}
                  className="py-2 px-0.5 inline-flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      isCurrent
                        ? 'w-7 bg-[#0f172a]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
