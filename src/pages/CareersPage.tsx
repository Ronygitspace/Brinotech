import React from 'react';
import { Layout, Server, Smartphone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal } from '../components/ui/MotionPrimitives';

export function CareersPage() {
  const { banners } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Careers"
        title="Build With Our Engineering Team"
        subtitle="Join senior engineers and designers shipping reliable software, mobile apps, and production AI."
        breadcrumbLabel="Careers"
        bannerUrl={banners.careers}
      />

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-2">
              Engineering Culture
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Talent &amp; Open Applications
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              We partner with detail-oriented engineers and product designers who take pride in clean architecture, dependable releases, and real client impact.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-10 sm:mb-14">
            {[
              {
                icon: Layout,
                title: 'Web Engineering',
                desc: 'TypeScript, Node.js, React, Next.js, PostgreSQL, and scalable cloud-native SaaS & commerce platforms.',
              },
              {
                icon: Smartphone,
                title: 'Mobile Engineering',
                desc: 'Flutter, Swift, Kotlin, offline-first field tools, and high-conversion consumer mobile experiences.',
              },
              {
                icon: Server,
                title: 'Applied AI & Private LLM',
                desc: 'Python, FastAPI, vector retrieval pipelines, SIP voice agents, and air-gapped VPC model hosting.',
              },
            ].map((track, idx) => {
              const Icon = track.icon;
              return (
                <Reveal key={track.title} delay={idx * 0.08} className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{track.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-0">{track.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Even when a specific role isn&rsquo;t listed, share your CV or GitHub/portfolio and our engineering leadership will reach out when matching initiatives open.
            </p>
            <ActionButton variant="primary" size="lg" showArrow href="/contact" className="w-full sm:w-auto">
              Submit Your Portfolio or CV
            </ActionButton>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
