import React from 'react';
import { Award, CheckCircle2, Smile, ThumbsUp } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { AnimatedCounter, PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';
import { TechStackMatrix } from '../components/TechStackMatrix';
import { ClientTestimonialsCarousel } from '../components/ClientTestimonialsCarousel';

const TOOLS: Array<{ name: string; src: string; priority?: boolean }> = [
  { name: 'Python', src: '/static/images/tools/0py.png', priority: true },
  { name: 'Go (Golang)', src: '/static/images/tools/0go.png', priority: true },
  { name: 'Rust', src: '/static/images/tools/0rust.png', priority: true },
  { name: 'JavaScript', src: '/static/images/tools/0js.png' },
  { name: 'Dart', src: '/static/images/tools/0dart.png' },
  { name: 'Kotlin', src: '/static/images/tools/0kotlin.png' },
  { name: 'Swift', src: '/static/images/tools/0swift.png' },
  { name: 'Java', src: '/static/images/tools/0java.webp' },
  { name: 'C++', src: '/static/images/tools/0cpp.webp' },
  { name: 'Android', src: '/static/images/tools/0android.png' },
  { name: 'HTML5', src: '/static/images/tools/0html.png' },
  { name: 'CSS3', src: '/static/images/tools/0css.png' },
];

export function AboutPage() {
  const { banners } = useSite();

  return (
    <div>
      <PageBanner
        kicker="About Us"
        title="Our Company"
        subtitle="Engineering dependable custom software, web platforms, and applied AI systems since 2016."
        breadcrumbLabel="About Us"
        bannerUrl={banners.about}
      />

      {/* Company Overview & Key Figures */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal className="mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              We help founders and enterprises turn{' '}
              <span className="text-[#d97706]">complex ideas</span> into reliable software
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: ThumbsUp, val: 201, suffix: '+', label: 'Projects Delivered' },
              { icon: Smile, val: 12, suffix: 'M+', label: 'End Users Worldwide' },
              { icon: Award, val: 9, suffix: '+', label: 'Years of Engineering' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
                    <div className="w-12 h-12 rounded-xl bg-[#fbac3b]/15 text-[#d97706] flex items-center justify-center mx-auto mb-3.5 sm:mb-4">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-[var(--font-display)] mb-1">
                      <AnimatedCounter value={item.val} suffix={item.suffix} />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-0">{item.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Story + Engineering Studio Photo */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <h2 data-speakable="true" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">
                Engineering Software &amp; AI Systems Since 2016
              </h2>
              <p data-speakable="true" className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Our mission is to serve as a trusted long-term engineering partner for growth-stage startups and international enterprises—combining clean architecture, disciplined QA, and production AI to accelerate measurable business outcomes.
              </p>
              <ul className="space-y-3 mb-7 sm:mb-8">
                {[
                  'Architectural Precision & Security-First Engineering',
                  'Transparent Agile Delivery & Dedicated Teams',
                  'Long-Term Ownership From MVP to Global Scale',
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base font-semibold text-slate-800">
                    <CheckCircle2 className="w-5 h-5 text-[#fbac3b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <ActionButton variant="primary" size="md" showArrow href="/services">
                Explore All Services
              </ActionButton>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900 aspect-[16/9]">
                <SmartImage
                  src="/src/assets/images/brinotech_about_studio_1797964659934.jpg"
                  alt="Brinotech senior software architects and AI engineers collaborating in the Dhaka engineering studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Tech Stack Matrix */}
      <TechStackMatrix
        id="about-tech-stack"
        sectionClassName="py-12 sm:py-16 lg:py-24 bg-white"
        title="Our Tools & Technologies"
        subtitle="Filter by track or click any technology to explore our production experience and companion tools."
      />

      {/* Core Languages & Runtimes Logo Strip */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309] mb-2">
                Core Ecosystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
                Languages &amp; Runtimes We Ship Daily
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-0">
                Battle-tested engineering tools powering 201+ delivered web, mobile, and enterprise AI systems.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
              {TOOLS.length} Core Technologies
            </span>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {TOOLS.map((tool, idx) => (
              <Reveal key={tool.name} delay={(idx % 6) * 0.035}>
                <div
                  className={`group relative h-28 rounded-2xl border hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.18)] transition-all duration-200 flex flex-col items-center justify-center gap-2 p-4 ${
                    tool.priority
                      ? 'border-[#fbac3b] bg-amber-50/45 shadow-[0_8px_22px_-14px_rgba(217,119,6,0.35)]'
                      : 'border-slate-200 bg-white hover:border-[#fbac3b]'
                  }`}
                >
                  {tool.priority && (
                    <span className="text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-[#b45309] leading-none">
                      Top Stack
                    </span>
                  )}
                  <div className="h-9 flex items-center justify-center">
                    <SmartImage
                      src={tool.src}
                      alt={tool.name}
                      className="max-h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                    {tool.name}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Partner Testimonials Carousel */}
      <ClientTestimonialsCarousel
        id="about-testimonials"
        sectionClassName="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100"
      />
    </div>
  );
}
