import React from 'react';
import {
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

const SERVICES_LIST = [
  {
    num: '01',
    id: undefined,
    title: 'Custom Software Development',
    desc: 'Whether you need a specialized internal operations platform or an enterprise automation system, we architect and deliver secure, UX-optimized web and backend applications engineered around your exact workflows.',
    img: '/static/images/service/service-1.jpg',
    features: [] as string[],
    reverse: false,
  },
  {
    num: '02',
    id: undefined,
    title: 'Advanced Web Engineering',
    desc: 'We build complex web applications where off-the-shelf templates fall short—from multi-tenant SaaS platforms and real-time client portals to custom headless commerce storefronts, financial ledgers, and deep ERP integrations.',
    img: '/static/images/service/service-3.jpg',
    features: [
      'Multi-Tenant SaaS & Distributed Microservice Architectures',
      'Bespoke Headless Commerce, Multi-Currency & ERP/SAP Sync',
      'Real-Time WebSockets, Audit Ledgers & Enterprise Security',
    ],
    reverse: true,
  },
  {
    num: '03',
    id: 'ai-agents',
    title: 'AI Agent Development',
    desc: 'We build and deploy AI voice agents and omnichannel chatbots for everyday customer operations. Our agents connect directly to your CRM, calendar, order systems, and phone lines with clear escalation rules and live human handoff.',
    img: '/src/assets/images/stock_zurich_voice_studio_1796981654159.jpg',
    features: [
      'Inbound & Outbound AI Voice Agents (SIP, Twilio, Multilingual)',
      'Customer Support & Sales Chatbot Agents (Web, WhatsApp, Slack)',
      'Tool-Calling Actions for Booking, Refunds & Lead Qualification',
    ],
    reverse: false,
  },
  {
    num: '04',
    id: undefined,
    title: 'Mobile App Development',
    desc: 'From concept to App Store and Play Store launch, we craft native and cross-platform iOS and Android applications—including mobile commerce apps, field-operations suites, and consumer platforms engineered for speed and offline reliability.',
    img: '/static/images/service/service-2.jpg',
    features: [] as string[],
    reverse: true,
  },
  {
    num: '05',
    id: 'private-rag',
    title: 'Private LLM & RAG Systems',
    desc: 'Put institutional knowledge to work without exposing sensitive company data to public third-party APIs. We deploy private Retrieval-Augmented Generation (RAG) and self-hosted LLM pipelines inside your isolated cloud VPC or on-premise servers.',
    img: '/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg',
    features: [
      'Air-Gapped & Private VPC Model Hosting (Zero External Retention)',
      'Hybrid Vector + Keyword Search Over PDFs, Policies & SQL Data',
      'Inline Source Citations, RBAC Permissions & Full Audit Logs',
    ],
    reverse: false,
  },
];

const DELIVERY_STEPS = [
  {
    num: '01',
    title: 'Discovery & Architecture',
    desc: 'We audit your business workflows, technical constraints, and domain risks to define a resilient system blueprint before writing a single line of production code.',
    img: '/static/images/about/process-3.jpg',
  },
  {
    num: '02',
    title: 'Functional & UX Specification',
    desc: 'We define data schemas, API contracts, AI agent guardrails, and user journeys with crystal clarity—ensuring engineering velocity and predictable milestone sign-off.',
    img: '/static/images/about/process-2.jpg',
  },
  {
    num: '03',
    title: 'Sprint Engineering',
    desc: 'Our senior product designers and engineers build in transparent two-week sprints with continuous staging previews and clean, maintainable code.',
    img: '/static/images/about/process-1.jpg',
  },
  {
    num: '04',
    title: 'Automated QA & Security',
    desc: 'Our QA engineers run automated integration, load, and security verification to eliminate regressions and guarantee smooth performance across every device.',
    img: '/static/images/about/structure_sass.png',
  },
  {
    num: '05',
    title: 'Production Launch & Handover',
    desc: 'We manage zero-downtime cloud deployment, observability monitoring, team documentation, and ongoing SLA support so your launch performs from day one.',
    img: '/static/images/bg/counter.jpg',
  },
];

const STAFFING_ITEMS = [
  { icon: SlidersHorizontal, label: 'Flexible Engagement Models' },
  { icon: Laptop, label: 'Custom Software Development' },
  { icon: Mic, label: 'AI Voice & Chatbot Agents' },
  { icon: Smartphone, label: 'Mobile Engineering (iOS & Android)' },
  { icon: CheckCircle2, label: 'Automated QA & Security Audits' },
  { icon: Lock, label: 'Private LLM & RAG Systems' },
  { icon: Headphones, label: 'Integrated & Dedicated Teams' },
  { icon: BarChart3, label: 'Data Engineering & Analytics' },
  { icon: CloudUpload, label: 'Cloud Architecture & DevOps' },
];

export function ServicesPage() {
  const { banners, openEstimateModal } = useSite();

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
          {SERVICES_LIST.map((srv) => (
            <Reveal key={srv.num}>
              <div
                id={srv.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center scroll-mt-24 sm:scroll-mt-28"
              >
                <div className={`lg:col-span-6 ${srv.reverse ? 'lg:order-2' : ''}`}>
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/10] bg-slate-100">
                    <SmartImage
                      src={srv.img}
                      alt={srv.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${srv.reverse ? 'lg:order-1' : ''}`}>
                  <span className="inline-block font-[var(--font-mono)] text-sm font-bold text-[#d97706] mb-1.5 sm:mb-2">
                    {srv.num}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 sm:mb-4">{srv.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4 sm:mb-5">{srv.desc}</p>
                  {srv.features.length > 0 && (
                    <ul className="space-y-2.5 mb-0">
                      {srv.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-[#fbac3b] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
              Delivery Process
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">How We Work</h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              We review requirements carefully, plan system architecture upfront, build in structured sprints, and test thoroughly before release.
            </p>
          </Reveal>

          <div className="space-y-6 sm:space-y-10 lg:space-y-12">
            {DELIVERY_STEPS.map((step, idx) => (
              <Reveal key={step.num}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="rounded-xl overflow-hidden aspect-[16/10] bg-slate-100">
                      <SmartImage src={step.img} alt={step.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <span className="inline-block font-[var(--font-mono)] text-xs font-bold text-[#d97706] mb-1.5">
                      Phase {step.num}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2.5 sm:mb-3">{step.title}</h4>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-0">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Team Staffing */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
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

          <Reveal>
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
        </div>
      </section>
    </div>
  );
}
