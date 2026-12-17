import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  FileCode2,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { SmartImage } from './ui/MotionPrimitives';

export interface ProcessStep {
  num: string;
  title: string;
  shortTitle: string;
  desc: string;
  img: string;
  deliverables: string[];
  cadence: string;
}

const STEP_ICONS = [Compass, FileCode2, Code2, ShieldCheck, Rocket];
const LIFECYCLE_PULSE_MS = 1400;

export const DELIVERY_PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery & Requirements Alignment',
    shortTitle: 'Discovery & Scope',
    desc: 'We run structured stakeholder workshops to capture functional goals, third-party integrations, compliance constraints, and success metrics. Timelines scale realistically to project complexity—producing an approved roadmap before engineering begins.',
    img: '/static/images/about/process-3.jpg',
    cadence: 'Stage 01 · Requirements & Scoping',
    deliverables: [
      'Stakeholder workshops, workflow mapping & system audit',
      'Core requirements brief, risk register & scope-calibrated timeline',
      'Cloud, database, mobile & AI/LLM feasibility architecture',
    ],
  },
  {
    num: '02',
    title: 'Technical Architecture & UX Specification',
    shortTitle: 'Architecture & Spec',
    desc: 'Our solution architects and UX leads convert approved requirements into exact data schemas, API contracts, AI guardrail policies, and clickable interface specs—eliminating ambiguity and protecting delivery predictability.',
    img: '/static/images/about/process-2.jpg',
    cadence: 'Stage 02 · Blueprint & Contracts',
    deliverables: [
      'End-to-end UX wireframes, design system & user flows',
      'Database schemas, REST/GraphQL API contracts & RBAC rules',
      'Private VPC isolation & LLM tool-calling guardrail spec',
    ],
  },
  {
    num: '03',
    title: 'Iterative Sprint Engineering',
    shortTitle: 'Sprint Engineering',
    desc: 'Senior backend, web, mobile, and AI engineers execute in transparent two-week sprints—shipping peer-reviewed code to live staging environments so your team tests progress continuously across even multi-month enterprise builds.',
    img: '/static/images/about/process-1.jpg',
    cadence: 'Stage 03 · Build & Live Staging',
    deliverables: [
      'Two-week Agile sprint increments scaled to release scope',
      'Peer-reviewed repositories, CI/CD & persistent staging previews',
      'Scheduled stakeholder demos & transparent velocity reporting',
    ],
  },
  {
    num: '04',
    title: 'Automated QA & Security Hardening',
    shortTitle: 'QA & Security',
    desc: 'Dedicated QA and security engineers verify every build with automated integration tests, cross-device validation, load benchmarks, and OWASP/RAG accuracy audits—ensuring reliability under real-world traffic before go-live.',
    img: '/static/images/about/structure_sass.png',
    cadence: 'Stage 04 · Verification & UAT',
    deliverables: [
      'Automated end-to-end, API contract & regression test suites',
      'Cross-browser web, iOS/Android & high-concurrency load tests',
      'Security review, RAG citation checks & formal UAT sign-off',
    ],
  },
  {
    num: '05',
    title: 'Production Launch & Operational Handover',
    shortTitle: 'Launch & Handover',
    desc: 'We manage zero-downtime cloud deployment, observability dashboards, team runbooks, and training—transferring 100% of source code and IP with optional ongoing SLA support as your platform scales.',
    img: '/static/images/bg/counter.jpg',
    cadence: 'Stage 05 · Go-Live & SLA',
    deliverables: [
      'Zero-downtime production rollout, backups & live alerting',
      'System documentation, deployment runbooks & team onboarding',
      '100% repository & IP handover plus ongoing SLA maintenance',
    ],
  },
];

export function DeliveryProcessAnimated() {
  // User-controlled selection ONLY — never auto-changes the bottom image or explanation
  const [selectedIdx, setSelectedIdx] = useState(0);
  // Independent continuous ambient lifecycle pulse flowing 01 -> 05 -> 01
  const [flowIdx, setFlowIdx] = useState(0);
  const totalSteps = DELIVERY_PROCESS_STEPS.length;

  useEffect(() => {
    DELIVERY_PROCESS_STEPS.forEach((step) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = step.img;
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFlowIdx((prev) => (prev + 1) % totalSteps);
    }, LIFECYCLE_PULSE_MS);
    return () => window.clearInterval(timer);
  }, [totalSteps]);

  const currentStep = DELIVERY_PROCESS_STEPS[selectedIdx];
  const StepIcon = STEP_ICONS[selectedIdx] || Compass;

  const selectStep = (idx: number) => {
    setSelectedIdx(((idx % totalSteps) + totalSteps) % totalSteps);
  };

  return (
    <MotionConfig reducedMotion="never">
      <div className="space-y-4 lg:space-y-5">
        {/* Continuous End-to-End Lifecycle Rail (Manual click changes panel below) */}
        <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 sm:px-5 sm:py-4 lg:px-6 lg:py-4 shadow-[0_6px_22px_rgba(15,23,42,0.03)]">
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-3.5">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.11em] text-slate-500">
              End-to-End Lifecycle &middot;{' '}
              <span className="text-[#d97706] tabular-nums">
                Phase {currentStep.num} / 0{totalSteps}
              </span>
              <span className="hidden md:inline text-slate-400 font-semibold normal-case tracking-normal ml-2">
                &mdash; Select any phase below to inspect deliverables
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => selectStep(selectedIdx - 1)}
                aria-label="Previous delivery phase"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => selectStep(selectedIdx + 1)}
                aria-label="Next delivery phase"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Connected Horizontal Pipeline Track with Continuous Ambient Sweep 01 -> 05 */}
          <div className="relative">
            {/* Desktop/Tablet continuous rail beam */}
            <div
              className="hidden sm:block absolute top-5 left-[10%] right-[10%] h-[3px] rounded-full bg-slate-100 overflow-hidden"
              aria-hidden="true"
            >
              {/* Static selected completion bar */}
              <motion.div
                className="h-full w-full origin-left bg-slate-900/20"
                initial={false}
                animate={{ scaleX: selectedIdx / (totalSteps - 1) }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Continuous ambient lifecycle sweep travelling 01 -> 05 infinitely */}
              <motion.div
                className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#fbac3b] to-transparent"
                animate={{ x: ['-100%', '400%'] }}
                transition={{
                  duration: (LIFECYCLE_PULSE_MS * totalSteps) / 1000,
                  ease: 'linear',
                  repeat: Infinity,
                }}
              />
            </div>

            {/* Mobile continuous lifecycle sweep */}
            <div
              className="sm:hidden relative h-1.5 w-full rounded-full bg-slate-100 overflow-hidden mb-2.5"
              aria-hidden="true"
            >
              <motion.div
                className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-gradient-to-r from-[#0f172a] via-[#fbac3b] to-[#d97706]"
                animate={{ x: ['-100%', '350%'] }}
                transition={{
                  duration: (LIFECYCLE_PULSE_MS * totalSteps) / 1000,
                  ease: 'linear',
                  repeat: Infinity,
                }}
              />
            </div>

            <div
              className="grid grid-cols-5 gap-1 sm:gap-2.5 relative z-10"
              role="tablist"
              aria-label="Delivery process phases"
            >
              {DELIVERY_PROCESS_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx] || Compass;
                const isSelected = idx === selectedIdx;
                const isCompleted = idx < selectedIdx;
                const isPulseActive = idx === flowIdx;

                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectStep(idx)}
                    className="group flex flex-col items-center text-center focus-visible:outline-[#fbac3b] rounded-xl py-1 px-1 cursor-pointer"
                  >
                    <div className="relative mb-1.5">
                      {/* Continuous ambient lifecycle ring hopping smoothly 01 -> 05 */}
                      {isPulseActive && (
                        <motion.span
                          layoutId="lifecycle-flow-ring"
                          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                          className="absolute -inset-1.5 rounded-xl border-2 border-[#fbac3b]/70 bg-[#fbac3b]/10"
                          aria-hidden="true"
                        />
                      )}

                      <motion.div
                        animate={{
                          scale: isSelected ? 1.06 : isPulseActive ? 1.03 : 1,
                        }}
                        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                        className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#0f172a] text-[#fbac3b] border-[#0f172a] shadow-md'
                            : isCompleted
                            ? 'bg-[#fbac3b] text-[#0f172a] border-[#fbac3b]'
                            : isPulseActive
                            ? 'bg-amber-50 text-[#d97706] border-[#fbac3b]'
                            : 'bg-white text-slate-500 border-slate-200 group-hover:border-slate-400 group-hover:text-slate-900'
                        }`}
                      >
                        {isCompleted && !isSelected ? (
                          <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                        ) : (
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        )}
                      </motion.div>
                    </div>

                    <span
                      className={`font-[var(--font-mono)] text-[11px] font-bold tabular-nums leading-none mb-0.5 transition-colors ${
                        isSelected
                          ? 'text-[#0f172a]'
                          : isPulseActive
                          ? 'text-[#d97706]'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`hidden md:block text-[11px] lg:text-xs font-bold leading-tight max-w-[140px] transition-colors ${
                        isSelected
                          ? 'text-slate-900 underline decoration-[#fbac3b] decoration-2 underline-offset-4'
                          : isPulseActive
                          ? 'text-slate-700'
                          : 'text-slate-500 group-hover:text-slate-900'
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* User-Controlled Detail Showcase Card (Fitted cleanly to desktop viewport) */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentStep.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[320px] xl:min-h-[340px]"
            >
              {/* Visual Frame */}
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] xl:min-h-[340px] bg-slate-900 overflow-hidden">
                <SmartImage
                  src={currentStep.img}
                  alt={currentStep.title}
                  loading="eager"
                  className="lg:absolute lg:inset-0 w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/80 via-[#0b1120]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-[var(--font-mono)] text-xs font-bold tracking-wider uppercase text-[#fbac3b]">
                    {currentStep.cadence}
                  </span>
                </div>
              </div>

              {/* Phase Explanation & Deliverables */}
              <div className="lg:col-span-7 p-5 sm:p-6 lg:px-8 lg:py-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0f172a] text-[#fbac3b] flex items-center justify-center shrink-0">
                    <StepIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-[var(--font-mono)] text-xs font-bold text-[#d97706]">
                      Phase {currentStep.num} of 0{totalSteps}
                    </span>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-900 mb-0 leading-tight">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {currentStep.desc}
                </p>

                <div className="border-t border-slate-100 pt-3.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-2">
                    How We Execute &amp; What You Receive
                  </span>
                  <ul className="space-y-1.5 mb-0">
                    {currentStep.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800"
                      >
                        <Check className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5 stroke-[2.5]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
