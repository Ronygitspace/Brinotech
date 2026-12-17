import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Globe2,
  Layers,
  Lock,
  MessageSquare,
  Mic,
  MonitorCheck,
  Smartphone,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { AnimatedCounter, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';

export function HomePage() {
  const { banners, projects, navigate, openEstimateModal } = useSite();
  const featuredProjects = projects.slice(0, 3);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const heroBgScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <div>
      {/* Hero Section Fitted Cleanly to Mobile, Tablet & Desktop */}
      <section
        ref={heroRef}
        className="relative min-h-[460px] md:min-h-[500px] lg:h-[min(86vh,640px)] flex items-center overflow-hidden bg-[#0b1120] pt-24 pb-12 sm:pt-28 sm:pb-14"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${banners.home}')`,
            y: heroBgY,
            scale: heroBgScale,
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#0b1120]/92 via-[#0b1120]/84 to-[#0b1120]/74 md:from-[#0b1120]/94 md:via-[#0b1120]/78 md:to-[#0b1120]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <span className="inline-block text-[11px] sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#fbac3b] mb-2.5 sm:mb-3">
              AI &amp; LLMs &middot; Enterprise Software &middot; Mobile Apps
            </span>

            <h1 className="text-[26px] sm:text-3xl lg:text-[36px] xl:text-[40px] font-extrabold text-white tracking-tight leading-[1.18] mb-3.5 sm:mb-4">
              Platforms &mdash; Engineered Across AI &amp; LLMs,{' '}
              <span className="block sm:mt-0.5 text-[#fbac3b]">Enterprise Software, and Mobile Apps.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-200 leading-relaxed max-w-xl mb-6 sm:mb-7">
              Since 2016, Brinotech has partnered with businesses across Europe, North America, and Asia to deliver dependable AI &amp; LLM platforms, enterprise software, and mobile applications.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <ActionButton
                variant="primary"
                size="md"
                showArrow
                onClick={() => openEstimateModal('Web Engineering')}
              >
                Start a Project
              </ActionButton>
              <ActionButton variant="outline-light" size="md" href="/portfolio">
                Our Client Work
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Engineering Pillars */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {[
              {
                icon: MonitorCheck,
                title: 'Custom Software Systems',
                desc: 'Software engineered around your internal workflows, regulatory requirements, and day-to-day business operations.',
                cta: 'Explore Services',
                href: '/services',
              },
              {
                icon: BarChart3,
                title: 'Data & Reporting Pipelines',
                desc: 'Turning transactional, financial, and operational records into clear reporting dashboards and fast executive insight.',
                cta: 'View Capabilities',
                href: '/services',
              },
              {
                icon: Layers,
                title: 'Cloud & Long-Term Delivery',
                desc: 'Dedicated engineering teams handling cloud architecture, automated testing, and dependable production releases.',
                cta: 'How We Deliver',
                href: '/services',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08} className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <div className="group p-5 sm:p-6 rounded-2xl border border-slate-100 sm:border-transparent hover:border-slate-200 hover:bg-slate-50/60 transition-all duration-300 h-full flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-[#fbac3b] group-hover:text-[#0f172a] transition-all duration-200">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2.5">{item.title}</h4>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">{item.desc}</p>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.href);
                      }}
                      className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-[#d97706] transition-colors"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities & Asymmetric Delivery Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                Engineering Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 sm:mb-5">
                Software &amp; AI Built for Real Operations
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                From customer-facing commerce and mobile apps to internal enterprise systems, our engineers build fast, maintainable software backed by clear milestones and accountable delivery.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3.5 border-y border-slate-200 text-xs font-bold text-slate-700 mb-7">
                <span>
                  <span className="text-[#d97706] mr-1">01</span> Discovery
                </span>
                <span>
                  <span className="text-[#d97706] mr-1">02</span> Architecture
                </span>
                <span>
                  <span className="text-[#d97706] mr-1">03</span> Engineering
                </span>
                <span>
                  <span className="text-[#d97706] mr-1">04</span> Launch
                </span>
              </div>

              <ActionButton variant="primary" size="md" showArrow href="/services">
                Explore Services
              </ActionButton>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: Code2,
                  title: 'Software Development',
                  desc: 'Custom backend platforms, ERP integrations, and legacy system modernization built for long-term stability.',
                  href: '/services',
                },
                {
                  icon: Globe2,
                  title: 'Web Engineering',
                  desc: 'Multi-tenant SaaS products, custom storefronts, and high-traffic client portals engineered for speed and clarity.',
                  href: '/services',
                },
                {
                  icon: Smartphone,
                  title: 'Mobile App Development',
                  desc: 'Native iOS and Android consumer apps, mobile checkout experiences, and offline-ready field tools.',
                  href: '/services',
                },
                {
                  icon: Mic,
                  title: 'AI Agent Development',
                  desc: 'Automated AI voice agents over SIP/Twilio, support chat assistants, and private document search systems.',
                  href: '/services#ai-agents',
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={idx * 0.06}>
                    <a
                      href={card.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(card.href);
                      }}
                      className="group block p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#fbac3b] hover:shadow-[0_18px_36px_rgba(15,23,42,0.06)] transition-all duration-300 h-full"
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center mb-4 group-hover:bg-[#fbac3b] group-hover:text-[#0f172a] transition-colors">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h5 className="text-lg font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mb-2">
                        {card.title}
                      </h5>
                      <p className="text-sm text-slate-600 leading-relaxed mb-0">{card.desc}</p>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Applied AI Agents & Private RAG */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
            <Reveal className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                Applied AI
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                AI Voice Agents, Chatbots &amp; Private Knowledge Search
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-0">
                Practical conversational agents and private internal search tools integrated securely with your telephony, CRM, and document repositories.
              </p>
            </Reveal>
            <div className="shrink-0">
              <ActionButton variant="outline-dark" size="md" showArrow href="/services#ai-agents">
                Explore AI Services
              </ActionButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                icon: Mic,
                title: 'AI Voice Agents',
                desc: 'Multilingual phone agents over SIP and Twilio that handle appointment changes, order lookups, and warm transfers to your support team with full call summaries.',
                meta: 'SIP & Telephony · Multilingual · CRM Sync',
                href: '/services#ai-agents',
              },
              {
                icon: MessageSquare,
                title: 'Customer & Sales Chatbots',
                desc: 'Web, WhatsApp, and Slack support agents connected to your live inventory, booking calendars, and ticketing queues so routine requests resolve in seconds.',
                meta: 'Web & WhatsApp · Live Actions · Ticket Routing',
                href: '/services#ai-agents',
              },
              {
                icon: Lock,
                title: 'Private LLM & RAG Systems',
                desc: 'Self-hosted document search inside your private cloud VPC over contracts, SOPs, and internal databases—returning cited answers while keeping company data private.',
                meta: 'Private VPC / On-Prem · Source Citations · Access Controls',
                href: '/services#private-rag',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08} className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.href);
                    }}
                    className="group bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 hover:border-[#fbac3b] hover:shadow-[0_20px_40px_rgba(15,23,42,0.07)] transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-slate-900 text-[#fbac3b] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 text-slate-900 inline-flex items-center justify-center group-hover:bg-[#fbac3b] group-hover:border-[#fbac3b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 group-hover:text-[#d97706] transition-colors mb-2.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.desc}</p>
                    <div className="mt-auto pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
                      {item.meta}
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promotional 5-Day Blueprint Banner */}
      <section className="py-10 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-gradient-to-br from-[#0b1120] via-[#111c33] to-[#0f172a] border border-[#fbac3b]/25 p-6 sm:p-9 lg:p-12 shadow-[0_24px_54px_rgba(15,23,42,0.14)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-2">
                    Complimentary Project Scoping &middot; Limited Monthly Intake
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3.5 sm:mb-4">
                    Free 5-Day Technical Blueprint &amp; Cost Estimate
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-6 sm:mb-7">
                    Planning a new software build, web engineering platform, or private AI rollout? Our senior architects map your system architecture, delivery milestones, and fixed-scope budget before you commit to development.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                    <ActionButton
                      variant="primary"
                      size="md"
                      showArrow
                      onClick={() => openEstimateModal('Free 5-Day Technical Blueprint')}
                    >
                      Claim Free Blueprint
                    </ActionButton>
                    <ActionButton variant="outline-light" size="md" href="/portfolio">
                      Inspect Past Builds
                    </ActionButton>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-3.5">
                  {[
                    {
                      kicker: '48 Hours',
                      sub: 'Initial architecture review & scoping turnaround',
                    },
                    {
                      kicker: 'Fixed-Scope',
                      sub: 'Transparent milestone pricing with zero surprise fees',
                    },
                    {
                      kicker: '100% IP',
                      sub: 'Full source code, cloud infra & model ownership',
                    },
                  ].map((m) => (
                    <div
                      key={m.kicker}
                      className="rounded-xl bg-white/5 border border-white/10 px-4 sm:px-5 py-3.5 sm:py-4 flex flex-col gap-0.5"
                    >
                      <strong className="text-base sm:text-lg font-extrabold text-[#fbac3b] tabular-nums">{m.kicker}</strong>
                      <span className="text-xs sm:text-sm text-slate-300">{m.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Studio Partner Split Showcase */}
      <section className="py-10 sm:py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_18px_46px_rgba(15,23,42,0.06)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-9 lg:p-12 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                  Global Engineering Partner
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3.5 sm:mb-4">
                  An experienced and trusted engineering team
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 sm:mb-7">
                  Headquartered in Dhaka with clients across Europe, North America, and Asia, Brinotech embeds senior product architects, mobile developers, and AI engineers directly into your release cadence.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <ActionButton variant="primary" size="md" showArrow href="/portfolio">
                    Explore Portfolio
                  </ActionButton>
                  <ActionButton variant="outline-dark" size="md" href="/about">
                    About Brinotech
                  </ActionButton>
                </div>
              </div>

              <div className="lg:col-span-6 order-first lg:order-last aspect-[16/10] lg:aspect-auto min-h-[220px] sm:min-h-[300px] lg:min-h-[380px] bg-slate-900">
                <SmartImage
                  src="/src/assets/images/stock_home_engineering_team_1796989746523.jpg"
                  alt="Brinotech senior software architects collaborating in studio"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="py-10 sm:py-14 lg:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-center">
            {[
              { val: 201, suffix: '+', label: 'Projects Delivered' },
              { val: 9, suffix: '+ yrs', label: 'Industry Experience' },
              { val: 100, suffix: '%', label: 'On-Time Delivery' },
              { val: 100, suffix: '%', label: 'Client Retention' },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <div className="p-3 sm:p-4">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-[var(--font-display)] mb-1">
                    <AnimatedCounter value={stat.val} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mb-0">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Delivered Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-12">
              <Reveal>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
                  Selected Client Work
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-0">
                  Delivered Client Platforms
                </h2>
              </Reveal>
              <div className="shrink-0">
                <ActionButton variant="outline-dark" size="md" showArrow href="/portfolio">
                  View All Projects
                </ActionButton>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {featuredProjects.map((proj, idx) => (
                <div key={proj.id} className={idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                  <ProjectCard project={proj} index={idx} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Endorsements */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-9 sm:mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
              Client Endorsements
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              What Our Partners Say
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              Long-term partnerships built on dependable delivery, transparent communication, and software that holds up in production.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                quote:
                  'Working with Brinotech was a smooth and dependable experience. Their professionalism, adherence to milestones, and ability to translate requirements into production code make them a standout engineering partner.',
                initials: 'AM',
                name: 'Anis Majumdar',
                role: 'Project Manager, BUET',
              },
              {
                quote:
                  'Brinotech understood our platform requirements accurately from day one. Their technical depth, UI craft, and commitment to handing over every milestone on schedule exceeded expectations.',
                initials: 'MY',
                name: 'Md. Yeasin',
                role: 'Managing Director, Inside Shop',
              },
              {
                quote:
                  'Partnering with Brinotech to build our industrial business platform was effortless and reliable. Their team delivered a polished, fast website that directly supported our commercial growth.',
                initials: 'RI',
                name: 'Md. Rabiul Islam',
                role: 'Fast Trading & Engineering BD',
              },
            ].map((t, idx) => (
              <Reveal key={t.name} delay={idx * 0.08} className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 h-full flex flex-col justify-between">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <div className="w-11 h-11 rounded-full bg-slate-900 text-[#fbac3b] font-[var(--font-display)] font-bold text-sm flex items-center justify-center shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <h6 className="text-sm font-bold text-slate-900 mb-0">{t.name}</h6>
                      <span className="text-xs text-slate-500">{t.role}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
