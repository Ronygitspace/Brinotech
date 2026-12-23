import React, { useState } from 'react';
import {
  Check,
  Lock,
  ShoppingBag,
} from 'lucide-react';
import { SmartImage } from './ui/MotionPrimitives';

type TreasuryTab = 'overview' | 'approvals';

const INITIAL_TRANSFERS = [
  {
    id: 'TR-8412',
    beneficiary: 'Hanseatic Freight GmbH',
    rail: 'SEPA Instant',
    amount: '€142,500.00',
    status: 'pending' as 'pending' | 'approved' | 'settled',
  },
  {
    id: 'TR-8409',
    beneficiary: 'Northgate Cloud Ltd',
    rail: 'Faster Payments',
    amount: '£38,400.00',
    status: 'settled' as 'pending' | 'approved' | 'settled',
  },
  {
    id: 'TR-8404',
    beneficiary: 'Keller Components AG',
    rail: 'SWIFT GPI',
    amount: '$216,800.00',
    status: 'settled' as 'pending' | 'approved' | 'settled',
  },
  {
    id: 'TR-8398',
    beneficiary: 'Bayside Packaging Inc',
    rail: 'ACH Same-Day',
    amount: '$64,250.00',
    status: 'pending' as 'pending' | 'approved' | 'settled',
  },
];

function FintechPortalUI() {
  const [tab, setTab] = useState<TreasuryTab>('overview');
  const [transfers, setTransfers] = useState(INITIAL_TRANSFERS);

  const pendingCount = transfers.filter((t) => t.status === 'pending').length;

  const approveTransfer = (id: string) => {
    setTransfers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'approved' } : item)),
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_12px_36px_-18px_rgba(15,23,42,0.18)] flex flex-col h-full">
      {/* Browser chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-600 truncate max-w-[260px]">
          <Lock className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="truncate font-[var(--font-mono)]">treasury.nordpay.io/accounts</span>
        </div>
        <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap hidden sm:inline">
          EU-West · Multi-tenant
        </span>
      </div>

      {/* App header */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#0f172a] text-white flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <span className="text-sm font-extrabold tracking-tight text-white">NordPay Treasury</span>
          <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setTab('overview')}
              className={`min-h-[34px] px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                tab === 'overview' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              Cash Position
            </button>
            <button
              type="button"
              onClick={() => setTab('approvals')}
              className={`min-h-[34px] px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                tab === 'approvals' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              Approvals ({pendingCount})
            </button>
          </div>
        </div>
        <span className="text-[11px] text-slate-300 font-medium truncate max-w-full">
          Acme Europe GmbH · Role: CFO
        </span>
      </div>

      {/* App body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-4 bg-slate-50/60">
        {/* Account balances */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {[
            { ccy: 'USD Operating', bal: '$4,280,410', delta: '+2.4%' },
            { ccy: 'EUR Reserve', bal: '€2,915,820', delta: '+0.9%' },
            { ccy: 'GBP Payroll', bal: '£842,150', delta: '-0.3%' },
          ].map((acct) => (
            <div key={acct.ccy} className="rounded-xl border border-slate-200 bg-white p-3.5">
              <p className="text-[11px] font-medium text-slate-500 mb-1 truncate">{acct.ccy}</p>
              <p className="text-base font-extrabold text-slate-900 tabular-nums mb-0.5">
                {acct.bal}
              </p>
              <p className={`text-[11px] font-semibold tabular-nums mb-0 ${acct.delta.startsWith('-') ? 'text-rose-600' : 'text-emerald-700'}`}>
                {acct.delta} 30d
              </p>
            </div>
          ))}
        </div>

        {tab === 'overview' ? (
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <p className="text-xs font-bold text-slate-900 mb-0">Net Liquidity — Last 14 Days</p>
                <p className="text-[11px] text-slate-500 mb-0">Consolidated across 3 legal entities</p>
              </div>
              <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                Updated 14s ago
              </span>
            </div>
            <svg viewBox="0 0 560 120" className="w-full h-[108px] overflow-visible" role="img" aria-label="14-day consolidated cash liquidity trend">
              <defs>
                <linearGradient id="npGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[24, 56, 88].map((y) => (
                <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="#e2e8f0" strokeDasharray="3 4" />
              ))}
              <path
                d="M0,92 L45,84 L90,88 L140,68 L185,72 L235,52 L280,58 L330,42 L375,46 L425,30 L470,38 L520,22 L560,18 L560,112 L0,112 Z"
                fill="url(#npGrad)"
              />
              <polyline
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.2"
                strokeLinejoin="round"
                points="0,92 45,84 90,88 140,68 185,72 235,52 280,58 330,42 375,46 425,30 470,38 520,22 560,18"
              />
              <polyline
                fill="none"
                stroke="#d97706"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                points="0,98 90,94 185,84 280,76 375,66 470,58 560,48"
              />
              <circle cx="560" cy="18" r="4" fill="#0f172a" />
              <circle cx="560" cy="48" r="3.5" fill="#d97706" />
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] text-slate-500 pt-2 border-t border-slate-100 tabular-nums">
              <span>May 08</span>
              <span className="hidden sm:inline">May 12</span>
              <span>May 16</span>
              <span className="hidden sm:inline">May 20</span>
              <span className="font-semibold text-slate-700">Today · $8.32M equiv.</span>
            </div>
          </div>
        ) : null}

        {/* Transfers ledger */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-900 mb-0">
              {tab === 'approvals' ? 'Dual-Control Approval Queue' : 'Recent Outbound Transfers'}
            </p>
            <span className="text-[11px] text-slate-500">Tap Approve to test workflow</span>
          </div>
          <div className="divide-y divide-slate-100">
            {transfers.map((tr) => (
              <div
                key={tr.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 truncate mb-0">
                    {tr.beneficiary}
                  </p>
                  <p className="text-[11px] text-slate-500 mb-0 font-[var(--font-mono)]">
                    {tr.id} · {tr.rail}
                  </p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="font-bold text-slate-900 tabular-nums">{tr.amount}</span>
                  {tr.status === 'pending' ? (
                    <button
                      type="button"
                      onClick={() => approveTransfer(tr.id)}
                      className="min-h-[34px] px-3 py-1 rounded-md bg-[#0f172a] hover:bg-[#b45309] text-white text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
                    >
                      Approve
                    </button>
                  ) : tr.status === 'approved' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 whitespace-nowrap">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Approved
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                      Settled
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean caption strip below UI */}
      <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-slate-900 mb-0">
          Multi-Tenant Treasury Console
        </p>
        <p className="text-xs text-slate-500 mb-0">
          Row-level isolation · Maker-checker approvals · Audit logs
        </p>
      </div>
    </div>
  );
}

const CURRENCY_RATES = {
  EUR: { symbol: '€', rate: 1, label: 'EUR' },
  USD: { symbol: '$', rate: 1.09, label: 'USD' },
  GBP: { symbol: '£', rate: 0.85, label: 'GBP' },
} as const;

const FABRIC_SWATCHES = [
  { name: 'Oatmeal Bouclé', hex: '#e5dfd3', addEur: 0 },
  { name: 'Slate Wool', hex: '#64748b', addEur: 60 },
  { name: 'Cognac Leather', hex: '#92400e', addEur: 190 },
];

function HeadlessStorefrontUI() {
  const [currency, setCurrency] = useState<'EUR' | 'USD' | 'GBP'>('EUR');
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [bagCount, setBagCount] = useState(1);

  const cur = CURRENCY_RATES[currency];
  const swatch = FABRIC_SWATCHES[swatchIdx];
  const basePriceEur = 680 + swatch.addEur;
  const displayPrice = `${cur.symbol}${Math.round(basePriceEur * cur.rate).toLocaleString()}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_12px_36px_-18px_rgba(15,23,42,0.18)] flex flex-col h-full">
      {/* Browser chrome */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-600 truncate">
          <Lock className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="truncate font-[var(--font-mono)]">store.skandiahome.com</span>
        </div>
        <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap hidden sm:inline">
          0.9s LCP
        </span>
      </div>

      {/* Storefront header */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5 bg-white">
        <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-slate-900">
          Skandia Home
        </span>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-md">
            {(['EUR', 'USD', 'GBP'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`min-h-[28px] px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                  currency === code ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 tabular-nums">
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bagCount}</span>
          </span>
        </div>
      </div>

      {/* Product photo (clean real photography — zero baked-in AI UI text) */}
      <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
        <SmartImage
          src="/src/assets/images/stock_stockholm_furniture_studio_1796981654052.jpg"
          alt="Sora Oak Lounge Chair in sunlit Stockholm showroom"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Real coded product details & live swatch selector */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="text-base font-bold text-slate-900 mb-0">Sora Oak Lounge Chair</h3>
            <span className="text-lg font-extrabold text-slate-900 tabular-nums">{displayPrice}</span>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            Smoked European oak · 14 in stock (Rotterdam warehouse)
          </p>

          <p className="text-[11px] font-semibold text-slate-700 mb-2">
            Upholstery: <span className="font-normal text-slate-500">{swatch.name}</span>
          </p>
          <div className="flex items-center gap-2.5">
            {FABRIC_SWATCHES.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                aria-label={`Select ${s.name}`}
                onClick={() => setSwatchIdx(idx)}
                className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform ${
                  swatchIdx === idx
                    ? 'border-[#0f172a] scale-105 ring-2 ring-slate-200'
                    : 'border-slate-300 hover:scale-105'
                }`}
                style={{ backgroundColor: s.hex }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setBagCount((c) => c + 1)}
          className="w-full py-2.5 px-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold tracking-wide cursor-pointer transition-colors"
        >
          Add to Bag · {displayPrice}
        </button>
      </div>

      {/* Clean caption strip below UI */}
      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-slate-900 mb-0">Headless Storefront</p>
        <p className="text-xs text-slate-500 mb-0">Live currency · ERP inventory sync</p>
      </div>
    </div>
  );
}

export function WebEngineeringGallery() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7">
        <FintechPortalUI />
      </div>
      <div className="lg:col-span-5">
        <HeadlessStorefrontUI />
      </div>
    </div>
  );
}

export function WebArchitecturePreview({ active }: { active: 'saas' | 'commerce' | 'ledger' }) {
  if (active === 'saas') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0f172a] p-4 sm:p-5 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
            <span className="font-[var(--font-mono)] text-[11px] text-slate-300">workspace.config.ts</span>
            <span className="text-[11px] font-semibold text-emerald-300">RLS Active</span>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { name: 'Tenant Workspace Isolation', val: 'Postgres Policy' },
              { name: 'Auth & Directory Sync', val: 'SAML 2.0 / OIDC' },
              { name: 'Subscription Metering', val: 'Stripe Webhooks' },
              { name: 'Cache Layer', val: 'Redis Edge TTL' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between gap-2 py-1.5 border-b border-white/[0.06] last:border-b-0">
                <span className="text-slate-300">{row.name}</span>
                <span className="font-[var(--font-mono)] text-[11px] font-semibold text-[#fbac3b]">{row.val}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-slate-400 pt-3 mb-0">
          Every query passes tenant context before touching PostgreSQL.
        </p>
      </div>
    );
  }

  if (active === 'commerce') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0f172a] p-4 sm:p-5 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
            <span className="font-[var(--font-mono)] text-[11px] text-slate-300">edge-storefront.spec</span>
            <span className="text-[11px] font-semibold text-emerald-300">ISR Ready</span>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { name: 'Product Catalog Pages', val: 'Edge SSR / ISR' },
              { name: 'Warehouse Stock Sync', val: 'SAP / Shopify Plus' },
              { name: 'Multi-Currency Prices', val: 'USD · EUR · GBP' },
              { name: 'Core Web Vitals Budget', val: 'LCP < 1.0s' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between gap-2 py-1.5 border-b border-white/[0.06] last:border-b-0">
                <span className="text-slate-300">{row.name}</span>
                <span className="font-[var(--font-mono)] text-[11px] font-semibold text-[#fbac3b]">{row.val}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-slate-400 pt-3 mb-0">
          Static product shells stay fast even during seasonal traffic spikes.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0f172a] p-4 sm:p-5 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
          <span className="font-[var(--font-mono)] text-[11px] text-slate-300">ledger-engine.ts</span>
          <span className="text-[11px] font-semibold text-emerald-300">Idempotent</span>
        </div>
        <div className="space-y-2.5 text-xs">
          {[
            { name: 'Posting Model', val: 'Double-Entry SQL' },
            { name: 'Event Stream', val: 'Kafka + Retries' },
            { name: 'Live Client Push', val: 'WebSockets < 50ms' },
            { name: 'Sign-Off Rules', val: 'Maker-Checker' },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between gap-2 py-1.5 border-b border-white/[0.06] last:border-b-0">
              <span className="text-slate-300">{row.name}</span>
              <span className="font-[var(--font-mono)] text-[11px] font-semibold text-[#fbac3b]">{row.val}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-slate-400 pt-3 mb-0">
        Duplicate webhooks never double-charge or corrupt running balances.
      </p>
    </div>
  );
}
