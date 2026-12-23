import React, { useState } from 'react';
import { Layout, Lock, Server, Smartphone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal } from '../components/ui/MotionPrimitives';

const CAREER_TRACKS = [
  'Core Systems & Applied AI (Python / Go / Rust / FastAPI)',
  'Web Engineering (TypeScript / React / Next.js / Node.js)',
  'Mobile Engineering (Flutter / Swift / Kotlin)',
  'UI/UX Product Design',
  'QA Automation & DevOps',
  'Other / General Application',
];

export function CareersPage() {
  const { banners, siteSettings, submitInquiryWithOfflineSupport } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(CAREER_TRACKS[0]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedUrl = portfolioUrl.trim();
    const trimmedNote = note.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailOk || !trimmedNote) {
      setStatus({
        type: 'error',
        text: !emailOk
          ? 'Please enter a valid email address.'
          : 'Please complete your name and a brief introduction.',
      });
      return;
    }

    if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
      setStatus({
        type: 'error',
        text: 'Please provide a full link starting with https:// or http:// for your CV/portfolio.',
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const meta: string[] = [`Role Track: ${role}`];
      if (phone.trim()) meta.push(`Phone / WhatsApp: ${phone.trim()}`);
      if (trimmedUrl) meta.push(`Portfolio / GitHub / CV Link: ${trimmedUrl}`);

      const result = await submitInquiryWithOfflineSupport({
        topic: 'Careers',
        subject: `Career Application: ${role} — ${trimmedName}`,
        name: trimmedName,
        email: trimmedEmail,
        message: `${meta.join('\n')}\n\n${trimmedNote}`,
      });

      setStatus({
        type: 'success',
        text: result.queuedOffline
          ? result.message
          : 'Application received! Our engineering leadership team will review your profile and reach out if there is a fit.',
      });
      setName('');
      setEmail('');
      setPortfolioUrl('');
      setPhone('');
      setNote('');
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to submit right now. Please email ${siteSettings.email || 'info@brinotech.net'} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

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
            <h2 data-speakable="true" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Talent &amp; Open Applications
            </h2>
            <p data-speakable="true" className="text-sm sm:text-base text-slate-600 mb-0">
              We partner with detail-oriented engineers and product designers who take pride in clean architecture, dependable releases, and real client impact.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-12 sm:mb-16">
            {[
              {
                icon: Server,
                title: 'Core Systems & Applied AI',
                desc: 'Python, Go (Golang), Rust, FastAPI, Private LLM & RAG pipelines, high-throughput APIs, and air-gapped VPC hosting.',
              },
              {
                icon: Layout,
                title: 'Web Engineering',
                desc: 'TypeScript, React, Next.js, Node.js, PostgreSQL, and scalable cloud-native SaaS & commerce platforms.',
              },
              {
                icon: Smartphone,
                title: 'Mobile Engineering',
                desc: 'Flutter, Swift, Kotlin, offline-first field tools, and high-conversion consumer mobile experiences.',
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

          <Reveal className="max-w-3xl mx-auto">
            <div
              id="apply"
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8 lg:p-10 scroll-mt-28"
            >
              <div className="mb-6">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-1.5">
                  Open Application
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                  Submit Your Portfolio or CV
                </h3>
                <p className="text-sm text-slate-600 mb-0">
                  Even when a specific role isn&rsquo;t listed, share your CV link, GitHub, or shipped work and our engineering leads will contact you when matching initiatives open.
                </p>
              </div>

              {status && (
                <div
                  role="alert"
                  className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                      : 'bg-red-50 text-red-900 border-red-200'
                  }`}
                >
                  {status.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-name" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Your full name"
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>
                  <div>
                    <label htmlFor="career-email" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-role" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Primary Role Track *
                    </label>
                    <select
                      id="career-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    >
                      {CAREER_TRACKS.map((track) => (
                        <option key={track} value={track}>
                          {track}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="career-phone" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="career-phone"
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 ..."
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="career-url" className="block text-xs font-bold text-slate-800 mb-1.5">
                    CV, LinkedIn, GitHub, or Portfolio URL (Optional)
                  </label>
                  <input
                    id="career-url"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com/yourhandle or Google Drive CV link"
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                  />
                </div>

                <div>
                  <label htmlFor="career-note" className="block text-xs font-bold text-slate-800 mb-1.5">
                    Experience &amp; Shipped Highlights *
                  </label>
                  <textarea
                    id="career-note"
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                    placeholder="Tell us about your core stack, years of experience, and systems you have shipped..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#fbac3b] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <ActionButton type="submit" variant="primary" size="md" showArrow disabled={submitting}>
                    {submitting ? 'Submitting Application...' : 'Submit Application'}
                  </ActionButton>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    Reviewed directly by engineering leads
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

