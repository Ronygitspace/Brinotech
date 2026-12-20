import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, Play, Smile, ThumbsUp, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { AnimatedCounter, PageBanner, Reveal, SmartImage } from '../components/ui/MotionPrimitives';

const TOOLS = [
  { name: 'Python', src: '/static/images/tools/0py.png' },
  { name: 'JavaScript', src: '/static/images/tools/0js.png' },
  { name: 'HTML5', src: '/static/images/tools/0html.png' },
  { name: 'CSS3', src: '/static/images/tools/0css.png' },
  { name: 'Go', src: '/static/images/tools/0go.png' },
  { name: 'Android', src: '/static/images/tools/0android.png' },
  { name: 'Dart', src: '/static/images/tools/0dart.png' },
  { name: 'Kotlin', src: '/static/images/tools/0kotlin.png' },
  { name: 'C++', src: '/static/images/tools/0cpp.webp' },
  { name: 'Java', src: '/static/images/tools/0java.webp' },
  { name: 'Rust', src: '/static/images/tools/0rust.png' },
  { name: 'Swift', src: '/static/images/tools/0swift.png' },
];

export function AboutPage() {
  const { banners } = useSite();
  const [videoOpen, setVideoOpen] = useState(false);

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

      {/* Studio Story + Video Intro */}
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
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900 aspect-[16/10]">
                <SmartImage
                  src="/static/images/about/img-34.png"
                  alt="Brinotech workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setVideoOpen(true)}
                    aria-label="Play company introduction video"
                    className="w-16 h-16 rounded-full bg-[#fbac3b] text-[#0f172a] shadow-xl flex items-center justify-center cursor-pointer"
                  >
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </motion.button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-9 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Our tools &amp; technologies
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-0">
              Our multidisciplinary team and industry partners give you access to an extensive network of services, tools, and technologies.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {TOOLS.map((tool, idx) => (
              <Reveal key={tool.name} delay={(idx % 6) * 0.04}>
                <div className="h-20 sm:h-24 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-[#fbac3b] hover:shadow-sm transition-all flex items-center justify-center p-3 sm:p-4">
                  <SmartImage
                    src={tool.src}
                    alt={tool.name}
                    className="max-h-9 sm:max-h-11 w-auto object-contain"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setVideoOpen(false);
            }}
          >
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#fbac3b] hover:text-[#0f172a] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/sXoKSD8QJEA?autoplay=1"
                title="Brinotech Introduction"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
