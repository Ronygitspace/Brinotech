import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Pause,
  Play,
  Quote,
  Star,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveMediaUrl, type Project } from '../types';
import { Reveal, SmartImage } from './ui/MotionPrimitives';

type ReviewCategory = 'all' | 'ai' | 'mobile' | 'web-fintech' | 'operations';

interface TestimonialEntry {
  key: string;
  projectId: number | null;
  projectName: string;
  projectType: string;
  summary: string;
  techStack: string[];
  thumbnail: string | null;
  country: string;
  year: number | null;
  quote: string;
  reviewerName: string;
  reviewerRole: string;
  initials: string;
  rating: number;
  category: Exclude<ReviewCategory, 'all'>;
  estimatePreset: string;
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
    summary:
      'Delivered an end-to-end multi-vendor web and mobile commerce platform with streamlined checkout and inventory administration.',
    techStack: ['React', 'Node.js', 'Flutter', 'PostgreSQL'],
    thumbnail: null,
    country: 'Bangladesh',
    year: 2020,
    quote:
      'Working with Brinotech was a smooth and dependable experience. Their professionalism, adherence to milestones, and ability to translate requirements into production code make them a standout engineering partner.',
    reviewerName: 'Anis Majumdar',
    reviewerRole: 'Project Manager, BUET',
    initials: 'AM',
    rating: 5,
    category: 'web-fintech',
    estimatePreset: 'Web Engineering',
  },
  {
    key: 'fallback-insideshop',
    projectId: null,
    projectName: 'Inside Shop',
    projectType: 'eCommerce Platform (App & Web)',
    summary:
      'Built coordinated web and mobile storefronts with order tracking, fast product discovery, and seller fulfillment tools.',
    techStack: ['Flutter', 'Node.js', 'React', 'Redis'],
    thumbnail: null,
    country: 'Bangladesh',
    year: 2022,
    quote:
      'Brinotech understood our platform requirements accurately from day one. Their technical depth, UI craft, and commitment to handing over every milestone on schedule exceeded expectations.',
    reviewerName: 'Md. Yeasin',
    reviewerRole: 'Managing Director, Inside Shop',
    initials: 'MY',
    rating: 5,
    category: 'mobile',
    estimatePreset: 'Mobile App Development',
  },
  {
    key: 'fallback-fasttrading',
    projectId: null,
    projectName: 'Fast Trading & Engineering BD',
    projectType: 'Enterprise Web Platform',
    summary:
      'Launched a fast corporate showcase and B2B inquiry platform highlighting engineering capabilities and industrial product lines.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    thumbnail: null,
    country: 'Bangladesh',
    year: 2021,
    quote:
      'Partnering with Brinotech to build our industrial business platform was effortless and reliable. Their team delivered a polished, fast website that directly supported our commercial growth.',
    reviewerName: 'Md. Rabiul Islam',
    reviewerRole: 'Fast Trading & Engineering BD',
    initials: 'RI',
    rating: 5,
    category: 'operations',
    estimatePreset: 'Custom Software',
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

function getEstimatePreset(project: Project, category: Exclude<ReviewCategory, 'all'>): string {
  const haystack = `${project.type || ''} ${project.name || ''}`.toLowerCase();
  if (haystack.includes('rag') || haystack.includes('llm')) return 'Private LLM & RAG';
  if (category === 'ai') return 'AI Agent Development';
  if (category === 'mobile') return 'Mobile App Development';
  if (category === 'operations') return 'Custom Software';
  return 'Web Engineering';
}

function cleanQuote(raw: string): string {
  return raw
    .replace(/\.([A-Za-z])/g, '. $1')
    .replace(/!{2,}/g, '!')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function shortSummary(raw: string): string {
  const text = raw.replace(/\s+/g, ' ').trim();
  if (text.length <= 185) return text;
  const firstSentenceEnd = text.indexOf('. ');
  if (firstSentenceEnd > 55 && firstSentenceEnd <= 195) {
    return text.slice(0, firstSentenceEnd + 1);
  }
  return `${text.slice(0, 180).replace(/\s+\S*$/, '')}...`;
}

function extractTechStack(raw?: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 4);
}

function extractCountryName(raw: string): string {
  const idx = raw.indexOf('(');
  return (idx > 0 ? raw.slice(0, idx) : raw).trim();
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

const AUTOPLAY_INTERVAL_MS = 7500;

export interface ClientTestimonialsCarouselProps {
  id?: string;
  sectionClassName?: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
}

export function ClientTestimonialsCarousel({
  id = 'client-testimonials',
  sectionClassName = 'py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100',
  kicker = 'Client Endorsements & Success Stories',
  title = 'What Our Enterprise Partners Say',
  subtitle = 'Verified delivery reviews and shipped case studies from banking, healthcare, SaaS, logistics, and commerce teams across Europe, the Middle East, and Asia.',
}: ClientTestimonialsCarouselProps) {
  const { projects, navigate, openEstimateModal } = useSite();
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
        const category = classifyReview(p);
        return {
          key: `proj-${p.id}`,
          projectId: p.id,
          projectName: p.name,
          projectType: (p.type || 'Custom Software').trim(),
          summary: shortSummary(String(p.summary || '')),
          techStack: extractTechStack(p.technologies_used),
          thumbnail: p.project_thumbnail ? resolveMediaUrl(p.project_thumbnail) : null,
          country: (p.client_country || 'Global').trim(),
          year: p.year ?? null,
          quote: cleanQuote(String(p.project_reviewer_testimonial || '')),
          reviewerName,
          reviewerRole,
          initials: getInitials(reviewerName),
          rating: 5,
          category,
          estimatePreset: getEstimatePreset(p, category),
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
    return FILTER_TABS.map((tab) => ({
      ...tab,
      count:
        tab.id === 'all'
          ? allReviews.length
          : allReviews.filter((r) => r.category === tab.id).length,
    })).filter((tab) => tab.count > 0);
  }, [allReviews]);

  const filteredReviews = useMemo(() => {
    if (activeCategory === 'all') return allReviews;
    const matches = allReviews.filter((r) => r.category === activeCategory);
    return matches.length > 0 ? matches : allReviews;
  }, [activeCategory, allReviews]);

  const count = filteredReviews.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeReview = filteredReviews[safeIndex] || allReviews[0];

  const uniqueCountries = useMemo(() => {
    return new Set(allReviews.map((r) => extractCountryName(r.country)).filter(Boolean)).size;
  }, [allReviews]);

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

  const autoplayRunning = isAutoPlaying && !isHoverPaused && !prefersReducedMotion && count > 1;

  useEffect(() => {
    if (!autoplayRunning) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        goNext();
      }
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoplayRunning, goNext]);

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
      id={id}
      aria-roledescription="carousel"
      aria-label="Enterprise partner testimonials and success stories"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoverPaused(false);
        }
      }}
      className={sectionClassName}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Live Partner Rating & Footprint Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <Reveal className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              {kicker}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">{subtitle}</p>
          </Reveal>

          <Reveal delay={0.05} className="shrink-0">
            <div className="flex flex-wrap items-center gap-5 sm:gap-6 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold text-slate-900 tabular-nums leading-none">
                  {avgRating}
                </span>
                <div>
                  <div className="mb-1">
                    <StarRating rating={5} />
                  </div>
                  <p className="text-xs font-semibold text-slate-600 mb-0 tabular-nums">
                    {allReviews.length} Partner Reviews
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-9 w-px bg-slate-200" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#0f172a] text-[#fbac3b] flex items-center justify-center shrink-0">
                  <Globe2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 tabular-nums leading-tight mb-0">
                    {uniqueCountries}+ Countries
                  </p>
                  <p className="text-xs font-medium text-slate-600 mb-0">
                    Global Enterprise Reach
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive Category Tabs & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Filter partner reviews by solution area"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full border border-slate-200/70"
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
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`${id}-active-tab`}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#0f172a] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        active ? 'text-[#fbac3b]' : 'text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-600 tabular-nums mr-1.5">
              <strong className="text-slate-900">{formatCounter(safeIndex + 1)}</strong>
              <span className="mx-1 text-slate-400">/</span>
              {formatCounter(count)}
            </span>

            {!prefersReducedMotion && count > 1 && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'}
                aria-pressed={!isAutoPlaying}
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#fbac3b] hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            )}

            <button
              type="button"
              onClick={goPrev}
              disabled={count <= 1}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[#fbac3b] hover:bg-[#fbac3b] hover:text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={count <= 1}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[#fbac3b] hover:bg-[#fbac3b] hover:text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Asymmetric Carousel Stage: Spotlight Review + Success Story | Full Partner Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Primary Spotlight Slide */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className={`${
              count > 1 ? 'lg:col-span-8' : 'lg:col-span-12'
            } relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between min-h-[380px] select-none touch-pan-y`}
            aria-live="polite"
            aria-atomic="true"
          >
            {/* Autoplay Progress Hairline */}
            <div className="h-1 w-full bg-slate-100 overflow-hidden" aria-hidden="true">
              {autoplayRunning ? (
                <motion.div
                  key={`${activeReview.key}-${safeIndex}-${activeCategory}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-[#fbac3b]"
                />
              ) : (
                <div
                  className="h-full bg-[#0f172a] transition-all duration-300"
                  style={{ width: `${((safeIndex + 1) / Math.max(1, count)) * 100}%` }}
                />
              )}
            </div>

            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between flex-1">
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
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <StarRating rating={activeReview.rating} />
                        <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                          {activeReview.rating.toFixed(1)}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          &middot;
                        </span>
                        <span className="text-xs font-semibold text-slate-700">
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
                      </div>

                      <Quote className="w-6 h-6 text-[#fbac3b] shrink-0" aria-hidden="true" />
                    </div>

                    {/* Primary Partner Quote */}
                    <blockquote className="text-lg sm:text-xl lg:text-[22px] font-medium text-slate-900 leading-[1.58] tracking-[-0.01em] mb-6">
                      &ldquo;{activeReview.quote}&rdquo;
                    </blockquote>

                    {/* Paired Enterprise Success Story Snapshot */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 mb-6">
                      <div className="flex flex-col sm:flex-row gap-4 items-start">
                        {activeReview.thumbnail && (
                          <div className="w-full sm:w-32 aspect-[16/10] rounded-lg overflow-hidden border border-slate-200 bg-slate-900 shrink-0">
                            <SmartImage
                              src={activeReview.thumbnail}
                              alt={`${activeReview.projectName} platform preview`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-1">
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#b45309]">
                              Success Story
                            </span>
                            <span className="text-slate-300" aria-hidden="true">
                              &middot;
                            </span>
                            <span className="text-xs font-medium text-slate-600">
                              {activeReview.projectType}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-1 leading-snug">
                            {activeReview.projectName}
                          </h3>
                          {activeReview.summary && (
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2.5">
                              {activeReview.summary}
                            </p>
                          )}
                          {activeReview.techStack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {activeReview.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 rounded-md border border-slate-200 bg-white text-[11px] font-semibold text-slate-700"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Attribution + Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-200/80">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-full bg-[#0f172a] text-[#fbac3b] font-bold text-sm flex items-center justify-center shrink-0"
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

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEstimateModal(activeReview.estimatePreset)}
                        className="px-3.5 py-2 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Scope Similar Build
                      </button>

                      {activeReview.projectId && (
                        <a
                          href={`/projects/${activeReview.projectId}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/projects/${activeReview.projectId}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#b45309] hover:text-slate-900 transition-colors whitespace-nowrap"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* Dark Navy Interactive Partner Directory Queue */}
          {count > 1 && (
            <div className="lg:col-span-4 rounded-2xl bg-[#0b1120] text-white p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-col min-h-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-0">
                    Partner Directory
                  </p>
                  <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                    {count} stories
                  </span>
                </div>

                <div
                  className="flex flex-col gap-1.5 overflow-y-auto max-h-[380px] pr-1"
                  role="listbox"
                  aria-label="Jump to any partner review"
                >
                  {filteredReviews.map((review, idx) => {
                    const isCurrent = idx === safeIndex;
                    return (
                      <button
                        key={review.key}
                        type="button"
                        role="option"
                        aria-selected={isCurrent}
                        onClick={() => goToIndex(idx)}
                        className={`group w-full rounded-xl p-3 text-left transition-all cursor-pointer border ${
                          isCurrent
                            ? 'bg-white/10 border-[#fbac3b]/70'
                            : 'bg-transparent border-white/5 hover:bg-white/5 hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              isCurrent
                                ? 'bg-[#fbac3b] text-[#0f172a]'
                                : 'bg-white/10 text-slate-200 group-hover:text-white'
                            }`}
                            aria-hidden="true"
                          >
                            {review.initials}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <p
                                className={`text-sm font-bold mb-0 truncate transition-colors ${
                                  isCurrent
                                    ? 'text-[#fbac3b]'
                                    : 'text-white group-hover:text-[#fbac3b]'
                                }`}
                              >
                                {review.reviewerName}
                              </p>
                              <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                                {review.year || ''}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 mb-0.5 truncate">
                              {review.projectName}
                            </p>
                            <p className="text-[11px] text-slate-400 mb-0 truncate">
                              {extractCountryName(review.country)}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <a
                  href="/portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/portfolio');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#fbac3b] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore All Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Swipe or use &larr; &rarr;
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Slide Indicator Strip */}
        {count > 1 && (
          <div
            className="flex items-center justify-center gap-2 mt-6"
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
