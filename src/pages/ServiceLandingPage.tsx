import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import {
  SERVICE_EDITORIAL,
  ServiceInteractiveModule,
} from '../components/ServiceShowcaseModules';
import { WebEngineeringGallery } from '../components/WebEngineeringUiShowcase';
import { PrivateRagGallery } from '../components/PrivateRagUiShowcase';
import { VoiceAgentGallery } from '../components/VoiceAgentUiShowcase';
import { InlineProjectEstimator } from '../components/InlineProjectEstimator';
import {
  LOCATION_LANDING_PAGES,
  SERVICE_LANDING_PAGES,
  getLocationLandingBySlug,
  getServiceLandingBySlug,
} from '../seo/landingPagesData';

export function ServiceLandingPage({ slug }: { slug: string }) {
  const { projects, navigate, openEstimateModal } = useSite();
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const srv = getServiceLandingBySlug(slug);

  if (!srv) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Service Not Found</h1>
        <p className="text-slate-600 max-w-md mb-6">
          Explore our full engineering catalog for custom software, Private LLM &amp; RAG, AI automation, mobile apps, and web engineering.
        </p>
        <ActionButton variant="primary" size="md" showArrow href="/services">
          View All Services
        </ActionButton>
      </div>
    );
  }

  const editorial = SERVICE_EDITORIAL[srv.slug] || SERVICE_EDITORIAL['custom-software'];

  // Only display genuinely matched case studies for this exact discipline
  const matchedProjects = projects
    .filter((p) => {
      const hay = `${p.name} ${p.type} ${p.summary} ${p.technologies_used}`.toLowerCase();
      return srv.projectMatchKeywords.some((kw) => hay.includes(kw));
    })
    .slice(0, 3);

  const relatedServices = srv.relatedServiceSlugs
    .map((rs) => getServiceLandingBySlug(rs))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedLocations = srv.relatedLocationSlugs
    .map((rl) => getLocationLandingBySlug(rl))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-white">
      {/* Bespoke Service Hero Banner */}
      <PageBanner
        kicker={srv.kicker}
        title={srv.heroHeadline}
        subtitle={srv.heroSubtitle}
        breadcrumbLabel={srv.shortName}
        bannerUrl={editorial.visuals.heroBanner}
      />

      {/* Full-Width Key Facts Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="py-5 pr-4 border-b border-r border-slate-200 lg:border-b-0 lg:pr-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Typical Timeline
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums mb-0">
                {srv.timeline}
              </p>
            </div>
            <div className="py-5 pl-4 border-b border-slate-200 lg:border-b-0 lg:border-r lg:px-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Indicative Budget
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums mb-0">
                {srv.priceRange}
              </p>
            </div>
            <div className="py-5 pr-4 border-r border-slate-200 lg:px-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {editorial.primaryMetricLabel}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-[#b45309] mb-0">
                {editorial.primaryMetricValue}
              </p>
            </div>
            <div className="py-5 pl-4 lg:pl-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Code Ownership
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 mb-0">
                100% Client IP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Overview + Editorial Primary Visual */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2.5">
                  {editorial.overviewKicker}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-[1.14] [text-wrap:balance] mb-5">
                  {editorial.overviewTitle}
                </h2>
                <p
                  data-speakable="true"
                  className="text-base sm:text-lg text-slate-700 leading-relaxed mb-7 max-w-2xl"
                >
                  {srv.aeoDirectAnswer}
                </p>

                <div className="pt-6 border-t border-slate-200 mb-8">
                  <h3 className="text-sm font-bold text-slate-900 mb-4">
                    What You Get
                  </h3>
                  <ul className="space-y-3 mb-0">
                    {srv.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#b45309] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal(srv.estimatePreset)}
                >
                  {editorial.ctaLabel}
                </ActionButton>
                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-[#b45309] transition-colors cursor-pointer"
                >
                  Browse Verified Work
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-full min-h-[320px] aspect-[4/3] lg:aspect-auto">
                <SmartImage
                  src={editorial.visuals.primary.src}
                  alt={editorial.visuals.primary.alt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-1">
                    {editorial.visuals.primary.label}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed mb-0 max-w-lg">
                    {editorial.visuals.primary.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dedicated Visual Showcase Gallery (Unique Imagery Per Service) */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                {editorial.galleryKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-0 [text-wrap:balance]">
                {editorial.galleryTitle}
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm mb-0 leading-relaxed">
              {editorial.gallerySubtitle}
            </p>
          </Reveal>

          {srv.slug === 'web-engineering' ? (
            <WebEngineeringGallery />
          ) : srv.slug === 'private-llm-rag' ? (
            <PrivateRagGallery />
          ) : srv.slug === 'ai-voice-agents' ? (
            <VoiceAgentGallery />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <Reveal className="lg:col-span-7">
                <figure className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0b1120] h-full min-h-[260px] aspect-[16/10] lg:aspect-auto m-0">
                  <SmartImage
                    src={editorial.visuals.gallery[0].src}
                    alt={editorial.visuals.gallery[0].alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/30 to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
                      {editorial.visuals.gallery[0].label}
                    </p>
                    <p className="text-sm text-slate-100 leading-relaxed mb-0 max-w-xl">
                      {editorial.visuals.gallery[0].caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.05} className="lg:col-span-5">
                <figure className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0b1120] h-full min-h-[260px] aspect-[4/3] lg:aspect-auto m-0">
                  <SmartImage
                    src={editorial.visuals.gallery[1].src}
                    alt={editorial.visuals.gallery[1].alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/30 to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
                      {editorial.visuals.gallery[1].label}
                    </p>
                    <p className="text-sm text-slate-100 leading-relaxed mb-0">
                      {editorial.visuals.gallery[1].caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Interactive Module & Service-Specific Pricing Tiers */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ServiceInteractiveModule slug={srv.slug} />

          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                  Indicative Pricing
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-0">
                  {srv.shortName} Packages
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-0">
                Milestone-based billing — no per-seat licenses
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {editorial.tiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
                    tier.highlight
                      ? 'bg-[#0b1120] border-[#0b1120] text-white'
                      : 'bg-slate-50/70 border-slate-200 text-slate-900'
                  }`}
                >
                  <div className={`h-1 w-full ${tier.highlight ? 'bg-[#fbac3b]' : 'bg-transparent'}`} aria-hidden="true" />
                  <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className={`text-base font-extrabold mb-0 ${tier.highlight ? 'text-white' : 'text-slate-900'}`}>
                          {tier.name}
                        </h3>
                        {tier.highlight && (
                          <span className="text-[11px] font-bold text-[#fbac3b]">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className={`text-3xl font-extrabold tracking-tight tabular-nums mb-1 ${tier.highlight ? 'text-white' : 'text-slate-900'}`}>
                        {tier.price}
                      </p>
                      <p className={`text-xs font-semibold tabular-nums mb-4 ${tier.highlight ? 'text-[#fbac3b]' : 'text-[#b45309]'}`}>
                        {tier.timeline}
                      </p>
                      <p className={`text-sm leading-relaxed mb-6 ${tier.highlight ? 'text-slate-300' : 'text-slate-600'}`}>
                        {tier.scope}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEstimateModal(srv.estimatePreset)}
                      className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-bold leading-snug transition-colors cursor-pointer ${
                        tier.highlight
                          ? 'bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a]'
                          : 'bg-white border border-slate-300 hover:border-slate-900 text-slate-900'
                      }`}
                    >
                      Estimate {tier.name}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10">
              <InlineProjectEstimator
                slug={srv.slug}
                serviceName={srv.shortName}
                estimatePreset={srv.estimatePreset}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Use Cases */}
      <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-9">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
              {editorial.useCaseKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
              {editorial.useCaseTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0 leading-relaxed">
              {editorial.useCaseSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {srv.useCases.map((uc, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <Reveal key={uc.title} delay={idx * 0.03} className={spanClass}>
                  <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 h-full flex flex-col justify-between">
                    <div>
                      <span className="block font-[var(--font-mono)] text-xs font-bold text-[#b45309] tabular-nums mb-3">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2.5 leading-snug">
                        {uc.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-0 max-w-xl">
                        {uc.outcome}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connected 5-Phase Delivery Roadmap + Stack & Compliance Ledger */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
              {editorial.phaseKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-0 [text-wrap:balance]">
              {editorial.phaseTitle}
            </h2>
          </Reveal>

          <div className="relative mb-14 sm:mb-18">
            <div className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-slate-200" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
              {editorial.phases.map((phase, idx) => (
                <Reveal key={phase.step} delay={idx * 0.03}>
                  <article id={`phase-${phase.step}`} className="relative pt-1">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0b1120] text-[#fbac3b] font-[var(--font-mono)] text-xs font-bold tabular-nums mb-4 relative z-10">
                      {phase.step}
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900 mb-2 leading-snug">
                      {phase.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                      {phase.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Stack & Compliance Clean Hairline Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-slate-200">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                Core Technologies
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                {editorial.stackTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {editorial.stackSubtitle}
              </p>
              <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-loose mb-0">
                {srv.techStack.join('  ·  ')}
              </p>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                Security &amp; Governance
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
                {editorial.complianceTitle}
              </h2>
              <ul className="space-y-2.5 mb-0">
                {srv.compliancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#b45309] shrink-0 mt-1" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strictly Matched Case Studies */}
      {matchedProjects.length > 0 && (
        <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                  Verified Work
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
                  {srv.shortName} Case Studies
                </h2>
              </div>
              <a
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/portfolio');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#b45309] hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {matchedProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={`/projects/${proj.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${proj.id}`);
                  }}
                  className="group block rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-[#d97706] transition-colors"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={proj.project_thumbnail || editorial.visuals.primary.src}
                      alt={proj.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#b45309] mb-1">
                      {proj.type || 'Custom Platform'}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-[#b45309] transition-colors">
                      {proj.name}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-0">{proj.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive FAQ Accordion + Cross-Links */}
      <section id="landing-faq" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
            <Reveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                Questions Answered
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3 [text-wrap:balance]">
                {editorial.faqTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-0">
                Straight answers before you reach out.
              </p>
            </Reveal>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {srv.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base font-bold text-slate-900 group-hover:text-[#b45309] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#b45309]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed pb-5 mb-0 max-w-3xl">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Related Capabilities
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                {relatedServices.map((rs) => (
                  <a
                    key={rs.slug}
                    href={rs.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(rs.path);
                    }}
                    className="text-sm font-semibold text-slate-900 hover:text-[#b45309] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{rs.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#b45309]" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="text-sm font-semibold text-[#b45309] hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  All {SERVICE_LANDING_PAGES.length} Services
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Global Markets We Serve
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                {relatedLocations.map((rl) => (
                  <a
                    key={rl.slug}
                    href={rl.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(rl.path);
                    }}
                    className="text-sm font-semibold text-slate-900 hover:text-[#b45309] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <span>{rl.regionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#b45309]" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="/locations/dhaka-bangladesh"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/locations/dhaka-bangladesh');
                  }}
                  className="text-sm font-semibold text-[#b45309] hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  All {LOCATION_LANDING_PAGES.length} Markets
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focused Bottom CTA Band */}
      <section className="relative overflow-hidden bg-[#0b1120] py-16 sm:py-20 text-white">
        <img
          src={editorial.visuals.heroBanner}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none select-none"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1120] via-[#0b1120]/90 to-[#0b1120]/80" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3 [text-wrap:balance]">
              {editorial.ctaBandTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-0">
              {editorial.ctaBandSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <ActionButton
              variant="primary"
              size="lg"
              showArrow
              onClick={() => openEstimateModal(srv.estimatePreset)}
            >
              {editorial.ctaLabel}
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
