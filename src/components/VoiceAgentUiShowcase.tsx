import React, { useState } from 'react';
import {
  CheckCircle2,
  Mic,
  Pause,
  PhoneCall,
  Play,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SmartImage } from './ui/MotionPrimitives';

type CallScenarioId = 'clinic' | 'vip' | 'dispatch';

interface TranscriptTurn {
  speaker: 'caller' | 'assistant' | 'tool';
  time: string;
  text: string;
}

interface CallScenario {
  id: CallScenarioId;
  label: string;
  direction: string;
  language: string;
  duration: string;
  avgLatency: string;
  outcome: string;
  escalation: string;
  crmNote: string;
  turns: TranscriptTurn[];
}

const CALL_SCENARIOS: CallScenario[] = [
  {
    id: 'clinic',
    label: 'Clinic Booking',
    direction: 'Inbound · Local Line',
    language: 'English',
    duration: '01:48',
    avgLatency: '430ms',
    outcome: 'Appointment confirmed',
    escalation: 'Not needed',
    crmNote: 'Booked Tue 10:30 AM with Dr. Patel · SMS reminder queued · Caller phone redacted',
    turns: [
      {
        speaker: 'caller',
        time: '00:04',
        text: 'Hi, do you have any openings tomorrow morning for a dental checkup?',
      },
      {
        speaker: 'tool',
        time: '00:06',
        text: 'Checked calendar API · Found 2 morning slots (09:15, 10:30)',
      },
      {
        speaker: 'assistant',
        time: '00:07',
        text: 'Yes, Dr. Patel is free tomorrow at 9:15 AM or 10:30 AM. Which one suits you better?',
      },
      {
        speaker: 'caller',
        time: '00:14',
        text: '10:30 works great. My number is [Phone redacted].',
      },
      {
        speaker: 'tool',
        time: '00:16',
        text: 'Slot held (#APT-4821) · SMS confirmation scheduled',
      },
      {
        speaker: 'assistant',
        time: '00:17',
        text: 'You are booked for 10:30 AM tomorrow. I have just sent a text confirmation to your mobile.',
      },
    ],
  },
  {
    id: 'vip',
    label: 'VIP Order Desk',
    direction: 'Inbound · Gulf Trunk',
    language: 'English / Arabic',
    duration: '02:14',
    avgLatency: '465ms',
    outcome: 'Warm transfer completed',
    escalation: 'Transferred to specialist',
    crmNote: 'Order #SO-9140 verified · Switched EN -> AR smoothly · Summary pushed to live agent',
    turns: [
      {
        speaker: 'caller',
        time: '00:03',
        text: 'I need to change the delivery address on order SO-9140 before it leaves Dubai.',
      },
      {
        speaker: 'tool',
        time: '00:05',
        text: 'ERP lookup · Status: Packed, dispatch scheduled 18:00 GST',
      },
      {
        speaker: 'assistant',
        time: '00:06',
        text: 'Order SO-9140 is packed and leaves at 6 PM today. I can connect our dispatch desk to update the address now.',
      },
      {
        speaker: 'caller',
        time: '00:15',
        text: 'Yes, please put me through — and can they speak Arabic?',
      },
      {
        speaker: 'tool',
        time: '00:17',
        text: 'Matched AR-speaking coordinator · Live summary attached',
      },
      {
        speaker: 'assistant',
        time: '00:18',
        text: 'Connecting you with Layla on our Arabic desk now. She already has your order number so you will not need to repeat it.',
      },
    ],
  },
  {
    id: 'dispatch',
    label: 'Dispatch ETA',
    direction: 'Inbound · Carrier Line',
    language: 'English',
    duration: '01:22',
    avgLatency: '448ms',
    outcome: 'Status logged in TMS',
    escalation: 'Customs hold flagged',
    crmNote: 'Container MSCU-481209 · Cleared gate 3 · Driver ETA saved automatically',
    turns: [
      {
        speaker: 'caller',
        time: '00:04',
        text: 'Checking release status on container MSCU-481209 for Gate 3 pickup.',
      },
      {
        speaker: 'tool',
        time: '00:06',
        text: 'TMS query · Customs cleared · Bay 14 assigned',
      },
      {
        speaker: 'assistant',
        time: '00:07',
        text: 'That container cleared customs twenty minutes ago and is waiting at Bay 14. What time will your truck arrive?',
      },
      {
        speaker: 'caller',
        time: '00:15',
        text: 'About forty minutes out depending on traffic.',
      },
      {
        speaker: 'tool',
        time: '00:17',
        text: 'Updated TMS ETA (+40 min) · Notified dock supervisor',
      },
      {
        speaker: 'assistant',
        time: '00:18',
        text: 'Got it, I logged a 40-minute arrival window and let Bay 14 know.',
      },
    ],
  },
];

export function VoiceAgentWorkbench() {
  const [activeId, setActiveId] = useState<CallScenarioId>('clinic');
  const [playing, setPlaying] = useState(false);

  const current = CALL_SCENARIOS.find((s) => s.id === activeId) || CALL_SCENARIOS[0];

  const handleSelectScenario = (id: CallScenarioId) => {
    setActiveId(id);
    setPlaying(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#0b1120] text-white overflow-hidden shadow-[0_14px_38px_-18px_rgba(15,23,42,0.28)] flex flex-col h-full">
      {/* Clean app bar — no browser URL bar */}
      <div className="px-4 sm:px-5 py-3 bg-[#0f172a] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#fbac3b]/15 border border-[#fbac3b]/40 flex items-center justify-center shrink-0">
            <PhoneCall className="w-3.5 h-3.5 text-[#fbac3b]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-extrabold tracking-tight text-white mb-0 leading-none">
              Voice Operations Desk
            </p>
            <p className="text-[10px] text-slate-400 mb-0 mt-0.5 leading-none">
              Illustrative call console · Sample log
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer transition-colors whitespace-nowrap"
        >
          {playing ? (
            <>
              <Pause className="w-3 h-3 text-[#fbac3b]" aria-hidden="true" />
              <span>Pause Waveform</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-[#fbac3b]" aria-hidden="true" />
              <span>Preview Turn Rhythm</span>
            </>
          )}
        </button>
      </div>

      {/* Scenario switcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-[380px]">
        {/* Left: Call queue */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 p-3.5 bg-[#0b1120] flex flex-col justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
              Sample Calls
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
              {CALL_SCENARIOS.map((sc) => {
                const isActive = sc.id === activeId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/10 border-[#fbac3b]/60 text-white'
                        : 'bg-transparent border-transparent text-slate-300 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-bold truncate">{sc.label}</span>
                      <span className="font-[var(--font-mono)] text-[10px] text-[#fbac3b] tabular-nums shrink-0">
                        {sc.avgLatency}
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-400 truncate">
                      {sc.language} · {sc.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-2 pt-3 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-300 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#fbac3b] shrink-0" aria-hidden="true" />
              <span>Privacy Active</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed mb-0">
              Phone numbers and card digits are masked before transcripts save to storage.
            </p>
          </div>
        </aside>

        {/* Middle: Transcript stream */}
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/10 p-4 sm:p-5 bg-[#0f172a]/70 flex flex-col gap-3">
          {/* Audio strip */}
          <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-200 min-w-0">
              <Mic className="w-3.5 h-3.5 text-[#fbac3b] shrink-0" aria-hidden="true" />
              <span className="truncate">{current.direction}</span>
            </div>
            <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
              {[45, 80, 35, 95, 60, 40, 85, 55, 70, 30, 90, 50, 65, 40, 75, 45].map((h, i) => (
                <span
                  key={i}
                  className={`w-[3px] rounded-full transition-transform duration-300 origin-bottom ${
                    i % 3 === 0 ? 'bg-[#fbac3b]' : 'bg-slate-400/70'
                  }`}
                  style={{
                    height: `${h}%`,
                    transform: playing ? `scaleY(${i % 2 === 0 ? 1.05 : 0.45})` : 'scaleY(0.6)',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2.5 flex-1">
            {current.turns.map((turn, idx) => {
              if (turn.speaker === 'tool') {
                return (
                  <div
                    key={`${current.id}-${idx}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.03] border border-dashed border-white/15 text-[11px] text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="font-[var(--font-mono)] text-[10px] text-slate-400 tabular-nums shrink-0">
                      {turn.time}
                    </span>
                    <span className="leading-snug">{turn.text}</span>
                  </div>
                );
              }
              const isCaller = turn.speaker === 'caller';
              return (
                <div
                  key={`${current.id}-${idx}`}
                  className={`rounded-lg px-3.5 py-2.5 border ${
                    isCaller
                      ? 'bg-white/[0.05] border-white/10'
                      : 'bg-[#172554]/45 border-sky-400/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isCaller ? 'text-slate-300' : 'text-[#fbac3b]'
                      }`}
                    >
                      {isCaller ? 'Caller' : 'Voice Assistant'}
                    </span>
                    <span className="font-[var(--font-mono)] text-[10px] text-slate-400 tabular-nums">
                      {turn.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-100 leading-relaxed mb-0">{turn.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Structured summary / CRM handoff */}
        <div className="lg:col-span-3 p-4 bg-[#0b1120] flex flex-col justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              Call Summary
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-0 lg:space-y-3">
              {[
                { label: 'Outcome', value: current.outcome },
                { label: 'Turn Latency', value: current.avgLatency },
                { label: 'Language', value: current.language },
                { label: 'Staff Transfer', value: current.escalation },
              ].map((item) => (
                <div key={item.label} className="lg:pb-2.5 lg:border-b lg:border-white/[0.08] last:border-b-0">
                  <p className="text-[10px] text-slate-400 mb-0.5">{item.label}</p>
                  <p className="text-xs font-bold text-white tabular-nums mb-0">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-300 mb-1">
              <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>CRM Sync Note</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-0">{current.crmNote}</p>
          </div>
        </div>
      </div>

      {/* Caption strip */}
      <div className="px-5 py-3 bg-[#0f172a] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-white mb-0">Live Call Console &amp; Transcript Preview</p>
        <p className="text-[11px] text-slate-400 mb-0">
          Switch call types above to inspect tool calls and handoffs
        </p>
      </div>
    </div>
  );
}

export function VoiceAgentGallery() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-8">
        <VoiceAgentWorkbench />
      </div>
      <div className="lg:col-span-4">
        <figure className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0b1120] h-full min-h-[280px] aspect-[4/3] lg:aspect-auto m-0">
          <SmartImage
            src="/src/assets/images/srv_ai_voice_studio_1797974657456.jpg"
            alt="Acoustic voice engineering studio tuning sub-500ms audio pipelines"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/90 via-[#0b1120]/30 to-transparent" />
          <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
              Tuned for Real Phone Noise
            </p>
            <p className="text-sm text-slate-100 leading-relaxed mb-0">
              Tested across mobile speakerphones, road noise, and bilingual callers before launch.
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
