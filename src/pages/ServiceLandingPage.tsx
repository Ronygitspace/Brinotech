import React from 'react';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import {
  DELIVERY_PHASES,
  LOCATION_LANDING_PAGES,
  SERVICE_LANDING_PAGES,
  getLocationLandingBySlug,
  getServiceLandingBySlug,
} from '../seo/landingPagesData';

export function ServiceLandingPage({ slug }: { slug: string }) {
  const { banners, projects, navigate, openEstimateModal } = useSite();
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

  const matchedProjects = projects
    .filter((p) => {
      const hay = `${p.name} ${p.type} ${p.summary} ${p.technologies_used}`.toLowerCase();
      return srv.projectMatchKeywords.some((kw) => hay.includes(kw));
    })
    .slice(0, 3);
  const displayProjects = matchedProjects.length >= 2 ? matchedProjects : projects.slice(0, 3);

  const relatedServices = srv.relatedServiceSlugs
    .map((rs) => getServiceLandingBySlug(rs))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedLocations = srv.relatedLocationSlugs
    .map((rl) => getLocationLandingBySlug(rl))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      <PageBanner
        kicker={srv.kicker}
        title={srv.heroHeadline}
        subtitle={srv.heroSubtitle}
        breadcrumbLabel={srv.shortName}
        bannerUrl={banners[srv.bannerKey] || banners.services}
      />

      {/* AEO Direct Answer + Commercial Snapshot */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
                Executive Overview
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                {srv.name} Built for Production Scale
              </h2>
              <p
                data-speakable="true"
                className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6"
              >
                {srv.aeoDirectAnswer}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>Typical Timeline</span>
                  </div>
                  <p className="text-lg font-extrabold text-slate-900 mb-0.5">{srv.timeline}</p>
                  <p className="text-xs text-slate-600 mb-0">Indicative scope: {srv.priceRange}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>IP &amp; Security</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 mb-0.5">100% Client IP Ownership</p>
                  <p className="text-xs text-slate-600 mb-0">Mutual NDA upfront &middot; 48h scope SLA</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal(srv.estimatePreset)}
                >
                  Request 48h Architecture Scope
                </ActionButton>
                <ActionButton variant="outline-dark" size="md" href="/portfolio">
                  Browse Case Studies
                </ActionButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[16/10] bg-slate-100 mb-5">
                <SmartImage
                  src={srv.imageUrl}
                  alt={srv.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-base font-bold text-slate-900 mb-3">Key Deliverables</h3>
                <ul className="space-y-2.5 mb-0">
                  {srv.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Enterprise Use Cases */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8 sm:mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              Real-World Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
              High-ROI Use Cases for {srv.shortName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              Engineered for {srv.idealFor}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {srv.useCases.map((uc, idx) => (
              <Reveal key={uc.title} delay={idx * 0.04}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 h-full">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{uc.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-0">{uc.outcome}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack + Compliance + 5-Phase Delivery */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16">
            <Reveal className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
                Production Stack
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                Technologies We Deploy
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                Every system is architected with mature, maintainable tools chosen for reliability, security, and hiring continuity.
              </p>
              <div className="flex flex-wrap gap-2">
                {srv.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
                Governance &amp; Security
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                Compliance, Privacy &amp; Ownership
              </h2>
              <ul className="space-y-3 mb-0">
                {srv.compliancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <ShieldCheck className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="max-w-2xl mb-7 sm:mb-9">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              5-Phase Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
              How We Deliver {srv.shortName}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {DELIVERY_PHASES.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 0.04}>
                <article
                  id={`phase-${phase.step}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 h-full"
                >
                  <span className="block font-[var(--font-mono)] text-xs font-bold text-[#b45309] mb-2">
                    Phase {phase.step}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug">{phase.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-0">{phase.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {displayProjects.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                  Proof of Execution
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
                  Selected Client Case Studies
                </h2>
              </div>
              <a
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/portfolio');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#b45309] hover:text-slate-900 transition-colors"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {displayProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={`/projects/${proj.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${proj.id}`);
                  }}
                  className="group block rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-[#fbac3b] hover:shadow-md transition-all"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={proj.project_thumbnail || '/static/images/portfolio/1.jpg'}
                      alt={proj.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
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

      {/* FAQ Section (Synced with FAQPage Schema) */}
      <section id="landing-faq" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
              {srv.name} FAQs
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {srv.faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-0">{faq.answer}</p>
              </article>
            ))}
          </div>

          {/* Internal SEO Cross-Links */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Related Capabilities
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {relatedServices.map((rs) => (
                  <a
                    key={rs.slug}
                    href={rs.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(rs.path);
                    }}
                    className="text-sm font-semibold text-[#b45309] hover:text-slate-900 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{rs.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                >
                  All {SERVICE_LANDING_PAGES.length} Services
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Global Markets We Serve
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {relatedLocations.map((rl) => (
                  <a
                    key={rl.slug}
                    href={rl.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(rl.path);
                    }}
                    className="text-sm font-semibold text-[#b45309] hover:text-slate-900 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{rl.regionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="/locations/dhaka-bangladesh"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/locations/dhaka-bangladesh');
                  }}
                  className="text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                >
                  All {LOCATION_LANDING_PAGES.length} Markets
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
