import React from 'react';
import { ArrowRight, CheckCircle2, Globe2, MapPin, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import {
  LOCATION_LANDING_PAGES,
  getLocationLandingBySlug,
  getServiceLandingBySlug,
} from '../seo/landingPagesData';

export function LocationLandingPage({ slug }: { slug: string }) {
  const { banners, projects, navigate, openEstimateModal } = useSite();
  const loc = getLocationLandingBySlug(slug);

  if (!loc) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Market Page Not Found</h1>
        <p className="text-slate-600 max-w-md mb-6">
          Brinotech serves enterprise teams worldwide across North America, Europe, Middle East, South Asia, and APAC.
        </p>
        <ActionButton variant="primary" size="md" showArrow href="/services">
          Explore Global Services
        </ActionButton>
      </div>
    );
  }

  const relatedServices = loc.relatedServiceSlugs
    .map((rs) => getServiceLandingBySlug(rs))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedLocations = loc.relatedLocationSlugs
    .map((rl) => getLocationLandingBySlug(rl))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const featuredProjects = projects.slice(0, 3);

  return (
    <div>
      <PageBanner
        kicker={loc.kicker}
        title={loc.heroHeadline}
        subtitle={loc.heroSubtitle}
        breadcrumbLabel={loc.shortLabel}
        bannerUrl={banners[loc.bannerKey] || banners.services}
      />

      {/* Regional Overview & Direct AEO Answer */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
                {loc.regionLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Senior Engineering Delivery for {loc.countryName}
              </h2>
              <p
                data-speakable="true"
                className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6"
              >
                {loc.aeoDirectAnswer}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
                    <Globe2 className="w-4 h-4" aria-hidden="true" />
                    <span>Timezone Collaboration</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mb-0 leading-snug">{loc.timezoneOverlap}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Compliance &amp; IP</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mb-0 leading-snug">{loc.complianceFocus}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal(loc.estimatePreset)}
                >
                  Book a 48h Architecture Scope
                </ActionButton>
                <ActionButton variant="outline-dark" size="md" href="/contact">
                  Contact Senior Desk
                </ActionButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[16/10] bg-slate-100 mb-5">
                <SmartImage
                  src={loc.imageUrl}
                  alt={loc.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#b45309]" aria-hidden="true" />
                  <span>Key Markets &amp; Cities</span>
                </h3>
                <p className="text-sm text-slate-700 mb-4">{loc.citiesServed.join(' · ')}</p>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Core Capabilities</h3>
                <ul className="space-y-2 mb-0">
                  {loc.capabilitiesHighlight.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Regional Priorities */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8 sm:mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              Market Focus
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
              What We Build for {loc.regionLabel} Teams
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              {loc.engagementModels}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {loc.localPriorities.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 h-full">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-0">{item.outcome}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      {featuredProjects.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
                  Global Track Record
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
                  201+ Delivered Systems Worldwide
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredProjects.map((proj) => (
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

      {/* FAQs + Cross Links */}
      <section id="landing-faq" className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              Regional FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">
              Working With Brinotech in {loc.countryName}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {loc.faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-0">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Dedicated Service Guides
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
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Other Global Markets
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
                <span className="text-sm text-slate-500">
                  ({LOCATION_LANDING_PAGES.length} dedicated regions)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
