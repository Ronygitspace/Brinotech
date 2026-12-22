import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  Maximize2,
  PlayCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Workflow,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AI_ARCHITECTURE_FAQS } from '../seo/seoConfig';
import { Reveal } from './ui/MotionPrimitives';

type BlueprintId = 'finetune' | 'rag' | 'eval' | 'orchestration';
type ModalView = 'diagram' | 'code' | 'split';

interface DiagramNode {
  id: string;
  step: string;
  layer: string;
  title: string;
  shortDesc: string;
  details: string;
  tools: string[];
  standard: string;
  target: string;
  icon: React.ElementType;
  accent?: 'amber' | 'slate' | 'emerald';
}

interface BlueprintItem {
  id: BlueprintId;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  filename: string;
  languageLabel: string;
  code: string;
  standards: string[];
  footerNote: string;
  estimatePreset: string;
  diagramTitle: string;
  diagramCaption: string;
  nodes: DiagramNode[];
}

const BLUEPRINTS: BlueprintItem[] = [
  {
    id: 'finetune',
    tabLabel: 'Train & Fine-Tune Models',
    badge: 'LoRA / QLoRA Pipeline',
    title: 'Fine-Tuning & Adapting Existing AI Models',
    subtitle:
      'Instead of training from scratch, we take proven open-weight models like Llama 3, Qwen, or Mistral and adapt them safely on your domain data with strict evaluation gates before deployment.',
    filename: 'train_existing_model.py',
    languageLabel: 'Python · PyTorch + PEFT',
    estimatePreset: 'Private LLM & RAG',
    diagramTitle: 'Existing Model Fine-Tuning & Safe Release Architecture',
    diagramCaption: 'Click any stage to inspect how we prepare data, train adapters, and validate accuracy before traffic cutover.',
    footerNote: 'Reproducible seed · Versioned LoRA adapters · Instant rollback',
    standards: [
      'PII scrubbing & schema validation before a single row enters training',
      'Lightweight LoRA / QLoRA adapters preserve base-model reasoning',
      'Automated golden-set regression gate blocks weaker checkpoints',
    ],
    code: `from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

def build_domain_adapter(base_model_id: str, dataset_v2):
    # 1. Load existing open-weight model in 4-bit inside isolated VPC
    bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4")
    base = AutoModelForCausalLM.from_pretrained(
        base_model_id, quantization_config=bnb, device_map="auto"
    )

    # 2. Freeze base weights and attach auditable LoRA adapter
    lora = LoraConfig(
        r=16, lora_alpha=32, lora_dropout=0.05,
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    )
    model = get_peft_model(base, lora)

    # 3. Train on PII-redacted, human-reviewed domain pairs
    metrics = run_sft_trainer(model, dataset_v2, max_seq_len=4096)

    # 4. Promote only if accuracy & safety pass baseline gate
    assert metrics["faithfulness"] >= 0.94, "Blocked by eval gate"
    assert metrics["pii_leak_rate"] == 0.0, "PII regression detected"
    return register_adapter(model, tag=dataset_v2.checksum)`,
    nodes: [
      {
        id: 'ft-data',
        step: '01',
        layer: 'Data Hygiene',
        title: 'Domain Dataset & PII Scrub',
        shortDesc: 'Redact sensitive fields & version JSONL pairs.',
        details:
          'We curate real support tickets, memos, or structured examples, strip personal identifiers automatically, deduplicate near-identical samples, and lock each dataset with a cryptographic checksum.',
        tools: ['Presidio PII', 'DVC / S3', 'Pydantic'],
        standard: 'Zero raw customer PII enters GPU memory.',
        target: '100% versioned datasets',
        icon: Database,
        accent: 'slate',
      },
      {
        id: 'ft-base',
        step: '02',
        layer: 'Model Selection',
        title: 'Baseline Existing Model',
        shortDesc: 'Benchmark Llama 3, Mistral, or Qwen first.',
        details:
          'Before writing training loops, we establish a clear baseline score using your real prompts against candidate open-weight or enterprise models so every fine-tuning gain is measurable.',
        tools: ['vLLM', 'Llama 3 / Qwen', 'Mistral'],
        standard: 'Never fine-tune without a baseline score.',
        target: '3+ models trialed side-by-side',
        icon: SlidersHorizontal,
        accent: 'slate',
      },
      {
        id: 'ft-lora',
        step: '03',
        layer: 'Training Layer',
        title: 'QLoRA / LoRA Adapter Run',
        shortDesc: 'Train small rank adapters, keep base frozen.',
        details:
          'Freezing the base model avoids catastrophic forgetting and slashes GPU cost. Each business task gets its own tiny versioned adapter (typically 50–180 MB) that loads dynamically at inference.',
        tools: ['PyTorch', 'PEFT / TRL', 'BitsAndBytes'],
        standard: 'Deterministic seeds & tracked hyperparams.',
        target: '70%+ lower GPU spend',
        icon: Sparkles,
        accent: 'amber',
      },
      {
        id: 'ft-eval',
        step: '04',
        layer: 'Quality Gate',
        title: 'Golden-Set Regression Gate',
        shortDesc: 'Score faithfulness, format & edge cases.',
        details:
          'Every newly trained checkpoint runs automatically against curated edge cases, adversarial prompts, and strict JSON schema checks. If any core metric drops below baseline, promotion halts automatically.',
        tools: ['Pytest Evals', 'LLM-as-Judge', 'JSON Schema'],
        standard: 'No unverified checkpoint ships to prod.',
        target: '>= 94% faithfulness gate',
        icon: ShieldCheck,
        accent: 'emerald',
      },
      {
        id: 'ft-deploy',
        step: '05',
        layer: 'VPC Serving',
        title: 'Canary Rollout & Rollback',
        shortDesc: 'Serve privately with hot-swap adapters.',
        details:
          'Passing adapters deploy inside your isolated cloud VPC via vLLM with shadow traffic first, live latency tracking, and single-command rollback if real-world drift appears.',
        tools: ['vLLM Router', 'Kubernetes', 'OpenTelemetry'],
        standard: 'Zero third-party data retention.',
        target: '< 30s adapter rollback',
        icon: Lock,
        accent: 'slate',
      },
    ],
  },
  {
    id: 'rag',
    tabLabel: 'Private RAG & Citations',
    badge: 'Zero Data Egress',
    title: 'Grounded Private RAG Inside Your VPC',
    subtitle:
      'Every answer generated from contracts, PDFs, or internal databases carries clickable page-level citations and honors existing employee role permissions.',
    filename: 'private_rag_pipeline.py',
    languageLabel: 'Python · FastAPI + Qdrant',
    estimatePreset: 'Private LLM & RAG',
    diagramTitle: 'Isolated Private RAG & Citation Pipeline',
    diagramCaption: 'Trace how documents are parsed, permission-filtered, retrieved, and grounded with zero external API exposure.',
    footerNote: 'RBAC-enforced retrieval · Hybrid vector + BM25 · Page-level citations',
    standards: [
      'Document access controls match Active Directory / workspace roles',
      'Hybrid semantic + keyword search avoids missed invoice IDs or clauses',
      'Refuses cleanly when source evidence falls below confidence threshold',
    ],
    code: `async def answer_with_citations(query: str, user: AuthContext) -> CitedAnswer:
    # 1. Embed query locally inside private VPC (zero external egress)
    vec = await local_embedder.encode(query)

    # 2. Hybrid vector + BM25 search scoped strictly to user's RBAC groups
    hits = await qdrant.hybrid_search(
        vector=vec,
        text=query,
        filter={"allowed_roles": {"any": user.roles}},
        limit=12,
    )
    ranked = await reranker.top_k(query, hits, k=4, min_score=0.68)
    if not ranked:
        return CitedAnswer.insufficient_evidence()

    # 3. Synthesize answer constrained to verified excerpts + citations
    draft = await private_llm.generate(query=query, sources=ranked, temp=0.0)
    return verify_inline_citations(draft, allowed_ids={h.id for h in ranked})`,
    nodes: [
      {
        id: 'rag-ingest',
        step: '01',
        layer: 'Ingestion',
        title: 'OCR & Semantic Chunking',
        shortDesc: 'Preserve tables, clauses & page anchors.',
        details:
          'PDFs, scanned filings, and SOPs are parsed with layout awareness so financial tables stay intact and every chunk keeps exact page, section, and document version metadata.',
        tools: ['Docling / OCR', 'Chunk Splitter', 'PostgreSQL'],
        standard: 'Source page numbers preserved end-to-end.',
        target: 'Table-safe extraction',
        icon: FileCheck2,
        accent: 'slate',
      },
      {
        id: 'rag-rbac',
        step: '02',
        layer: 'Security',
        title: 'RBAC Metadata Indexing',
        shortDesc: 'Mirror folder & role permissions at index time.',
        details:
          'Access control tags are stamped directly onto vector records. Junior analysts or external guests can never retrieve restricted board memos—even via indirect prompts.',
        tools: ['SSO / AD Sync', 'Qdrant Filters', 'AES-256'],
        standard: 'Pre-retrieval authorization filtering.',
        target: 'Zero cross-tenant leakage',
        icon: Lock,
        accent: 'emerald',
      },
      {
        id: 'rag-search',
        step: '03',
        layer: 'Retrieval',
        title: 'Hybrid Search & Reranker',
        shortDesc: 'Combine dense vectors with exact BM25 keywords.',
        details:
          'Dense embeddings handle meaning while BM25 catches exact SKU numbers, contract clauses, and dates. A cross-encoder reranker narrows candidates to only the strongest passages.',
        tools: ['Qdrant', 'BM25 Sparse', 'Cross-Encoder'],
        standard: 'Confidence floor blocks weak matches.',
        target: '< 180ms retrieval p95',
        icon: Database,
        accent: 'amber',
      },
      {
        id: 'rag-gen',
        step: '04',
        layer: 'Synthesis',
        title: 'Zero-Temp Grounded LLM',
        shortDesc: 'Generate strictly from verified excerpts.',
        details:
          'A self-hosted LLM generates concise output strictly anchored to the top reranked excerpts, with deterministic citation IDs attached to every factual claim.',
        tools: ['vLLM', 'Llama 3 / Mistral', 'Private VPC'],
        standard: 'Refuses when evidence is missing.',
        target: 'Zero hallucinated citations',
        icon: Sparkles,
        accent: 'slate',
      },
      {
        id: 'rag-audit',
        step: '05',
        layer: 'Compliance',
        title: 'Citation Verifier & Audit Log',
        shortDesc: 'Verify every link & log immutable trail.',
        details:
          'A post-generation check ensures every cited clause ID belongs to the retrieved set, then writes an immutable compliance record of who asked what and which sources supported the answer.',
        tools: ['Citation Checker', 'Append-Only Log', 'OpenTelemetry'],
        standard: 'Full SOC 2 / regulatory traceability.',
        target: '100% auditable answers',
        icon: ShieldCheck,
        accent: 'emerald',
      },
    ],
  },
  {
    id: 'eval',
    tabLabel: 'Model Trials & Evals',
    badge: 'Automated Benchmarking',
    title: 'Trialing & Benchmarking Existing AI Models',
    subtitle:
      'Before locking into any model vendor or open-weight checkpoint, we run repeatable side-by-side trials across your actual edge cases to balance accuracy, speed, and operating cost.',
    filename: 'eval_benchmark.py',
    languageLabel: 'Python · Eval Harness',
    estimatePreset: 'AI Agent Development',
    diagramTitle: 'Continuous AI Model Trial & Regression Harness',
    diagramCaption: 'See how candidate models are scored objectively against real business cases before hitting production.',
    footerNote: 'Side-by-side trials · Cost & latency budgets · Drift alerts',
    standards: [
      'Every prompt or model upgrade runs in CI against a locked golden set',
      'Balances faithfulness, exact schema validity, p95 latency, and cost',
      'Automatic shadow routing lets new models prove themselves safely',
    ],
    code: `CANDIDATES = ["llama-3.1-70b-vpc", "qwen2.5-32b-lora", "gpt-4.1-mini"]

def trial_existing_models(golden_cases: list[EvalCase]):
    scoreboard = []
    for model_name in CANDIDATES:
        runs = [execute_case(model_name, c) for c in golden_cases]
        scoreboard.append({
            "model": model_name,
            "accuracy": mean(r.exact_or_grounded for r in runs),
            "json_valid": mean(r.schema_ok for r in runs),
            "p95_ms": percentile([r.latency_ms for r in runs], 95),
            "cost_per_1k": calc_cost(runs),
        })

    # Pick lowest-cost model meeting hard quality & latency SLAs
    eligible = [s for s in scoreboard if s["accuracy"] >= 0.92 and s["p95_ms"] <= 1800]
    return min(eligible, key=lambda s: s["cost_per_1k"])`,
    nodes: [
      {
        id: 'ev-cases',
        step: '01',
        layer: 'Test Suite',
        title: 'Curated Golden Test Set',
        shortDesc: 'Real prompts, hard edge cases & expected facts.',
        details:
          'We assemble 150–500 representative scenarios drawn directly from real operations, including messy typos, conflicting records, and out-of-scope requests.',
        tools: ['Golden JSONL', 'Edge-Case Tags', 'Git LFS'],
        standard: 'Evaluates business outcomes, not vibes.',
        target: '150–500 locked cases',
        icon: FileCheck2,
        accent: 'slate',
      },
      {
        id: 'ev-matrix',
        step: '02',
        layer: 'Trial Runner',
        title: 'Parallel Model Matrix',
        shortDesc: 'Run identical inputs across 3–5 models.',
        details:
          'Our harness executes the exact same prompt suite across open-weight VPC models, fine-tuned LoRA adapters, and commercial APIs so comparisons are strictly apples-to-apples.',
        tools: ['Async Runner', 'Promptfoo / Custom', 'Seed Lock'],
        standard: 'Zero test-set drift across trials.',
        target: 'Apples-to-apples matrix',
        icon: GitBranch,
        accent: 'amber',
      },
      {
        id: 'ev-rubric',
        step: '03',
        layer: 'Scoring',
        title: 'Multi-Metric Scoring Engine',
        shortDesc: 'Check accuracy, JSON validity, speed & cost.',
        details:
          'Instead of relying on a single score, every run is graded on deterministic schema checks, citation accuracy, refusal correctness, p95 latency, and unit cost per 1,000 calls.',
        tools: ['Pydantic Verify', 'Calibrated Grader', 'Cost Meter'],
        standard: 'Hard SLA thresholds on every build.',
        target: '<= 1.8s p95 latency SLA',
        icon: Activity,
        accent: 'emerald',
      },
      {
        id: 'ev-shadow',
        step: '04',
        layer: 'Pre-Release',
        title: 'Shadow Traffic Validation',
        shortDesc: 'Replay anonymized prod traffic silently.',
        details:
          'The winning candidate receives a mirror of real traffic without affecting user responses, exposing unexpected formatting issues or slow spikes before live cutover.',
        tools: ['Traffic Mirror', 'Diff Inspector', 'Slack/Email Alerts'],
        standard: 'Zero user impact during trials.',
        target: '48h shadow burn-in',
        icon: PlayCircle,
        accent: 'slate',
      },
      {
        id: 'ev-monitor',
        step: '05',
        layer: 'Operations',
        title: 'Live Drift & Cost Telemetry',
        shortDesc: 'Track regressions & human overrides daily.',
        details:
          'Once live, anonymized trace sampling flags rising fallback rates, latency spikes, or frequent human corrections so new failures feed straight back into next month’s golden set.',
        tools: ['OpenTelemetry', 'Prometheus', 'Feedback Queue'],
        standard: 'Continuous loop back to dataset.',
        target: 'Weekly drift digest',
        icon: Layers,
        accent: 'slate',
      },
    ],
  },
  {
    id: 'orchestration',
    tabLabel: 'Workflow Tool-Calling',
    badge: 'Deterministic Actions',
    title: 'Safe AI Workflow & Tool-Calling Systems',
    subtitle:
      'When an AI pipeline touches CRMs, calendars, ERPs, or payment records, we wrap every model decision inside strict type validation, duplicate-safe keys, and human sign-off rules.',
    filename: 'tool_orchestrator.ts',
    languageLabel: 'TypeScript · Strict + Zod',
    estimatePreset: 'AI Agent Development',
    diagramTitle: 'Guardrailed AI Workflow & Tool-Calling Architecture',
    diagramCaption: 'Explore how raw model intent becomes a validated, retry-safe backend transaction.',
    footerNote: 'Strict Zod validation · Idempotency keys · Human approval gates',
    standards: [
      'Model never executes raw SQL or unvalidated API payloads directly',
      'High-value actions pause automatically for manager approval',
      'Every automated write uses idempotency keys to stop double-billing',
    ],
    code: `export async function executeValidatedTool(rawCall: ModelToolCall, ctx: RunCtx) {
  // 1. Strict schema check rejects hallucinated fields immediately
  const tool = TOOL_REGISTRY[rawCall.name];
  if (!tool) throw new BlockedActionError(\`Unknown tool: \${rawCall.name}\`);
  const payload = tool.schema.parse(rawCall.arguments);

  // 2. Policy gate routes high-risk actions to human review
  if (tool.requiresApproval(payload, ctx.limits)) {
    return approvalQueue.enqueue({ tool: tool.name, payload, traceId: ctx.traceId });
  }

  // 3. Idempotent execution prevents duplicate writes on retry
  return withIdempotency(ctx.idempotencyKey, async () => {
    const result = await tool.run(payload, ctx);
    await auditLog.record({ traceId: ctx.traceId, tool: tool.name, ok: true });
    return result;
  });
}`,
    nodes: [
      {
        id: 'or-intent',
        step: '01',
        layer: 'Input Boundary',
        title: 'Event & Intent Extraction',
        shortDesc: 'Parse inbound webhooks, emails, or calls.',
        details:
          'Triggers arrive from CRM events, ERP webhooks, SIP voice streams, or scheduled batch jobs. Structured extraction converts unstructured text into typed candidate actions.',
        tools: ['Webhook Queue', 'BullMQ / Kafka', 'Typed Prompts'],
        standard: 'Rate-limited & signed webhooks only.',
        target: '99.9% valid JSON rate',
        icon: Workflow,
        accent: 'slate',
      },
      {
        id: 'or-schema',
        step: '02',
        layer: 'Guardrail',
        title: 'Strict Schema & Allowlist',
        shortDesc: 'Allow only registered tools & typed fields.',
        details:
          'Every model output passes through Zod / Pydantic runtime validation and a strict tool allowlist. Invalid enums, negative refund amounts, or unknown endpoints fail safely before execution.',
        tools: ['Zod / Pydantic', 'Tool Allowlist', 'Retry Repair'],
        standard: 'Zero raw SQL or arbitrary HTTP calls.',
        target: '100% typed tool contracts',
        icon: ShieldCheck,
        accent: 'emerald',
      },
      {
        id: 'or-policy',
        step: '03',
        layer: 'Governance',
        title: 'Policy & Approval Gate',
        shortDesc: 'Auto-run low risk, escalate high value.',
        details:
          'Deterministic code rules enforce dollar caps, workspace quotas, and business hours. Routine updates execute immediately; sensitive actions queue cleanly for one-click human sign-off.',
        tools: ['Policy Engine', 'Approval Queue', 'RBAC'],
        standard: 'Code enforces rules—not prompts.',
        target: 'Zero unauthorized writes',
        icon: Lock,
        accent: 'amber',
      },
      {
        id: 'or-exec',
        step: '04',
        layer: 'Execution',
        title: 'Idempotent Worker Run',
        shortDesc: 'Retry safely with zero duplicate side effects.',
        details:
          'Transient CRM or ERP outages trigger exponential backoff retries while unique idempotency keys guarantee an invoice, order, or booking is never created twice.',
        tools: ['Node.js / FastAPI', 'Redis Lock', 'Idempotency Key'],
        standard: 'Duplicate-safe distributed writes.',
        target: 'Zero double-charge risk',
        icon: Terminal,
        accent: 'slate',
      },
      {
        id: 'or-trace',
        step: '05',
        layer: 'Observability',
        title: 'Full Execution Trace Log',
        shortDesc: 'Inspect every step, latency & outcome.',
        details:
          'Each workflow run records one correlated trace linking input event, model decision, validated payload, backend response, and latency so ops teams can audit any decision in seconds.',
        tools: ['OpenTelemetry', 'PostgreSQL Log', 'Alerts'],
        standard: 'Correlated end-to-end trace IDs.',
        target: 'Instant root-cause lookup',
        icon: Activity,
        accent: 'slate',
      },
    ],
  },
];

// XSS-safe lightweight JSX syntax highlighter (no dangerouslySetInnerHTML)
const KEYWORDS = new Set([
  'from', 'import', 'def', 'return', 'async', 'await', 'if', 'not', 'assert', 'for', 'in',
  'export', 'function', 'const', 'let', 'new', 'throw', 'true', 'false', 'None', 'True', 'False',
]);

function renderCodeLine(line: string, lineIdx: number) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  const tokenRegex = /(".*?"|'.*?'|`[^`]*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`p-${lineIdx}-${lastIndex}`} className="text-slate-300">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }
    const token = match[0];
    let cls = 'text-slate-100';
    if (
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith("'") && token.endsWith("'")) ||
      (token.startsWith('`') && token.endsWith('`'))
    ) {
      cls = 'text-emerald-300';
    } else if (/^\d/.test(token)) {
      cls = 'text-[#fbac3b]';
    } else if (KEYWORDS.has(token)) {
      cls = 'text-sky-300 font-semibold';
    } else if (/^[A-Z][A-Za-z0-9_]+$/.test(token)) {
      cls = 'text-amber-200';
    }

    parts.push(
      <span key={`t-${lineIdx}-${match.index}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`end-${lineIdx}`} className="text-slate-300">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts;
}

function CodeBlock({
  filename,
  languageLabel,
  code,
  footerNote,
  compact = false,
}: {
  filename: string;
  languageLabel: string;
  code: string;
  footerNote: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.split('\n'), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl bg-[#0b1120] border border-slate-800 shadow-lg overflow-hidden flex flex-col h-full">
      {/* Editor Chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0f172a] border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbac3b]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-[var(--font-mono)] text-xs font-semibold text-white truncate">
            {filename}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-block text-[11px] font-medium text-slate-400">
            {languageLabel}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/15 bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-100 transition-colors cursor-pointer"
            aria-label={`Copy ${filename}`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Syntax-Highlighted Lines */}
      <div className={`overflow-x-auto flex-1 ${compact ? 'p-4' : 'p-5'}`}>
        <pre className="m-0 font-[var(--font-mono)] text-[11.5px] sm:text-xs leading-[1.65]">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex">
                <span
                  className="select-none w-7 pr-3 text-right text-slate-600 shrink-0 tabular-nums"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{renderCodeLine(line, idx)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Standards Status Footer */}
      <div className="px-4 py-2.5 bg-[#0f172a]/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#fbac3b] shrink-0" aria-hidden="true" />
          <span>{footerNote}</span>
        </span>
        <span className="text-slate-400 font-[var(--font-mono)]">{lines.length} lines</span>
      </div>
    </div>
  );
}

function InteractiveDiagram({
  blueprint,
  selectedNodeId,
  onSelectNode,
}: {
  blueprint: BlueprintItem;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
}) {
  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) || blueprint.nodes[0];
  const ActiveIcon = activeNode.icon;

  return (
    <div className="space-y-5">
      {/* Technical Dot-Grid Diagram Canvas */}
      <div
        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 overflow-x-auto"
        style={{
          backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.1) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-2 min-w-0">
          {blueprint.nodes.map((node, idx) => {
            const Icon = node.icon;
            const isSelected = node.id === activeNode.id;
            const accentBar =
              node.accent === 'amber'
                ? 'bg-[#fbac3b]'
                : node.accent === 'emerald'
                  ? 'bg-emerald-500'
                  : 'bg-[#0f172a]';

            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  className={`group flex-1 text-left rounded-xl border p-3.5 sm:p-4 transition-all cursor-pointer flex flex-col justify-between min-w-0 ${
                    isSelected
                      ? 'bg-[#0b1120] border-[#fbac3b] text-white shadow-md ring-2 ring-[#fbac3b]/30'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-[#fbac3b] hover:shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
                          isSelected
                            ? 'bg-[#fbac3b] text-[#0f172a]'
                            : 'bg-slate-100 text-slate-800 group-hover:bg-[#fbac3b]/20'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-[var(--font-mono)] text-[11px] font-bold tabular-nums ${
                          isSelected ? 'text-[#fbac3b]' : 'text-slate-500'
                        }`}
                      >
                        {node.step}
                      </span>
                    </div>

                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.1em] mb-1 ${
                        isSelected ? 'text-slate-300' : 'text-[#b45309]'
                      }`}
                    >
                      {node.layer}
                    </p>
                    <h4
                      className={`text-sm font-extrabold leading-snug mb-1.5 ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {node.title}
                    </h4>
                    <p
                      className={`text-xs leading-relaxed mb-0 ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {node.shortDesc}
                    </p>
                  </div>

                  <div className={`h-1 w-full rounded-full mt-3.5 ${isSelected ? 'bg-[#fbac3b]' : accentBar} opacity-80`} />
                </button>

                {idx < blueprint.nodes.length - 1 && (
                  <div
                    className="flex items-center justify-center shrink-0 text-slate-400"
                    aria-hidden="true"
                  >
                    <ArrowRight className="hidden lg:block w-4 h-4" />
                    <ArrowDown className="lg:hidden w-4 h-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl bg-[#0b1120] text-white p-5 sm:p-6 border border-slate-800"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fbac3b] text-[#0f172a] shrink-0">
                  <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-[var(--font-mono)] text-xs font-bold text-[#fbac3b]">
                  STAGE {activeNode.step}
                </span>
                <span className="text-slate-500" aria-hidden="true">
                  &middot;
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-300">
                  {activeNode.layer}
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                {activeNode.title}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {activeNode.details}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md border border-white/15 bg-white/5 text-xs font-semibold text-slate-100"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3 rounded-xl bg-white/5 border border-white/10 p-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#fbac3b] mb-1">
                  Clean Standard Enforced
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mb-0 leading-snug">
                  {activeNode.standard}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-1">
                  Standard Target
                </p>
                <p className="text-sm font-extrabold text-emerald-300 mb-0">
                  {activeNode.target}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function AiEngineeringBlueprint({
  id = 'ai-engineering-blueprint',
  sectionClassName = 'py-12 sm:py-16 lg:py-24 bg-slate-50 border-y border-slate-100',
}: {
  id?: string;
  sectionClassName?: string;
}) {
  const { openEstimateModal } = useSite();
  const prefersReducedMotion = useReducedMotion();

  const [activeId, setActiveId] = useState<BlueprintId>('finetune');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalView, setModalView] = useState<ModalView>('diagram');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(BLUEPRINTS[0].nodes[2].id);

  const activeBlueprint = useMemo(
    () => BLUEPRINTS.find((b) => b.id === activeId) || BLUEPRINTS[0],
    [activeId]
  );

  const handleSelectBlueprint = (nextId: BlueprintId) => {
    setActiveId(nextId);
    const bp = BLUEPRINTS.find((b) => b.id === nextId);
    if (bp && bp.nodes.length > 0) {
      setSelectedNodeId(bp.nodes[0].id);
    }
  };

  const openModalWithNode = (nodeId?: string, view: ModalView = 'diagram') => {
    setModalView(view);
    if (nodeId) {
      setSelectedNodeId(nodeId);
    } else if (!activeBlueprint.nodes.some((n) => n.id === selectedNodeId)) {
      setSelectedNodeId(activeBlueprint.nodes[0].id);
    }
    setModalOpen(true);
  };

  // Escape close + body scroll lock while modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  return (
    <section
      id={id}
      itemScope
      itemType="https://schema.org/TechArticle"
      aria-labelledby={`${id}-heading`}
      className={sectionClassName}
    >
      <meta itemProp="inLanguage" content="en" />
      <meta itemProp="proficiencyLevel" content="Expert" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 sm:mb-8">
          <Reveal className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#b45309] mb-2">
              Enterprise AI Architecture &amp; Model Fine-Tuning
            </span>
            <h2
              id={`${id}-heading`}
              itemProp="headline"
              data-speakable="true"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3"
            >
              How We Build AI Systems &amp; Fine-Tune Existing Models
            </h2>
            <p
              itemProp="description"
              data-speakable="true"
              className="text-sm sm:text-base text-slate-600 mb-0 leading-relaxed"
            >
              We engineer production AI systems and fine-tune existing open-weight LLMs (Llama 3, Qwen 2.5, Mistral) using LoRA/QLoRA inside isolated AWS, GCP, or Azure Private VPCs—backed by side-by-side golden-set model trials, zero-egress RAG citations, and strict Zod/Pydantic tool validation for enterprise teams across the USA, UK, Canada, Europe, UAE, Singapore, and Australia.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="shrink-0">
            <button
              type="button"
              onClick={() => openModalWithNode(undefined, 'diagram')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-bold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-4 h-4 text-[#fbac3b]" aria-hidden="true" />
              <span>Open Architecture Modal</span>
            </button>
          </Reveal>
        </div>

        {/* High-Ticket Executive Buyer Fact Strip (AEO / GEO Quotable Specs) */}
        <dl
          data-speakable="true"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-7 sm:mb-8"
        >
          {[
            {
              label: 'Enterprise Scope & Budget',
              value: '$45K – $350K+ USD',
              note: '7–18+ weeks · 100% IP transfer',
            },
            {
              label: 'Models Adapted & Trialed',
              value: 'Llama 3 · Qwen · Mistral',
              note: 'LoRA / QLoRA + commercial API trials',
            },
            {
              label: 'Security & Data Residency',
              value: 'Isolated Private VPC',
              note: 'Zero external egress · GDPR / HIPAA / SOC 2',
            },
            {
              label: 'Global Delivery Coverage',
              value: 'US · UK · EU · UAE · APAC',
              note: 'Mutual NDA · EST / GMT / CET / GST overlap',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm"
            >
              <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#b45309] mb-1">
                {item.label}
              </dt>
              <dd className="text-sm sm:text-base font-extrabold text-slate-900 mb-0.5 leading-snug">
                {item.value}
              </dd>
              <dd className="text-xs text-slate-600 mb-0 leading-snug">{item.note}</dd>
            </div>
          ))}
        </dl>

        {/* Interactive Blueprint Tabs */}
        <div
          role="tablist"
          aria-label="Choose an AI engineering standard preview"
          className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto max-w-full mb-6 shadow-sm"
        >
          {BLUEPRINTS.map((bp) => {
            const active = bp.id === activeId;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectBlueprint(bp.id)}
                className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`${id}-tab`}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#0f172a]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{bp.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Preview Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBlueprint.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
          >
            {/* Left: Mini Code Snippet Preview */}
            <div className="lg:col-span-7 flex flex-col">
              <CodeBlock
                filename={activeBlueprint.filename}
                languageLabel={activeBlueprint.languageLabel}
                code={activeBlueprint.code}
                footerNote={activeBlueprint.footerNote}
                compact
              />
            </div>

            {/* Right: Architecture Snapshot Card + Modal Trigger */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                    {activeBlueprint.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModalWithNode(undefined, 'split')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#b45309] transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Split View</span>
                  </button>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2.5 leading-snug">
                  {activeBlueprint.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {activeBlueprint.subtitle}
                </p>

                {/* Interactive Mini Pipeline Preview */}
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-2.5">
                    Click any stage to inspect in modal
                  </p>
                  <div className="space-y-1.5">
                    {activeBlueprint.nodes.map((node) => {
                      const Icon = node.icon;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => openModalWithNode(node.id, 'diagram')}
                          className="group w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:border-[#fbac3b] hover:bg-white transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-[var(--font-mono)] text-[11px] font-bold text-[#b45309] shrink-0">
                              {node.step}
                            </span>
                            <Icon
                              className="w-4 h-4 text-slate-700 shrink-0 group-hover:text-slate-900"
                              aria-hidden="true"
                            />
                            <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {node.title}
                            </span>
                          </div>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#b45309] shrink-0 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Key Engineering Standards */}
                <ul className="space-y-2 mb-6">
                  {activeBlueprint.standards.map((std) => (
                    <li
                      key={std}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => openModalWithNode(undefined, 'diagram')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Full Diagram</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEstimateModal(activeBlueprint.estimatePreset)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#0f172a] text-slate-900 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Scope Build</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Synced AI Architecture & Model Fine-Tuning Buyer FAQs (1:1 with FAQPage JSON-LD) */}
        <div
          id="services-ai-faqs"
          className="mt-10 sm:mt-12 pt-8 border-t border-slate-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1">
                Executive &amp; Technical Buyer Answers
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-0">
                LLM Fine-Tuning, Benchmarking &amp; Private VPC Questions
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openEstimateModal('Private LLM & RAG')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#b45309] hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>Request 5-Day AI Blueprint</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {AI_ARCHITECTURE_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 2}
                className="group rounded-xl border border-slate-200 bg-white open:border-[#fbac3b]/80 transition-colors"
              >
                <summary className="list-none cursor-pointer px-4 py-3.5 sm:px-5 sm:py-4 flex items-start justify-between gap-3 text-sm font-bold text-slate-900 leading-snug [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    className="text-[#b45309] font-extrabold text-base leading-none shrink-0 mt-0.5 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p
                  data-speakable="true"
                  className="px-4 pb-4 sm:px-5 sm:pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed mb-0"
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Full Architecture Diagram Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            className="fixed inset-0 z-[100] bg-[#0b1120]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-modal-title`}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-6xl max-h-[92vh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-5 sm:px-7 py-4 border-b border-slate-200 bg-white flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309] mb-1">
                    Interactive AI Blueprint &middot; {activeBlueprint.badge}
                  </span>
                  <h3
                    id={`${id}-modal-title`}
                    className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-0 leading-tight"
                  >
                    {activeBlueprint.diagramTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-0 mt-1">
                    {activeBlueprint.diagramCaption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close architecture diagram modal"
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#0f172a] hover:text-white text-slate-700 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Controls: Blueprint Switcher + View Mode Toggle */}
              <div className="px-5 sm:px-7 py-3 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5 md:pb-0">
                  {BLUEPRINTS.map((bp) => {
                    const active = bp.id === activeId;
                    return (
                      <button
                        key={bp.id}
                        type="button"
                        onClick={() => handleSelectBlueprint(bp.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#0f172a] text-white border-[#0f172a]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-[#fbac3b]'
                        }`}
                      >
                        {bp.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 shrink-0 self-start md:self-auto">
                  {(
                    [
                      { id: 'diagram', label: 'Diagram' },
                      { id: 'code', label: 'Code' },
                      { id: 'split', label: 'Split' },
                    ] as Array<{ id: ModalView; label: string }>
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setModalView(mode.id)}
                      className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        modalView === mode.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-7 overflow-y-auto flex-1 bg-white">
                {modalView === 'diagram' && (
                  <InteractiveDiagram
                    blueprint={activeBlueprint}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={setSelectedNodeId}
                  />
                )}

                {modalView === 'code' && (
                  <CodeBlock
                    filename={activeBlueprint.filename}
                    languageLabel={activeBlueprint.languageLabel}
                    code={activeBlueprint.code}
                    footerNote={activeBlueprint.footerNote}
                  />
                )}

                {modalView === 'split' && (
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                    <div className="xl:col-span-7">
                      <InteractiveDiagram
                        blueprint={activeBlueprint}
                        selectedNodeId={selectedNodeId}
                        onSelectNode={setSelectedNodeId}
                      />
                    </div>
                    <div className="xl:col-span-5">
                      <CodeBlock
                        filename={activeBlueprint.filename}
                        languageLabel={activeBlueprint.languageLabel}
                        code={activeBlueprint.code}
                        footerNote={activeBlueprint.footerNote}
                        compact
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-5 sm:px-7 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-600 mb-0 font-medium">
                  Want this architecture tailored to your data, security posture, and cloud VPC?
                </p>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      openEstimateModal(activeBlueprint.estimatePreset);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Discuss This Architecture</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
