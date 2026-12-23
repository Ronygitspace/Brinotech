import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import { useSite } from '../context/SiteContext';

type ScopeTier = 'mvp' | 'growth' | 'enterprise';
type IntegrationLevel = 'standalone' | 'apis' | 'erp';
type SecurityTier = 'cloud' | 'vpc' | 'airgap';
type PaceTier = 'standard' | 'accelerated';

interface BaseBand {
  low: number;
  high: number;
  weeksLow: number;
  weeksHigh: number;
  team: string;
}

const SERVICE_BASE_BANDS: Record<string, Record<ScopeTier, BaseBand>> = {
  'custom-software': {
    mvp: { low: 14000, high: 25000, weeksLow: 6, weeksHigh: 9, team: '1 Architect · 2 Senior Eng · 1 QA' },
    growth: { low: 28000, high: 55000, weeksLow: 12, weeksHigh: 16, team: '1 Architect · 3 Senior Eng · 1 QA' },
    enterprise: { low: 60000, high: 110000, weeksLow: 18, weeksHigh: 26, team: '1 Lead · 4–5 Senior Eng · DevOps & QA' },
  },
  'private-llm-rag': {
    mvp: { low: 45000, high: 75000, weeksLow: 7, weeksHigh: 10, team: '1 AI Architect · 2 ML/Backend Eng' },
    growth: { low: 85000, high: 160000, weeksLow: 12, weeksHigh: 16, team: '1 AI Lead · 3 ML/Infra Eng · 1 QA' },
    enterprise: { low: 175000, high: 350000, weeksLow: 18, weeksHigh: 28, team: 'Dedicated LLM, GPU & Security Squad' },
  },
  'ai-automation-workflows': {
    mvp: { low: 9000, high: 18000, weeksLow: 4, weeksHigh: 6, team: '1 Solutions Lead · 1–2 Automation Eng' },
    growth: { low: 20000, high: 38000, weeksLow: 8, weeksHigh: 11, team: '1 Lead · 2 Senior Eng · 1 QA' },
    enterprise: { low: 42000, high: 85000, weeksLow: 12, weeksHigh: 18, team: '1 Architect · 3 Eng · Monitoring Lead' },
  },
  'ai-voice-agents': {
    mvp: { low: 9000, high: 18000, weeksLow: 4, weeksHigh: 6, team: '1 Voice Architect · 1–2 Python Eng' },
    growth: { low: 20000, high: 42000, weeksLow: 8, weeksHigh: 11, team: '1 Lead · 2 Telephony/AI Eng · 1 QA' },
    enterprise: { low: 45000, high: 90000, weeksLow: 12, weeksHigh: 18, team: '1 Architect · 3–4 Voice & Infra Eng' },
  },
  'mobile-apps': {
    mvp: { low: 15000, high: 26000, weeksLow: 7, weeksHigh: 10, team: '1 Mobile Lead · 2 Flutter/API Eng' },
    growth: { low: 28000, high: 52000, weeksLow: 12, weeksHigh: 16, team: '1 Lead · 2 Mobile · 1 Backend · 1 QA' },
    enterprise: { low: 58000, high: 115000, weeksLow: 18, weeksHigh: 26, team: 'Native iOS/Android + Backend Squad' },
  },
  'web-engineering': {
    mvp: { low: 12000, high: 22000, weeksLow: 6, weeksHigh: 8, team: '1 Lead · 2 Full-Stack Eng · 1 QA' },
    growth: { low: 24000, high: 48000, weeksLow: 10, weeksHigh: 14, team: '1 Architect · 3 Full-Stack · 1 QA' },
    enterprise: { low: 55000, high: 110000, weeksLow: 16, weeksHigh: 24, team: '1 Lead · 4 Senior Eng · DevOps & QA' },
  },
};

function fmtK(value: number): string {
  if (value >= 1000) {
    return `$${Math.round(value / 1000)}k`;
  }
  return `$${value.toLocaleString()}`;
}

export function InlineProjectEstimator({
  slug,
  serviceName,
  estimatePreset,
}: {
  slug: string;
  serviceName: string;
  estimatePreset: string;
}) {
  const { openEstimateModal } = useSite();
  const isPrivateLlm = slug === 'private-llm-rag';

  const [scope, setScope] = useState<ScopeTier>('growth');
  const [integrations, setIntegrations] = useState<IntegrationLevel>('apis');
  const [security, setSecurity] = useState<SecurityTier>(isPrivateLlm ? 'vpc' : 'cloud');
  const [pace, setPace] = useState<PaceTier>('standard');

  const bands = SERVICE_BASE_BANDS[slug] || SERVICE_BASE_BANDS['custom-software'];
  const base = bands[scope];

  const calc = useMemo(() => {
    const intAddLow = integrations === 'standalone' ? 0 : integrations === 'apis' ? (isPrivateLlm ? 6000 : 2500) : isPrivateLlm ? 18000 : 7500;
    const intAddHigh = integrations === 'standalone' ? 0 : integrations === 'apis' ? (isPrivateLlm ? 12000 : 5000) : isPrivateLlm ? 35000 : 14000;

    // For Private LLM, Private VPC is baseline so only charge extra on Air-Gapped
    const secAddLow = isPrivateLlm
      ? security === 'airgap'
        ? 25000
        : 0
      : security === 'cloud'
        ? 0
        : security === 'vpc'
          ? 4000
          : 12000;
    const secAddHigh = isPrivateLlm
      ? security === 'airgap'
        ? 45000
        : 0
      : security === 'cloud'
        ? 0
        : security === 'vpc'
          ? 9000
          : 22000;

    const subtotalLow = base.low + intAddLow + secAddLow;
    const subtotalHigh = base.high + intAddHigh + secAddHigh;

    const paceAddLow = pace === 'accelerated' ? Math.round(subtotalLow * 0.2) : 0;
    const paceAddHigh = pace === 'accelerated' ? Math.round(subtotalHigh * 0.2) : 0;

    const totalLow = subtotalLow + paceAddLow;
    const totalHigh = subtotalHigh + paceAddHigh;

    const extraWeeks =
      (integrations === 'erp' ? 2 : integrations === 'apis' ? 1 : 0) +
      (security === 'airgap' ? 3 : security === 'vpc' && !isPrivateLlm ? 1 : 0);

    const wLow = Math.max(3, Math.round((base.weeksLow + extraWeeks) * (pace === 'accelerated' ? 0.78 : 1)));
    const wHigh = Math.max(wLow + 1, Math.round((base.weeksHigh + extraWeeks) * (pace === 'accelerated' ? 0.78 : 1)));

    const items = [
      { label: 'Core Engineering & Architecture', low: base.low, high: base.high },
      {
        label:
          integrations === 'standalone'
            ? 'Integrations (Standalone build)'
            : integrations === 'apis'
              ? 'API, CRM & Webhook Integrations'
              : 'ERP / Legacy System Connectors',
        low: intAddLow,
        high: intAddHigh,
      },
      {
        label: isPrivateLlm
          ? security === 'airgap'
            ? 'Air-Gapped On-Prem Hardening'
            : 'Private VPC & RBAC Baseline'
          : security === 'cloud'
            ? 'Standard Cloud Security'
            : security === 'vpc'
              ? 'Private VPC, SSO & Audit Logging'
              : 'Air-Gapped / Regulated Compliance',
        low: secAddLow,
        high: secAddHigh,
      },
    ];

    if (pace === 'accelerated') {
      items.push({ label: 'Accelerated Delivery Staffing (+20%)', low: paceAddLow, high: paceAddHigh });
    }

    return { totalLow, totalHigh, wLow, wHigh, items };
  }, [base, integrations, isPrivateLlm, pace, security]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 bg-white border-b lg:border-b-0 lg:border-r border-slate-200">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1.5">
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
            Estimate Your {serviceName} Build
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Adjust scope, integrations, hosting, and pace to preview a realistic range before booking a call.
          </p>

          <div className="space-y-5">
            {/* Scope */}
            <div>
              <p className="text-xs font-bold text-slate-800 mb-2">1. Build Scope</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'mvp', label: 'Focused MVP' },
                    { id: 'growth', label: 'Growth Build' },
                    { id: 'enterprise', label: 'Enterprise Scale' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScope(opt.id)}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                      scope === opt.id
                        ? 'bg-[#0b1120] border-[#0b1120] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Integrations */}
            <div>
              <p className="text-xs font-bold text-slate-800 mb-2">2. Integrations</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'standalone', label: 'Standalone' },
                    { id: 'apis', label: '2–4 APIs / CRM' },
                    { id: 'erp', label: 'ERP / Legacy' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntegrations(opt.id)}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                      integrations === opt.id
                        ? 'bg-[#0b1120] border-[#0b1120] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Security & Hosting */}
            <div>
              <p className="text-xs font-bold text-slate-800 mb-2">3. Hosting &amp; Compliance</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(isPrivateLlm
                  ? ([
                      { id: 'vpc', label: 'Private VPC' },
                      { id: 'airgap', label: 'Air-Gapped' },
                      { id: 'cloud', label: 'Hybrid VPC' },
                    ] as const)
                  : ([
                      { id: 'cloud', label: 'Standard Cloud' },
                      { id: 'vpc', label: 'Private VPC / SSO' },
                      { id: 'airgap', label: 'Regulated / On-Prem' },
                    ] as const)
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSecurity(opt.id)}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                      security === opt.id
                        ? 'bg-[#0b1120] border-[#0b1120] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Pace */}
            <div>
              <p className="text-xs font-bold text-slate-800 mb-2">4. Target Pace</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    { id: 'standard', label: 'Standard Cadence' },
                    { id: 'accelerated', label: 'Accelerated (+20%)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPace(opt.id)}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                      pace === opt.id
                        ? 'bg-[#0b1120] border-[#0b1120] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live breakdown */}
        <div className="lg:col-span-5 p-4 sm:p-6 md:p-8 bg-[#0b1120] text-white flex flex-col justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Estimated Budget Range
            </p>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#fbac3b] tracking-tight tabular-nums mb-1">
              {fmtK(calc.totalLow)} – {fmtK(calc.totalHigh)}
            </p>
            <p className="text-xs text-slate-300 tabular-nums mb-6">
              Typical timeline: <strong className="text-white">{calc.wLow} – {calc.wHigh} weeks</strong> · {base.team}
            </p>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Cost Breakdown
              </p>
              {calc.items.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 text-xs py-2 border-b border-white/[0.06] last:border-b-0"
                >
                  <span className="text-slate-300 leading-snug">{row.label}</span>
                  <span className="font-[var(--font-mono)] font-semibold text-white tabular-nums whitespace-nowrap shrink-0">
                    {row.low === 0 && row.high === 0 ? 'Included' : `${fmtK(row.low)} – ${fmtK(row.high)}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => openEstimateModal(estimatePreset)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold cursor-pointer transition-colors"
            >
              <span>Request Formal Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="text-[11px] text-slate-400 text-center mt-2.5 mb-0">
              Indicative USD range · Final quote confirmed after discovery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
