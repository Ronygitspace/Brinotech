import React, { useState } from 'react';
import { FileText, Folder, Lock, ShieldCheck } from 'lucide-react';
import { SmartImage } from './ui/MotionPrimitives';

type CitationId = 1 | 2 | 3;

const CLAUSES: Array<{
  id: CitationId;
  section: string;
  heading: string;
  body: string;
  page: number;
}> = [
  {
    id: 1,
    section: '8.1',
    heading: 'Termination for Cause',
    body: 'Either party may terminate this Agreement upon written notice if the other party commits a material breach of its obligations and fails to remedy that breach within the cure period set out in Section 8.2.',
    page: 14,
  },
  {
    id: 2,
    section: '8.2',
    heading: 'Notice and Cure Period',
    body: 'The non-breaching party must deliver written notice describing the breach in reasonable detail. The receiving party has thirty (30) calendar days from receipt to cure the breach before termination takes effect.',
    page: 14,
  },
  {
    id: 3,
    section: '9.3',
    heading: 'Security Incident Notification',
    body: 'If an unauthorized disclosure of confidential data occurs, the affected party shall notify the other in writing within forty-eight (48) hours of confirmation and cooperate on remediation steps.',
    page: 17,
  },
];

const FOLDERS = [
  { name: 'Master Agreements', count: 312, restricted: false },
  { name: 'HR & Policies', count: 148, restricted: false },
  { name: 'Vendor Addenda', count: 94, restricted: false },
  { name: 'M&A Board Minutes', count: 27, restricted: true },
];

export function PrivateRagWorkbench() {
  const [activeCitation, setActiveCitation] = useState<CitationId>(1);
  const currentClause = CLAUSES.find((c) => c.id === activeCitation) || CLAUSES[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#0b1120] text-white overflow-hidden shadow-[0_14px_38px_-18px_rgba(15,23,42,0.28)] flex flex-col h-full">
      {/* Clean app bar — intentionally no browser URL bar */}
      <div className="px-4 sm:px-5 py-3 bg-[#0f172a] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#fbac3b]/15 border border-[#fbac3b]/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#fbac3b]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-extrabold tracking-tight text-white mb-0 leading-none">
              VaultDesk
            </p>
            <p className="text-[10px] text-slate-400 mb-0 mt-0.5 leading-none">
              Sample internal workspace · Private VPC
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium text-emerald-300 whitespace-nowrap">
          Zero external egress
        </span>
      </div>

      {/* Three-pane workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-[360px]">
        {/* Left: Permission-scoped document folders */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 p-3.5 bg-[#0b1120] flex flex-col justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
              Document Access
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1 mb-0">
              {FOLDERS.map((folder, idx) => (
                <li
                  key={folder.name}
                  className={`flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-[11px] ${
                    idx === 0
                      ? 'bg-white/10 text-white font-semibold'
                      : folder.restricted
                      ? 'text-slate-500'
                      : 'text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    {folder.restricted ? (
                      <Lock className="w-3 h-3 text-slate-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <Folder className="w-3 h-3 text-[#fbac3b] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{folder.name}</span>
                  </span>
                  <span className="text-[10px] tabular-nums text-slate-400 shrink-0">
                    {folder.restricted ? 'Locked' : folder.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[10px] text-slate-400 px-2 leading-relaxed mb-0">
            Access synced with Active Directory groups. Restricted folders never enter search results.
          </p>
        </aside>

        {/* Middle: Q&A response with interactive citation markers */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 p-4 flex flex-col justify-between gap-4 bg-[#0f172a]/70">
          <div className="space-y-3">
            <div className="rounded-lg bg-white/[0.06] border border-white/10 px-3 py-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Question
              </p>
              <p className="text-xs font-medium text-white leading-snug mb-0">
                Does the Northbridge MSA allow termination for convenience?
              </p>
            </div>

            <div className="text-xs text-slate-200 leading-relaxed space-y-2.5">
              <p className="mb-0">
                No. The reviewed agreement only permits termination for cause after a material breach.{' '}
                <button
                  type="button"
                  onClick={() => setActiveCitation(1)}
                  className={`inline-flex items-center justify-center min-w-[28px] min-h-[24px] px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums cursor-pointer transition-colors ${
                    activeCitation === 1
                      ? 'bg-[#fbac3b] text-[#0f172a]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  [1]
                </button>
              </p>
              <p className="mb-0">
                Written notice is required, followed by a 30-day cure period before termination takes effect.{' '}
                <button
                  type="button"
                  onClick={() => setActiveCitation(2)}
                  className={`inline-flex items-center justify-center min-w-[28px] min-h-[24px] px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums cursor-pointer transition-colors ${
                    activeCitation === 2
                      ? 'bg-[#fbac3b] text-[#0f172a]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  [2]
                </button>
              </p>
              <p className="mb-0">
                Data disclosure incidents follow a separate 48-hour written notification rule.{' '}
                <button
                  type="button"
                  onClick={() => setActiveCitation(3)}
                  className={`inline-flex items-center justify-center min-w-[28px] min-h-[24px] px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums cursor-pointer transition-colors ${
                    activeCitation === 3
                      ? 'bg-[#fbac3b] text-[#0f172a]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  [3]
                </button>
              </p>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 pt-2 border-t border-white/10 mb-0">
            Tap [1], [2], or [3] to jump straight to the source clause.
          </p>
        </div>

        {/* Right: Clean, typo-free contract page viewer */}
        <div className="lg:col-span-5 bg-slate-100 p-4 flex flex-col gap-2.5 text-slate-900">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5 truncate">
              <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="truncate font-[var(--font-mono)]">Northbridge_MSA_2026.pdf</span>
            </span>
            <span className="tabular-nums shrink-0 text-slate-500">
              Page {currentClause.page}
            </span>
          </div>

          <div className="rounded-lg bg-white border border-slate-200 shadow-sm p-4 flex-1 space-y-3">
            {CLAUSES.map((clause) => {
              const isSelected = clause.id === activeCitation;
              return (
                <div
                  key={clause.id}
                  onClick={() => setActiveCitation(clause.id)}
                  className={`rounded-md p-2.5 cursor-pointer transition-colors border ${
                    isSelected
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-white border-transparent hover:bg-slate-50'
                  }`}
                >
                  <p className="text-[11px] font-bold text-slate-900 mb-1">
                    {clause.section} {clause.heading}
                  </p>
                  <p className="text-[11px] text-slate-700 leading-relaxed mb-0">
                    {clause.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Caption strip */}
      <div className="px-5 py-3 bg-[#0f172a] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-white mb-0">
          Cited Document Retrieval Interface
        </p>
        <p className="text-[11px] text-slate-400 mb-0">
          Illustrative UI preview · Not a live client dataset
        </p>
      </div>
    </div>
  );
}

export function PrivateRagGallery() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-8">
        <PrivateRagWorkbench />
      </div>
      <div className="lg:col-span-4">
        <figure className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0b1120] h-full min-h-[280px] aspect-[4/3] lg:aspect-auto m-0">
          <SmartImage
            src="/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg"
            alt="Executive legal team reviewing internal compliance policies"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/30 to-transparent" />
          <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
              Matches Existing Permissions
            </p>
            <p className="text-sm text-slate-100 leading-relaxed mb-0">
              Synced with Active Directory so staff only retrieve files they can already open.
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
