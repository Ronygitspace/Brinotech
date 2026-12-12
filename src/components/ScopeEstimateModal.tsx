import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lock, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from './ui/ActionButton';

type ScaleKey = 'mvp' | 'growth' | 'enterprise';
type PaceKey = 'standard' | 'fast';

const SCOPE_MATRIX: Record<
  string,
  Record<ScaleKey, { budget: string; standard: string; fast: string; note: string }>
> = {
  'Web Engineering': {
    mvp: {
      budget: '$12k – $22k',
      standard: '6 – 8 Weeks',
      fast: '4 – 6 Weeks',
      note: 'Architecture blueprint, responsive React/Next.js frontend, API layer, QA & cloud launch.',
    },
    growth: {
      budget: '$24k – $48k',
      standard: '10 – 14 Weeks',
      fast: '8 – 10 Weeks',
      note: 'Multi-tenant SaaS or custom commerce, ERP/payment sync, analytics & CI/CD automation.',
    },
    enterprise: {
      budget: '$55k+',
      standard: '16+ Weeks',
      fast: '12 – 15 Weeks',
      note: 'High-availability distributed web platform, SSO/RBAC security audits & SLA support.',
    },
  },
  'Custom Software': {
    mvp: {
      budget: '$14k – $25k',
      standard: '6 – 9 Weeks',
      fast: '5 – 7 Weeks',
      note: 'Core operational workflow automation, role permissions, database schema & production rollout.',
    },
    growth: {
      budget: '$28k – $55k',
      standard: '12 – 16 Weeks',
      fast: '9 – 12 Weeks',
      note: 'Deep third-party ERP/CRM integrations, audit trails, executive reporting & automated QA.',
    },
    enterprise: {
      budget: '$60k+',
      standard: '18+ Weeks',
      fast: '14 – 16 Weeks',
      note: 'Mission-critical legacy modernization, compliance logging & dedicated engineering squad.',
    },
  },
  'Mobile App Development': {
    mvp: {
      budget: '$15k – $26k',
      standard: '7 – 10 Weeks',
      fast: '5 – 7 Weeks',
      note: 'Cross-platform iOS & Android release, secure auth, push alerts & App/Play Store deployment.',
    },
    growth: {
      budget: '$28k – $52k',
      standard: '12 – 16 Weeks',
      fast: '9 – 12 Weeks',
      note: 'Native device features, Apple/Google Pay checkout, offline cache sync & live tracking.',
    },
    enterprise: {
      budget: '$58k+',
      standard: '18+ Weeks',
      fast: '14 – 16 Weeks',
      note: 'Multi-region consumer or field-ops suite with MDM, hardware SDKs & continuous observability.',
    },
  },
  'AI Agent Development': {
    mvp: {
      budget: '$9k – $18k',
      standard: '4 – 6 Weeks',
      fast: '3 – 4 Weeks',
      note: 'Inbound voice (SIP/Twilio) or omnichannel chat agent, CRM booking tools & live escalation.',
    },
    growth: {
      budget: '$20k – $38k',
      standard: '8 – 11 Weeks',
      fast: '6 – 8 Weeks',
      note: 'Multilingual voice & WhatsApp/Slack agents, automated summaries & strict safety guardrails.',
    },
    enterprise: {
      budget: '$42k+',
      standard: '12+ Weeks',
      fast: '9 – 11 Weeks',
      note: 'High-concurrency telephony fleet, custom tool orchestration & compliance recording.',
    },
  },
  'Private LLM & RAG': {
    mvp: {
      budget: '$14k – $24k',
      standard: '5 – 7 Weeks',
      fast: '3 – 5 Weeks',
      note: 'Self-hosted VPC vector search over contracts/SOPs with clickable inline source citations.',
    },
    growth: {
      budget: '$26k – $46k',
      standard: '9 – 13 Weeks',
      fast: '7 – 10 Weeks',
      note: 'Hybrid semantic + SQL retrieval, Active Directory RBAC permissions & zero external retention.',
    },
    enterprise: {
      budget: '$50k+',
      standard: '14+ Weeks',
      fast: '10 – 13 Weeks',
      note: 'Air-gapped on-premise LLM inference cluster, audit logging & custom evaluation harness.',
    },
  },
};

const TRACKS = Object.keys(SCOPE_MATRIX);

export function ScopeEstimateModal() {
  const { estimateOpen, estimatePreset, closeEstimateModal, siteSettings } = useSite();
  const [track, setTrack] = useState('Web Engineering');
  const [scale, setScale] = useState<ScaleKey>('mvp');
  const [pace, setPace] = useState<PaceKey>('standard');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!estimateOpen) return;
    setStatus(null);
    const matched = TRACKS.find((t) => t.toLowerCase() === estimatePreset.toLowerCase());
    setTrack(matched || 'Web Engineering');
  }, [estimateOpen, estimatePreset]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && estimateOpen) closeEstimateModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [estimateOpen, closeEstimateModal]);

  const activeData = (SCOPE_MATRIX[track] || SCOPE_MATRIX['Web Engineering'])[scale];
  const timeline = pace === 'fast' ? activeData.fast : activeData.standard;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailOk || !message.trim()) {
      setStatus({
        type: 'error',
        text: !emailOk
          ? 'Please enter a valid work email address.'
          : 'Please enter your name and a brief description of your build.',
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const subjectLine = `${
        estimatePreset.toLowerCase().includes('blueprint') ? 'Free 5-Day Blueprint' : 'Scope Estimate'
      }: ${track} (${scale.toUpperCase()}, ${pace}, ${activeData.budget})`;
      const fullMessage = (company.trim() ? `Company / Phone: ${company.trim()}\n\n` : '') + message.trim();

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: track,
          subject: subjectLine,
          name: name.trim(),
          email: email.trim(),
          message: fullMessage,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus({
        type: 'success',
        text: 'Brief received! Our senior architect team will reply within 1 business day.',
      });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to submit right now. Please email ${siteSettings.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {estimateOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-start lg:items-center justify-center p-3 sm:p-5 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEstimateModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="estimate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-2 sm:my-6 lg:my-auto"
          >
            <button
              type="button"
              onClick={closeEstimateModal}
              aria-label="Close estimate dialog"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-slate-200 bg-white text-slate-900 hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] inline-flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Estimator Panel */}
              <div className="lg:col-span-5 bg-[#0b1120] text-slate-200 p-5 sm:p-7 lg:p-8 flex flex-col">
                <div className="pr-10 lg:pr-0">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-[#fbac3b] mb-2">
                    Interactive Scope Estimator
                  </span>
                  <h3 id="estimate-modal-title" className="text-2xl font-bold text-white leading-snug mb-2">
                    Get Your Project Blueprint &amp; Estimate
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    Configure your scope to preview typical timeline and investment range, then send your brief to our engineering leads.
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label
                      htmlFor="est-track"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Primary Track
                    </label>
                    <select
                      id="est-track"
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="w-full h-11 rounded-lg bg-[#111c33] border border-white/15 px-3 text-sm text-white font-medium focus:border-[#fbac3b]"
                    >
                      {TRACKS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Build Scale
                    </span>
                    <div className="grid grid-cols-3 gap-1 bg-[#111c33] border border-white/15 rounded-lg p-1">
                      {(['mvp', 'growth', 'enterprise'] as ScaleKey[]).map((key) => {
                        const active = scale === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setScale(key)}
                            className={`relative h-9 rounded-md text-xs font-bold capitalize transition-colors cursor-pointer whitespace-nowrap ${
                              active ? 'text-[#0f172a]' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="est-scale-pill"
                                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                className="absolute inset-0 bg-[#fbac3b] rounded-md"
                              />
                            )}
                            <span className="relative z-10">{key === 'mvp' ? 'MVP' : key}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Target Pace
                    </span>
                    <div className="grid grid-cols-2 gap-1 bg-[#111c33] border border-white/15 rounded-lg p-1">
                      {(['standard', 'fast'] as PaceKey[]).map((key) => {
                        const active = pace === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setPace(key)}
                            className={`relative h-9 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              active ? 'text-[#0f172a]' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="est-pace-pill"
                                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                className="absolute inset-0 bg-[#fbac3b] rounded-md"
                              />
                            )}
                            <span className="relative z-10">
                              {key === 'standard' ? 'Standard' : 'Accelerated'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-auto rounded-xl bg-white/5 border border-[#fbac3b]/35 p-4">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 pb-3 mb-3 border-b border-white/10">
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400 mb-0.5">
                        Indicative Investment
                      </span>
                      <strong className="text-base sm:text-lg font-extrabold text-[#fbac3b] tabular-nums whitespace-nowrap">
                        {activeData.budget}
                      </strong>
                    </div>
                    <div className="border-l border-white/10 pl-3 sm:pl-4 min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400 mb-0.5">
                        Typical Timeline
                      </span>
                      <strong className="text-base sm:text-lg font-extrabold text-[#fbac3b] tabular-nums whitespace-nowrap">
                        {timeline}
                      </strong>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-0">{activeData.note}</p>
                </div>
              </div>

              {/* Right Brief Form */}
              <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 bg-white flex flex-col">
                <div className="lg:pr-10 mb-5">
                  <h4 className="text-xl font-bold text-slate-900 mb-1">Send Your Project Brief</h4>
                  <p className="text-sm text-slate-600 mb-0">
                    Direct response from a Brinotech solutions architect within 1 business day. NDA available on request.
                  </p>
                </div>

                {status && (
                  <div
                    role="alert"
                    className={`mb-4 rounded-lg px-4 py-3 text-sm font-medium border ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-red-50 text-red-900 border-red-200'
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-name" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="est-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                      />
                    </div>
                    <div>
                      <label htmlFor="est-email" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="est-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="sarah@company.com"
                        className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="est-company" className="block text-xs font-bold text-slate-800 mb-1.5">
                      Company / Phone (Optional)
                    </label>
                    <input
                      id="est-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name or WhatsApp / Phone"
                      className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-[#fbac3b]"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-msg" className="block text-xs font-bold text-slate-800 mb-1.5">
                      What are you looking to build? *
                    </label>
                    <textarea
                      id="est-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Share core workflows, integrations, or target launch date..."
                      className="w-full rounded-lg border border-slate-300 p-3.5 text-sm text-slate-900 focus:border-[#fbac3b] resize-y"
                    />
                  </div>

                  <div className="pt-2 mt-auto flex flex-wrap items-center justify-between gap-4">
                    <ActionButton type="submit" variant="primary" size="md" showArrow disabled={submitting}>
                      {submitting ? 'Submitting Brief...' : 'Request 48h Estimate'}
                    </ActionButton>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 whitespace-nowrap">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      Confidential &middot; Zero Obligation
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
