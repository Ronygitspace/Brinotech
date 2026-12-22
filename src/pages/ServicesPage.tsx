import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CloudUpload,
  Headphones,
  Laptop,
  Lock,
  Mic,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import { DeliveryProcessAnimated } from '../components/DeliveryProcessAnimated';
import { TechStackMatrix } from '../components/TechStackMatrix';
import { AiEngineeringBlueprint } from '../components/AiEngineeringBlueprint';
import { ClientTestimonialsCarousel } from '../components/ClientTestimonialsCarousel';
import { GLOBAL_HUBS, SERVICE_FAQS } from '../seo/seoConfig';
import { LOCATION_LANDING_PAGES } from '../seo/landingPagesData';

const SERVICES_LIST = [
  {
    num: '01',
    id: 'custom-software',
    serviceType: 'Enterprise & Bespoke Software Engineering',
    title: 'Custom Software Development',
    desc: 'Whether you need a specialized internal operations platform or an enterprise automation system, we architect and deliver secure, UX-optimized web and backend applications engineered around your exact workflows.',
    img: '/static/images/service/service-1.jpg',
    features: [] as string[],
    guideLinks: [{ label: 'Explore Custom Software Guide', path: '/services/custom-software' }],
    reverse: false,
  },
  {
    num: '02',
    id: 'web-engineering',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    title: 'Advanced Web Engineering',
    desc: 'We build complex web applications where off-the-shelf templates fall short—from multi-tenant SaaS platforms and real-time client portals to custom headless commerce storefronts, financial ledgers, and deep ERP integrations.',
    img: '/static/images/service/service-3.jpg',
    features: [
      'Multi-Tenant SaaS & Distributed Microservice Architectures',
      'Bespoke Headless Commerce, Multi-Currency & ERP/SAP Sync',
      'Real-Time WebSockets, Audit Ledgers & Enterprise Security',
    ],
    guideLinks: [{ label: 'Explore Web Engineering Guide', path: '/services/web-engineering' }],
    reverse: true,
  },
  {
    num: '03',
    id: 'ai-agents',
    serviceType: 'Enterprise Voice AI & Autonomous Workflow Automation',
    title: 'AI Agent Development',
    desc: 'We architect and deploy autonomous AI voice agents and end-to-end workflow automation for high-volume enterprise operations. Our agents connect directly to your CRM, ERP, calendars, order systems, and phone lines with deterministic guardrails, audit logging, and live human handoff.',
    img: '/src/assets/images/stock_zurich_voice_studio_1796981654159.jpg',
    features: [
      'Inbound & Outbound AI Voice Agents (SIP, Twilio, Multilingual)',
      'Autonomous AI Workflow Automation (CRM, ERP, Email & Internal Ops)',
      'Tool-Calling Actions for Booking, Refunds & Lead Qualification',
    ],
    guideLinks: [
      { label: 'AI Automation Workflows', path: '/services/ai-automation-workflows' },
      { label: 'AI Voice Agents', path: '/services/ai-voice-agents' },
    ],
    reverse: false,
  },
  {
    num: '04',
    id: 'mobile-apps',
    serviceType: 'Native iOS, Android & Cross-Platform App Development',
    title: 'Mobile App Development',
    desc: 'From concept to App Store and Play Store launch, we craft native and cross-platform iOS and Android applications—including mobile commerce apps, field-operations suites, and consumer platforms engineered for speed and offline reliability.',
    img: '/static/images/service/service-2.jpg',
    features: [] as string[],
    guideLinks: [{ label: 'Explore Mobile Apps Guide', path: '/services/mobile-apps' }],
    reverse: true,
  },
  {
    num: '05',
    id: 'private-rag',
    serviceType: 'Private Large Language Model & Vector Search Architecture',
    title: 'Private LLM & RAG Systems',
    desc: 'Put institutional knowledge to work without exposing sensitive company data to public third-party APIs. We deploy private Retrieval-Augmented Generation (RAG) and self-hosted LLM pipelines inside your isolated cloud VPC or on-premise servers.',
    img: '/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg',
    features: [
      'Air-Gapped & Private VPC Model Hosting (Zero External Retention)',
      'Hybrid Vector + Keyword Search Over PDFs, Policies & SQL Data',
      'Inline Source Citations, RBAC Permissions & Full Audit Logs',
    ],
    guideLinks: [{ label: 'Explore Private LLM & RAG Guide', path: '/services/private-llm-rag' }],
    reverse: false,
  },
];

const STAFFING_ITEMS = [
  { icon: SlidersHorizontal, label: 'Flexible Engagement Models' },
  { icon: Laptop, label: 'Custom Software Development' },
  { icon: Mic, label: 'AI Voice & Workflow Automation' },
  { icon: Smartphone, label: 'Mobile Engineering (iOS & Android)' },
  { icon: CheckCircle2, label: 'Automated QA & Security Audits' },
  { icon: Lock, label: 'Private LLM & RAG Systems' },
  { icon: Headphones, label: 'Integrated & Dedicated Teams' },
  { icon: BarChart3, label: 'Data Engineering & Analytics' },
  { icon: CloudUpload, label: 'Cloud Architecture & DevOps' },
];

export function ServicesPage() {
  const { banners, navigate, openEstimateModal } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Our Services"
        title="What We Do"
        subtitle="End-to-end engineering services to help your organization launch, automate, and scale."
        breadcrumbLabel="Our Services"
        bannerUrl={banners.services}
      />

      {/* Core Services Alternating Showcase */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 lg:space-y-20">
          {SERVICES_LIST.map((srv, idx) => (
            <Reveal key={srv.num}>
              <article
                id={srv.id}
                itemScope
                itemType="https://schema.org/Service"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center scroll-mt-24 sm:scroll-mt-28"
              >
                <meta itemProp="serviceType" content={srv.serviceType} />
                <meta itemProp="areaServed" content="Worldwide" />
                <div className={`lg:col-span-6 ${srv.reverse ? 'lg:order-2' : ''}`}>
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/10] bg-slate-100">
                    <SmartImage
                      src={srv.img}
                      alt={`${srv.title} — ${srv.serviceType} by Brinotech`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${srv.reverse ? 'lg:order-1' : ''}`}>
                  <span className="inline-block font-[var(--font-mono)] text-sm font-bold text-[#d97706] mb-1.5 sm:mb-2">
                    {srv.num}
                  </span>
                  <h3
                    itemProp="name"
                    data-speakable="true"
                    className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 sm:mb-4"
                  >
                    {srv.title}
                  </h3>
                  <p
                    itemProp="description"
                    data-speakable="true"
                    className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4 sm:mb-5"
                  >
                    {srv.desc}
                  </p>
                  {srv.features.length > 0 && (
                    <ul className="space-y-2.5 mb-5">
                      {srv.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-[#fbac3b] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                    {srv.guideLinks.map((gl) => (
                      <a
                        key={gl.path}
                        href={gl.path}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(gl.path);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#b45309] hover:text-slate-900 transition-colors"
                      >
                        <span>{gl.label}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-10 sm:py-12 lg:py-12 xl:py-14 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mx-auto text-center mb-5 sm:mb-7">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-1.5">
              Delivery Process
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 mb-2">How We Work</h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              From requirements capture to production handover—structured engineering scaled to your system complexity.
            </p>
          </Reveal>

          <DeliveryProcessAnimated />
        </div>
      </section>

      {/* Interactive Technology Stack Matrix */}
      <TechStackMatrix
        id="services-tech-stack"
        sectionClassName="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100"
      />

      {/* Interactive AI Code Snippet Preview & Architecture Diagram Modal */}
      <AiEngineeringBlueprint
        id="services-ai-architecture"
        sectionClassName="py-12 sm:py-16 lg:py-24 bg-slate-50 border-b border-slate-100"
      />

      {/* Dedicated Team Staffing */}
      <section id="dedicated-teams" className="py-12 sm:py-16 lg:py-24 bg-white scroll-mt-24 sm:scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-9 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Managed Engineering &amp; Dedicated Team Staffing
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              Partner with dedicated engineers, designers, and QA specialists integrated directly into your product roadmap.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-12 sm:mb-16">
            {STAFFING_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={idx * 0.03}>
                  <div className="flex items-center gap-4 p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-[#fbac3b] hover:bg-white transition-all">
                    <div className="w-11 h-11 rounded-lg bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-bold text-slate-900 mb-0">{item.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mb-12 sm:mb-16">
            <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-1.5">
                  For Every Business Stage
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-0">
                  Entrust your next release to our senior engineering team
                </h3>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal('Web Engineering')}
                >
                  Calculate Scope
                </ActionButton>
                <ActionButton variant="outline-light" size="md" href="/contact">
                  Contact Us
                </ActionButton>
              </div>
            </div>
          </Reveal>

          {/* Global Enterprise Delivery Hubs */}
          <div className="mb-12 sm:mb-16 pt-4 sm:pt-6 border-t border-slate-100">
            <Reveal className="max-w-2xl mb-7 sm:mb-8">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-1.5">
                Worldwide Delivery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Global Engineering Coverage &amp; Timezone Overlap
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-0">
                Serving enterprise teams across North America, Europe, the Middle East, and APAC with mutual NDA protection and 100% IP transfer.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-5">
              {GLOBAL_HUBS.map((hub, idx) => (
                <Reveal key={hub.region} delay={idx * 0.04}>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 h-full">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">{hub.region}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">{hub.focus}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="font-bold text-slate-900">Dedicated Regional Pages:</span>
              {LOCATION_LANDING_PAGES.map((loc) => (
                <a
                  key={loc.slug}
                  href={loc.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(loc.path);
                  }}
                  className="font-semibold text-[#b45309] hover:text-slate-900 transition-colors"
                >
                  {loc.shortLabel}
                </a>
              ))}
            </div>
          </div>

          {/* Commercial & Technical FAQ (Synced 1:1 with FAQPage Schema) */}
          <div id="services-faq" className="pt-4 sm:pt-6 border-t border-slate-100 scroll-mt-24 sm:scroll-mt-28">
            <Reveal className="max-w-2xl mb-8 sm:mb-10">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                Technical &amp; Procurement FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Common Questions About Our Software, Mobile &amp; AI Services
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-0">
                Clear answers on custom software pricing, SaaS security, AI voice agents, mobile apps, Private LLM data safety, and scoping timelines.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {SERVICE_FAQS.map((faq, idx) => (
                <Reveal
                  key={faq.question}
                  delay={idx * 0.04}
                  className={idx === SERVICE_FAQS.length - 1 && SERVICE_FAQS.length % 2 === 1 ? 'md:col-span-2' : ''}
                >
                  <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6 h-full">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-0">{faq.answer}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Partner Testimonials Carousel */}
      <ClientTestimonialsCarousel
        id="services-testimonials"
        sectionClassName="py-12 sm:py-16 lg:py-24 bg-slate-50 border-t border-slate-100"
      />
    </div>
  );
}
