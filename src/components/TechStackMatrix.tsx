import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  LayoutGrid,
  List,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from './ui/ActionButton';
import { Reveal } from './ui/MotionPrimitives';

type DomainId = 'all' | 'core' | 'ai' | 'react' | 'node' | 'cloud' | 'mobile';
type ViewMode = 'grid' | 'matrix';

interface TechEntry {
  id: string;
  name: string;
  domain: Exclude<DomainId, 'all'>;
  domainLabel: string;
  levelLabel: 'Top Priority' | 'Core Strength' | 'Production Proven' | 'Advanced';
  score: number;
  segments: 4 | 5;
  years: string;
  productionCount: string;
  summary: string;
  companionStack: string[];
  typicalUse: string;
  estimatePreset: string;
  serviceHref: string;
  featured?: boolean;
  logoSrc?: string;
}

const DOMAIN_ICON_MAP: Record<Exclude<DomainId, 'all'>, React.ElementType> = {
  core: Terminal,
  ai: Cpu,
  react: LayoutGrid,
  node: Server,
  cloud: ShieldCheck,
  mobile: Smartphone,
};

const DOMAIN_TABS: Array<{
  id: DomainId;
  label: string;
  icon: React.ElementType;
}> = [
  { id: 'all', label: 'All Stack', icon: Layers },
  { id: 'core', label: 'Python · Go · Rust', icon: Terminal },
  { id: 'ai', label: 'AI & LLMs', icon: Cpu },
  { id: 'react', label: 'React', icon: LayoutGrid },
  { id: 'node', label: 'Node.js', icon: Server },
  { id: 'cloud', label: 'Cloud VPC', icon: ShieldCheck },
  { id: 'mobile', label: 'Mobile Tech', icon: Smartphone },
];

const TECH_ENTRIES: TechEntry[] = [
  // Top Priority Core Languages (Python, Golang, Rust)
  {
    id: 'python',
    name: 'Python (FastAPI & AI)',
    domain: 'core',
    domainLabel: 'Core Stack',
    levelLabel: 'Top Priority',
    score: 99,
    segments: 5,
    years: '9+ yrs',
    productionCount: '95+ systems',
    summary:
      'Our #1 language for backend APIs, Private LLM & RAG pipelines, workflow automation, data engineering, and production machine learning inside isolated VPCs.',
    companionStack: ['FastAPI', 'Django', 'PyTorch', 'Pydantic'],
    typicalUse: 'AI/LLM platforms, automation pipelines, high-value SaaS APIs',
    estimatePreset: 'Private LLM & RAG',
    serviceHref: '/services/private-llm-rag',
    featured: true,
    logoSrc: '/static/images/tools/0py.png',
  },
  {
    id: 'golang',
    name: 'Golang (Go Microservices)',
    domain: 'core',
    domainLabel: 'Core Stack',
    levelLabel: 'Top Priority',
    score: 96,
    segments: 5,
    years: '7+ yrs',
    productionCount: '42+ services',
    summary:
      'Go-to choice for ultra-concurrent API gateways, real-time streaming brokers, fintech payment rails, and cloud-native microservices with tiny memory footprints.',
    companionStack: ['Gin / Fiber', 'gRPC', 'Kafka', 'PostgreSQL'],
    typicalUse: 'High-throughput APIs, fintech rails, cloud infrastructure',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
    featured: true,
    logoSrc: '/static/images/tools/0go.png',
  },
  {
    id: 'rust',
    name: 'Rust (Systems & Core)',
    domain: 'core',
    domainLabel: 'Core Stack',
    levelLabel: 'Top Priority',
    score: 94,
    segments: 5,
    years: '5+ yrs',
    productionCount: '18+ engines',
    summary:
      'Memory-safe, zero-garbage-collection engineering for latency-critical financial engines, vector search indexing, edge proxies, and WebAssembly workloads.',
    companionStack: ['Tokio', 'Axum / Actix', 'WebAssembly', 'Tonic gRPC'],
    typicalUse: 'Low-latency engines, secure proxies, AI/data compute cores',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
    featured: true,
    logoSrc: '/static/images/tools/0rust.png',
  },

  // React & Modern Frontend
  {
    id: 'react',
    name: 'React 19 & TypeScript',
    domain: 'react',
    domainLabel: 'React',
    levelLabel: 'Core Strength',
    score: 98,
    segments: 5,
    years: '9+ yrs',
    productionCount: '85+ apps',
    summary:
      'Our primary stack for multi-tenant SaaS dashboards, customer portals, and fast web apps with strict TypeScript safety and clean component architecture.',
    companionStack: ['Vite', 'Tailwind CSS', 'React Query', 'Motion'],
    typicalUse: 'SaaS dashboards, B2B portals, real-time admin tools',
    estimatePreset: 'Web Engineering',
    serviceHref: '/services/web-engineering',
  },
  {
    id: 'nextjs',
    name: 'Next.js (SSR / SSG)',
    domain: 'react',
    domainLabel: 'React',
    levelLabel: 'Core Strength',
    score: 95,
    segments: 5,
    years: '6+ yrs',
    productionCount: '40+ sites',
    summary:
      'Built for search-ready marketing sites, headless online stores, and fast hybrid apps that need strong Core Web Vitals and edge caching.',
    companionStack: ['App Router', 'Edge Middleware', 'Stripe', 'CDN'],
    typicalUse: 'Headless eCommerce, SEO web platforms, client portals',
    estimatePreset: 'Web Engineering',
    serviceHref: '/services/web-engineering',
  },
  {
    id: 'realtime-ui',
    name: 'WebSockets & State Sync',
    domain: 'react',
    domainLabel: 'React',
    levelLabel: 'Production Proven',
    score: 92,
    segments: 5,
    years: '7+ yrs',
    productionCount: '28+ systems',
    summary:
      'Live order feeds, dispatch boards, collaborative views, and streaming AI responses without page reloads or stale data.',
    companionStack: ['Socket.io', 'WebRTC', 'Redis Pub/Sub', 'SSE'],
    typicalUse: 'Live ops dashboards, logistics tracking, streaming UI',
    estimatePreset: 'Web Engineering',
    serviceHref: '/services/web-engineering',
  },

  // Node.js & Backend
  {
    id: 'nodejs',
    name: 'Node.js & Express / NestJS',
    domain: 'node',
    domainLabel: 'Node.js',
    levelLabel: 'Core Strength',
    score: 97,
    segments: 5,
    years: '9+ yrs',
    productionCount: '70+ APIs',
    summary:
      'Event-driven REST and GraphQL backends wired to Stripe, Twilio, ERPs, and third-party webhooks with duplicate-safe retries and clean logging.',
    companionStack: ['TypeScript', 'Prisma / Drizzle', 'BullMQ', 'GraphQL'],
    typicalUse: 'API gateways, SaaS backends, payment & webhook pipelines',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
  },
  {
    id: 'queues-workers',
    name: 'Queues, Workers & Kafka',
    domain: 'node',
    domainLabel: 'Node.js',
    levelLabel: 'Production Proven',
    score: 93,
    segments: 5,
    years: '6+ yrs',
    productionCount: '32+ pipelines',
    summary:
      'Reliable background processing for billing syncs, document OCR, bulk imports, and multi-step enterprise automations that never drop a job.',
    companionStack: ['Redis', 'Apache Kafka', 'BullMQ', 'PostgreSQL'],
    typicalUse: 'High-volume webhooks, invoice jobs, ERP data sync',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
  },
  {
    id: 'postgres-node',
    name: 'PostgreSQL & Ledger Design',
    domain: 'node',
    domainLabel: 'Node.js',
    levelLabel: 'Core Strength',
    score: 96,
    segments: 5,
    years: '9+ yrs',
    productionCount: '65+ databases',
    summary:
      'Strict double-entry financial ledgers, tenant isolation, fast indexed queries, and zero-downtime migrations built for real transaction scale.',
    companionStack: ['pgvector', 'TimescaleDB', 'Row-Level Security', 'Redis'],
    typicalUse: 'FinTech wallets, SaaS multi-tenant data, reporting cores',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
  },

  // AI & LLMs
  {
    id: 'private-rag',
    name: 'Private LLM & RAG Pipelines',
    domain: 'ai',
    domainLabel: 'AI & LLMs',
    levelLabel: 'Core Strength',
    score: 97,
    segments: 5,
    years: '4+ yrs',
    productionCount: '22+ deployments',
    summary:
      'Self-hosted open-weight models paired with hybrid vector + BM25 search, role permissions, and clickable page-level citations inside your VPC.',
    companionStack: ['vLLM', 'Llama 3 / Qwen', 'Qdrant', 'FastAPI'],
    typicalUse: 'Legal discovery, loan underwriting, internal SOP search',
    estimatePreset: 'Private LLM & RAG',
    serviceHref: '/services/private-llm-rag',
  },
  {
    id: 'finetuning',
    name: 'LoRA Fine-Tuning & Eval Suites',
    domain: 'ai',
    domainLabel: 'AI & LLMs',
    levelLabel: 'Advanced',
    score: 94,
    segments: 5,
    years: '3+ yrs',
    productionCount: '14+ model runs',
    summary:
      'Adapting existing Llama, Mistral, or Qwen checkpoints using PII-scrubbed domain datasets, automated golden-set trials, and safe rollback gates.',
    companionStack: ['PyTorch', 'PEFT / QLoRA', 'DVC', 'OpenTelemetry'],
    typicalUse: 'Domain classification, structured extraction, accuracy uplift',
    estimatePreset: 'Private LLM & RAG',
    serviceHref: '/services/private-llm-rag',
  },
  {
    id: 'agent-workflows',
    name: 'AI Tool-Calling & Voice Ops',
    domain: 'ai',
    domainLabel: 'AI & LLMs',
    levelLabel: 'Core Strength',
    score: 95,
    segments: 5,
    years: '4+ yrs',
    productionCount: '26+ workflows',
    summary:
      'Guardrailed workflow automation and sub-500ms multilingual SIP/Twilio voice pipelines with schema validation, human approvals, and full audit trails.',
    companionStack: ['LangGraph', 'LiveKit', 'Twilio SIP', 'Zod / Pydantic'],
    typicalUse: 'Inbound scheduling lines, CRM/ERP ops automation',
    estimatePreset: 'AI Agent Development',
    serviceHref: '/services/ai-automation-workflows',
  },

  // Cloud VPC & Security
  {
    id: 'aws-gcp-vpc',
    name: 'AWS & GCP Isolated VPCs',
    domain: 'cloud',
    domainLabel: 'Cloud VPC',
    levelLabel: 'Core Strength',
    score: 96,
    segments: 5,
    years: '8+ yrs',
    productionCount: '55+ clusters',
    summary:
      'Private subnets, KMS encryption, zero public egress, WAF rules, and multi-region failover aligned with GDPR, HIPAA, and SOC 2 expectations.',
    companionStack: ['Terraform', 'IAM / SSO', 'PrivateLink', 'CloudWatch'],
    typicalUse: 'Banking AI isolation, EU/GCC data residency, SaaS prod',
    estimatePreset: 'Private LLM & RAG',
    serviceHref: '/services/private-llm-rag',
  },
  {
    id: 'k8s-docker',
    name: 'Docker & Kubernetes (EKS/GKE)',
    domain: 'cloud',
    domainLabel: 'Cloud VPC',
    levelLabel: 'Production Proven',
    score: 93,
    segments: 5,
    years: '7+ yrs',
    productionCount: '38+ rollouts',
    summary:
      'Repeatable containerized workloads with GPU autoscaling for model serving, blue-green deploys, and automated health checks.',
    companionStack: ['Helm', 'GitHub Actions', 'NVIDIA GPU Op', 'Nginx'],
    typicalUse: 'vLLM GPU inference clusters, autoscaling microservices',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
  },
  {
    id: 'observability',
    name: 'Security, CI/CD & Monitoring',
    domain: 'cloud',
    domainLabel: 'Cloud VPC',
    levelLabel: 'Production Proven',
    score: 92,
    segments: 5,
    years: '8+ yrs',
    productionCount: '90+ pipelines',
    summary:
      'Automated test gates, secret scanning, latency tracing, and proactive alerting so teams catch bottlenecks before customers do.',
    companionStack: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Sentry'],
    typicalUse: '24/7 enterprise SLA ops, audit compliance, release safety',
    estimatePreset: 'Custom Software',
    serviceHref: '/services/custom-software',
  },

  // Mobile Tech
  {
    id: 'flutter',
    name: 'Flutter (iOS & Android)',
    domain: 'mobile',
    domainLabel: 'Mobile Tech',
    levelLabel: 'Core Strength',
    score: 96,
    segments: 5,
    years: '6+ yrs',
    productionCount: '48+ shipped',
    summary:
      'Single-codebase 60fps mobile apps for commerce, telehealth, and field logistics—cutting build time while keeping native polish.',
    companionStack: ['Dart', 'Riverpod', 'Firebase', 'Fastlane CI'],
    typicalUse: 'D2C shopping apps, clinic booking, driver & yard suites',
    estimatePreset: 'Mobile App Development',
    serviceHref: '/services/mobile-apps',
  },
  {
    id: 'native-mobile',
    name: 'Swift (iOS) & Kotlin (Android)',
    domain: 'mobile',
    domainLabel: 'Mobile Tech',
    levelLabel: 'Production Proven',
    score: 91,
    segments: 4,
    years: '7+ yrs',
    productionCount: '24+ apps',
    summary:
      'Native platform code when hardware SDKs, biometrics, background GPS, or ultra-low-latency audio/video calls matter most.',
    companionStack: ['SwiftUI', 'Jetpack Compose', 'WebRTC', 'BLE / NFC'],
    typicalUse: 'Fintech wallets, telehealth video, industrial tablets',
    estimatePreset: 'Mobile App Development',
    serviceHref: '/services/mobile-apps',
  },
  {
    id: 'offline-payments',
    name: 'Offline Sync & Mobile Payments',
    domain: 'mobile',
    domainLabel: 'Mobile Tech',
    levelLabel: 'Production Proven',
    score: 94,
    segments: 5,
    years: '7+ yrs',
    productionCount: '42+ releases',
    summary:
      'Encrypted local storage that syncs safely when signal returns, paired with Apple Pay, Google Pay, Stripe Mobile SDK, and smooth store approvals.',
    companionStack: ['SQLite Encrypted', 'Apple Pay', 'Google Pay', 'Stripe SDK'],
    typicalUse: 'Field service apps, delivery tracking, 1-tap checkout',
    estimatePreset: 'Mobile App Development',
    serviceHref: '/services/mobile-apps',
  },
];

function ProficiencyMeter({
  score,
  dark = false,
  highlight = false,
}: {
  score: number;
  dark?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-3 w-full"
      role="img"
      aria-label={`Proficiency ${score} percent`}
    >
      <div
        className={`h-2 flex-1 rounded-full overflow-hidden ${
          dark ? 'bg-white/10' : 'bg-slate-200/90'
        }`}
        aria-hidden="true"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${score}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${
            dark || highlight
              ? 'bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]'
              : 'bg-gradient-to-r from-[#0f172a] to-[#334155]'
          }`}
        />
      </div>
      <span
        className={`text-xs font-extrabold tabular-nums shrink-0 w-9 text-right ${
          dark ? 'text-[#fbac3b]' : highlight ? 'text-[#92400e]' : 'text-slate-900'
        }`}
      >
        {score}%
      </span>
    </div>
  );
}

interface TechStackMatrixProps {
  id?: string;
  sectionClassName?: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  showHeading?: boolean;
}

export function TechStackMatrix({
  id = 'tech-stack-matrix',
  sectionClassName = 'py-12 sm:py-16 lg:py-24 bg-white border-y border-slate-100',
  kicker = 'Our Tools & Technologies',
  title = 'Technology Proficiency Across Every Layer',
  subtitle = 'Filter by discipline or select any technology to explore our production experience, companion ecosystem, and proven enterprise use cases.',
  showHeading = true,
}: TechStackMatrixProps) {
  const { openEstimateModal, navigate } = useSite();
  const [activeDomain, setActiveDomain] = useState<DomainId>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedId, setSelectedId] = useState<string>('python');

  const filteredTech = useMemo(() => {
    if (activeDomain === 'all') return TECH_ENTRIES;
    return TECH_ENTRIES.filter((item) => item.domain === activeDomain);
  }, [activeDomain]);

  const activeTech = useMemo(() => {
    const found = filteredTech.find((item) => item.id === selectedId);
    return found || filteredTech[0] || TECH_ENTRIES[0];
  }, [filteredTech, selectedId]);

  const ActiveDomainIcon = DOMAIN_ICON_MAP[activeTech.domain];

  const handleDomainChange = (next: DomainId) => {
    setActiveDomain(next);
    const nextList = next === 'all' ? TECH_ENTRIES : TECH_ENTRIES.filter((t) => t.domain === next);
    if (nextList.length > 0 && !nextList.some((t) => t.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const tabCounts = useMemo(() => {
    const map: Record<DomainId, number> = {
      all: TECH_ENTRIES.length,
      core: 0,
      ai: 0,
      react: 0,
      node: 0,
      cloud: 0,
      mobile: 0,
    };
    TECH_ENTRIES.forEach((t) => {
      map[t.domain] += 1;
    });
    return map;
  }, []);

  const domainSummary = useMemo(() => {
    const avgScore = Math.round(
      filteredTech.reduce((sum, item) => sum + item.score, 0) / Math.max(1, filteredTech.length)
    );
    return { count: filteredTech.length, avgScore };
  }, [filteredTech]);

  return (
    <section id={id} className={`${sectionClassName} scroll-mt-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309] mb-2">
                {kicker}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-[1.14] mb-3">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-0 leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Refined Executive Metrics Card */}
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm w-full lg:w-auto lg:shrink-0 overflow-hidden">
              <div className="px-2.5 sm:px-5 py-3 sm:py-3.5 text-center">
                <p className="text-lg sm:text-2xl font-extrabold text-slate-900 tabular-nums leading-none mb-1">
                  {domainSummary.count}
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0 leading-tight sm:whitespace-nowrap">
                  Stack Items
                </p>
              </div>
              <div className="px-2.5 sm:px-5 py-3 sm:py-3.5 text-center bg-amber-50/40">
                <p className="text-lg sm:text-2xl font-extrabold text-[#b45309] tabular-nums leading-none mb-1">
                  {domainSummary.avgScore}%
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-0 leading-tight sm:whitespace-nowrap">
                  Avg Depth
                </p>
              </div>
              <div className="px-2.5 sm:px-5 py-3 sm:py-3.5 text-center">
                <p className="text-lg sm:text-2xl font-extrabold text-slate-900 tabular-nums leading-none mb-1">
                  9+ yrs
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0 leading-tight sm:whitespace-nowrap">
                  In Production
                </p>
              </div>
            </div>
          </Reveal>
        )}

        {/* Controls Bar: Domain Filter Tabs + Cards / Matrix Switch */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 mb-7 p-2 rounded-2xl border border-slate-200/90 bg-slate-50/90 shadow-xs">
          <div
            role="tablist"
            aria-label="Filter technologies by area"
            className="flex items-center gap-1 overflow-x-auto max-w-full"
          >
            {DOMAIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleDomainChange(tab.id)}
                  className={`relative min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`${id}-domain-tab`}
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#0f172a] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 ${isActive ? 'text-[#fbac3b]' : 'text-slate-500'}`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 text-[11px] font-bold tabular-nums ml-0.5 ${
                      isActive ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {tabCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Choose matrix layout"
            className="inline-flex self-start lg:self-auto items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shrink-0"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'matrix'}
              onClick={() => setViewMode('matrix')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Matrix</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          <div className="lg:col-span-8 min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {viewMode === 'grid' ? (
                <motion.div
                  key={`grid-${activeDomain}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                >
                  {filteredTech.map((tech) => {
                    const isSelected = activeTech.id === tech.id;
                    const DomainIcon = DOMAIN_ICON_MAP[tech.domain];
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(tech.id)}
                        className={`group relative overflow-hidden text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer flex flex-col h-full ${
                          isSelected
                            ? 'bg-white border-[#d97706] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)] ring-2 ring-[#fbac3b]/35'
                            : tech.featured
                            ? 'bg-amber-50/35 border-[#fbac3b]/60 hover:border-[#d97706] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(217,119,6,0.2)]'
                            : 'bg-white border-slate-200 hover:border-[#fbac3b] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)]'
                        }`}
                      >
                        {/* Top Accent Hairline */}
                        <span
                          className={`absolute top-0 left-0 right-0 h-[3px] transition-opacity ${
                            isSelected || tech.featured
                              ? 'bg-gradient-to-r from-[#fbac3b] to-[#d97706] opacity-100'
                              : 'bg-slate-900/10 opacity-0 group-hover:opacity-100'
                          }`}
                          aria-hidden="true"
                        />

                        <div className="flex items-start justify-between gap-3 mb-3.5">
                          <span
                            className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors overflow-hidden ${
                              tech.logoSrc
                                ? 'bg-white border border-slate-200/90 p-1.5 shadow-2xs'
                                : isSelected
                                ? 'bg-[#0f172a] text-[#fbac3b]'
                                : 'bg-slate-100 text-slate-700 group-hover:bg-[#fbac3b]/15 group-hover:text-[#b45309]'
                            }`}
                          >
                            {tech.logoSrc ? (
                              <img src={tech.logoSrc} alt={tech.name} className="w-full h-full object-contain" />
                            ) : (
                              <DomainIcon className="w-[18px] h-[18px]" aria-hidden="true" />
                            )}
                          </span>
                          <span className={`text-[11px] font-bold px-2 py-1 rounded-md tabular-nums ${
                            tech.featured
                              ? 'text-[#92400e] bg-[#fbac3b]/20'
                              : 'text-slate-600 bg-slate-100'
                          }`}>
                            {tech.years}
                          </span>
                        </div>

                        <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#b45309] mb-1">
                          {tech.domainLabel} &middot; {tech.levelLabel}
                        </p>
                        <h3 className="text-[15px] font-extrabold text-slate-900 leading-snug mb-2">
                          {tech.name}
                        </h3>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {tech.companionStack.slice(0, 2).map((tool) => (
                            <span
                              key={tool}
                              className="text-[11px] font-medium text-slate-600 border border-slate-200 bg-slate-50 px-2 py-0.5 rounded-md"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto pt-3 border-t border-slate-100 w-full space-y-2">
                          <ProficiencyMeter score={tech.score} highlight={isSelected} />
                          <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                            <span>{tech.productionCount}</span>
                            <span
                              className={`inline-flex items-center gap-0.5 transition-colors ${
                                isSelected ? 'text-[#b45309]' : 'text-slate-400 group-hover:text-slate-700'
                              }`}
                            >
                              {isSelected ? 'Selected' : 'Inspect'}
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key={`matrix-${activeDomain}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0f172a] text-[11px] font-bold uppercase tracking-wider text-slate-300">
                          <th className="py-3.5 px-5">Technology</th>
                          <th className="py-3.5 px-3">Track</th>
                          <th className="py-3.5 px-3">Exp</th>
                          <th className="py-3.5 px-3 hidden sm:table-cell">Shipped</th>
                          <th className="py-3.5 px-5 text-right w-44">Proficiency</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredTech.map((tech) => {
                          const isSelected = activeTech.id === tech.id;
                          const DomainIcon = DOMAIN_ICON_MAP[tech.domain];
                          return (
                            <tr
                              key={tech.id}
                              onClick={() => setSelectedId(tech.id)}
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedId(tech.id);
                                }
                              }}
                              aria-selected={isSelected}
                              className={`cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-amber-50/75 shadow-[inset_3px_0_0_#d97706]'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <td className="py-3.5 px-5 font-bold text-slate-900">
                                <span className="inline-flex items-center gap-2.5">
                                  <span
                                    className={`w-7 h-7 rounded-lg inline-flex items-center justify-center shrink-0 overflow-hidden ${
                                      tech.logoSrc
                                        ? 'bg-white border border-slate-200 p-1'
                                        : isSelected
                                        ? 'bg-[#0f172a] text-[#fbac3b]'
                                        : 'bg-slate-100 text-slate-600'
                                    }`}
                                  >
                                    {tech.logoSrc ? (
                                      <img src={tech.logoSrc} alt={tech.name} className="w-full h-full object-contain" />
                                    ) : (
                                      <DomainIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                  </span>
                                  <span>{tech.name}</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-3 text-xs font-bold text-[#b45309] whitespace-nowrap">
                                {tech.domainLabel}
                              </td>
                              <td className="py-3.5 px-3 text-xs font-semibold text-slate-700 tabular-nums whitespace-nowrap">
                                {tech.years}
                              </td>
                              <td className="py-3.5 px-3 text-xs text-slate-600 hidden sm:table-cell whitespace-nowrap">
                                {tech.productionCount}
                              </td>
                              <td className="py-3.5 px-5">
                                <ProficiencyMeter score={tech.score} highlight={isSelected} />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Premium Obsidian Detail Inspector */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-2xl bg-[#0b1120] border border-slate-800 text-white p-6 sm:p-7 shadow-[0_22px_50px_-15px_rgba(11,17,32,0.45)]">
              {/* Subtle Radial Depth Glow */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#fbac3b]/15 blur-3xl"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTech.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className={`w-12 h-12 rounded-xl inline-flex items-center justify-center shrink-0 shadow-sm overflow-hidden ${
                      activeTech.logoSrc ? 'bg-white p-2' : 'bg-[#fbac3b] text-[#0f172a]'
                    }`}>
                      {activeTech.logoSrc ? (
                        <img src={activeTech.logoSrc} alt={activeTech.name} className="w-full h-full object-contain" />
                      ) : (
                        <ActiveDomainIcon className="w-6 h-6" aria-hidden="true" />
                      )}
                    </span>
                    <div className="text-right">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#fbac3b]">
                        {activeTech.domainLabel}
                      </span>
                      <span className="text-xs font-medium text-slate-300">
                        {activeTech.levelLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3 leading-snug">
                    {activeTech.name}
                  </h3>

                  <div className="mb-5">
                    <ProficiencyMeter score={activeTech.score} dark />
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {activeTech.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-white/[0.05] border border-white/10 p-3.5 mb-5">
                    <div>
                      <span className="block text-[10.5px] uppercase tracking-wider text-slate-400 mb-0.5">
                        Experience
                      </span>
                      <strong className="text-base font-extrabold text-white tabular-nums">
                        {activeTech.years}
                      </strong>
                    </div>
                    <div className="border-l border-white/10 pl-3.5">
                      <span className="block text-[10.5px] uppercase tracking-wider text-slate-400 mb-0.5">
                        Delivered
                      </span>
                      <strong className="text-base font-extrabold text-white tabular-nums">
                        {activeTech.productionCount}
                      </strong>
                    </div>
                  </div>

                  <div className="mb-5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Companion Ecosystem
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTech.companionStack.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/12 text-xs font-semibold text-slate-100"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6 flex items-start gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/20 px-3.5 py-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-wider text-emerald-300 mb-0.5">
                        Best Fit For
                      </span>
                      <p className="text-xs text-slate-200 mb-0 leading-relaxed">
                        {activeTech.typicalUse}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <ActionButton
                      variant="primary"
                      size="md"
                      showArrow
                      className="w-full"
                      onClick={() => openEstimateModal(activeTech.estimatePreset)}
                    >
                      Scope a {activeTech.domainLabel} Build
                    </ActionButton>
                    <a
                      href={activeTech.serviceHref}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(activeTech.serviceHref);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#fbac3b] hover:text-white transition-colors"
                    >
                      <span>View {activeTech.domainLabel} Service Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
