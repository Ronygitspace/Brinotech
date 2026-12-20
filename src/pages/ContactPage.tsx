import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppUrl } from '../types';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal } from '../components/ui/MotionPrimitives';

const TOPICS = [
  'Software Development',
  'Advanced Web Engineering',
  'Mobile App Development',
  'AI Agents & Workflow Automation',
  'Private LLM & RAG Systems',
  'Maintenance & Support',
  'Cost and Duration',
];

export function ContactPage() {
  const { banners, siteSettings, whatsappDraft, submitInquiryWithOfflineSupport } = useSite();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [subject, setSubject] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const safePhone = siteSettings.phone || '+880 1787-706302';
  const safeTel = safePhone.replace(/[^+\d]/g, '');
  const whatsappHref = buildWhatsAppUrl(safePhone, whatsappDraft || undefined);
  const safeEmail = siteSettings.email || 'info@brinotech.net';
  const safeAddress = siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const result = await submitInquiryWithOfflineSupport({
        topic,
        subject: subject.trim(),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setStatus({ type: 'success', text: result.message });
      setSubject('');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to send message right now.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        kicker="Contact Us"
        title="Get in Touch"
        subtitle="Discuss your architecture, engineering staffing, or fixed-scope build directly with our team."
        breadcrumbLabel="Contact Us"
        bannerUrl={banners.contact}
      />

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 sm:mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-1.5">
              Send a Message
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-0">Contact Form</h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10">
            <Reveal className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 lg:p-9 space-y-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                noValidate
              >
                {status && (
                  <div
                    role="alert"
                    className={`rounded-xl px-4 py-3 text-sm font-semibold border ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-red-50 text-red-900 border-red-200'
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-bold text-slate-800 mb-1.5">
                    Service Area
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 bg-white focus:border-[#fbac3b]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Full Name"
                      className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@company.com"
                      className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-800 mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    placeholder="Project overview or inquiry title"
                    className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-bold text-slate-800 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Tell us about your project requirements, integrations, or timeline..."
                    className="w-full rounded-lg border border-slate-300 p-3.5 text-sm text-slate-900 focus:border-[#fbac3b] resize-y"
                  />
                </div>

                <ActionButton
                  type="submit"
                  variant="primary"
                  size="md"
                  showArrow
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </ActionButton>
              </form>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6 h-full">
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#d97706]" aria-hidden="true" />
                    Call Us
                  </h5>
                  <a
                    href={`tel:${safeTel}`}
                    className="text-lg font-bold text-slate-900 hover:text-[#d97706] transition-colors tabular-nums"
                  >
                    {safePhone}
                  </a>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#16a34a]" aria-hidden="true" />
                    WhatsApp Instant Chat
                  </h5>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white px-4 py-2.5 text-sm font-bold transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Message Us on WhatsApp</span>
                  </a>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#d97706]" aria-hidden="true" />
                    Email Us
                  </h5>
                  <a
                    href={`mailto:${safeEmail}`}
                    className="text-base font-bold text-slate-900 hover:text-[#d97706] transition-colors break-all"
                  >
                    {safeEmail}
                  </a>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#d97706]" aria-hidden="true" />
                    Office Location
                  </h5>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed mb-0">{safeAddress}</p>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#d97706]" aria-hidden="true" />
                    Commercial SLA
                  </h5>
                  <p data-speakable="true" className="text-sm text-slate-600 mb-0">
                    Direct architect response within 1 business day &middot; Mutual NDA available upfront.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
