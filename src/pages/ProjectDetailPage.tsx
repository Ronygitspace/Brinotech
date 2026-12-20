import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, CheckSquare, ChevronLeft, ChevronRight, FileText, Layers, X, ZoomIn } from 'lucide-react';
import { resolveMediaUrl } from '../types';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';

export function ProjectDetailPage({ projectId }: { projectId: number }) {
  const { projects, banners, openEstimateModal } = useSite();
  const project = projects.find((p) => p.id === projectId);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const screenshots: string[] = [];
  if (project) {
    for (let i = 1; i <= 9; i++) {
      const val = project[`project_screenshot_${i}` as keyof typeof project] as string | null;
      if (val) screenshots.push(resolveMediaUrl(val));
    }
  }

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, screenshots.length]);

  if (!project) {
    return (
      <div>
        <PageBanner
          kicker="Portfolio"
          title="Project Not Found"
          breadcrumbLabel="Not Found"
          bannerUrl={banners.portfolio}
        />
        <section className="py-24 text-center">
          <p className="text-slate-600 mb-6">The requested case study could not be located.</p>
          <ActionButton variant="primary" size="md" href="/portfolio">
            Back to Portfolio
          </ActionButton>
        </section>
      </div>
    );
  }

  const pTypeLow = String(project.type || '').toLowerCase();
  let estPreset = 'Web Engineering';
  if (pTypeLow.includes('rag') || pTypeLow.includes('llm')) estPreset = 'Private LLM & RAG';
  else if (pTypeLow.includes('voice') || pTypeLow.includes('ai ') || pTypeLow.includes('automation'))
    estPreset = 'AI Agent Development';
  else if (pTypeLow.includes('mobile') || pTypeLow.includes('app')) estPreset = 'Mobile App Development';
  else if (pTypeLow.includes('treasury') || pTypeLow.includes('fintech')) estPreset = 'Custom Software';

  const thumbSrc = resolveMediaUrl(project.project_thumbnail, '/static/images/portfolio/1.jpg');

  const reviewerParts = String(project.project_reviewer_name || 'Client')
    .replace(/^(Dr\.|Mr\.|Ms\.|Md\.?)\s+/i, '')
    .trim()
    .split(/\s+/);
  const reviewerInitials = (
    (reviewerParts[0] ? reviewerParts[0][0] : 'C') +
    (reviewerParts[1] ? reviewerParts[1][0] : '')
  ).toUpperCase();

  return (
    <div>
      <PageBanner
        kicker="Client Case Study"
        title={project.name}
        breadcrumbLabel={project.name}
        bannerUrl={banners.portfolio}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center mb-12 sm:mb-16">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.12)] bg-slate-100 aspect-[4/3]">
                <SmartImage
                  src={thumbSrc}
                  alt={project.name}
                  fallbackTitle={project.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                Client Project
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">{project.name}</h2>

              <dl className="space-y-3 text-sm border-y border-slate-200 py-4 sm:py-5 mb-6 sm:mb-7">
                {project.client_country && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                    <dt className="font-semibold text-slate-500 shrink-0">Client Location</dt>
                    <dd className="font-bold text-slate-900 sm:text-right">{project.client_country}</dd>
                  </div>
                )}
                {project.type && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                    <dt className="font-semibold text-slate-500 shrink-0">Project Type</dt>
                    <dd className="font-bold text-slate-900 sm:text-right">{project.type}</dd>
                  </div>
                )}
                {project.project_reviewer_name && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                    <dt className="font-semibold text-slate-500 shrink-0">Client Stakeholder</dt>
                    <dd className="font-bold text-slate-900 sm:text-right">
                      {project.project_reviewer_name}
                      {project.project_reviewer_occupation ? ` — ${project.project_reviewer_occupation}` : ''}
                    </dd>
                  </div>
                )}
                {project.year && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                    <dt className="font-semibold text-slate-500 shrink-0">Delivered</dt>
                    <dd className="font-bold text-slate-900 tabular-nums sm:text-right">{project.year}</dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal(estPreset)}
                >
                  Request Similar Build
                </ActionButton>
                <ActionButton variant="outline-dark" size="md" href="/portfolio">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  All Projects
                </ActionButton>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                icon: FileText,
                title: 'Project Summary',
                text: project.summary || 'Custom digital solution delivered by Brinotech.',
              },
              {
                icon: Layers,
                title: 'Technology Stack',
                text: project.technologies_used || 'Modern full-stack web & mobile architecture',
              },
              {
                icon: CheckSquare,
                title: 'Key Deliverables',
                text: project.project_features || 'Responsive UI, secure backend, and scalable deployment',
              },
            ].map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <Reveal key={spec.title} delay={idx * 0.06} className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-3">{spec.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mb-0">{spec.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {screenshots.length > 0 && (
        <section className="py-16 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="mb-8">
              <h3 className="text-2xl font-extrabold text-slate-900">Project Screenshots</h3>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {screenshots.map((src, idx) => (
                <Reveal key={src} delay={(idx % 3) * 0.05}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm cursor-pointer block text-left"
                  >
                    <SmartImage
                      src={src}
                      alt={`${project.name} screenshot ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-11 h-11 rounded-full bg-white text-slate-900 inline-flex items-center justify-center shadow-lg">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.project_reviewer_testimonial && (
        <section className="py-16 bg-slate-100/70 border-t border-slate-200/70">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">Client Perspective</h2>
              <div className="w-14 h-14 rounded-full bg-slate-900 text-[#fbac3b] font-[var(--font-display)] font-bold text-lg flex items-center justify-center mx-auto mb-3">
                {reviewerInitials}
              </div>
              <h6 className="text-base font-bold text-slate-900 mb-0.5">{project.project_reviewer_name || ''}</h6>
              <p className="text-xs font-medium text-slate-500 mb-6">{project.project_reviewer_occupation || ''}</p>
              <blockquote className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal mb-0">
                &ldquo;{project.project_reviewer_testimonial}&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && screenshots[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + screenshots.length) % screenshots.length)
                  }
                  aria-label="Previous screenshot"
                  className="absolute bottom-5 left-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % screenshots.length)}
                  aria-label="Next screenshot"
                  className="absolute bottom-5 right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
            <motion.img
              key={screenshots[lightboxIdx]}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              src={screenshots[lightboxIdx]}
              alt={`${project.name} screenshot ${lightboxIdx + 1}`}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[76vh] sm:max-h-[86vh] rounded-xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
