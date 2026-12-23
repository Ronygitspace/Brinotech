import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  Globe2,
  Layers,
  Lock,
  Mic,
  PhoneCall,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
  Zap,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SmartImage } from './ui/MotionPrimitives';
import { WebArchitecturePreview } from './WebEngineeringUiShowcase';

export interface CustomPhase {
  step: string;
  name: string;
  text: string;
}

export interface ServiceVisualPlate {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface ServiceEditorialConfig {
  overviewKicker: string;
  overviewTitle: string;
  ctaLabel: string;
  ctaBandTitle: string;
  ctaBandSubtitle: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  useCaseKicker: string;
  useCaseTitle: string;
  useCaseSubtitle: string;
  galleryKicker: string;
  galleryTitle: string;
  gallerySubtitle: string;
  stackTitle: string;
  stackSubtitle: string;
  complianceTitle: string;
  phaseKicker: string;
  phaseTitle: string;
  faqTitle: string;
  visuals: {
    heroBanner: string;
    primary: ServiceVisualPlate;
    gallery: [ServiceVisualPlate, ServiceVisualPlate];
  };
  tiers: Array<{ name: string; price: string; timeline: string; scope: string; highlight?: boolean }>;
  phases: CustomPhase[];
}

export const SERVICE_EDITORIAL: Record<string, ServiceEditorialConfig> = {
  'custom-software': {
    overviewKicker: 'Internal Systems & Modernization',
    overviewTitle: 'Retire the Spreadsheets Holding Your Team Back',
    ctaLabel: 'Book a System Audit',
    ctaBandTitle: 'Outgrowing Your Current Software?',
    ctaBandSubtitle:
      'Walk us through the database tables, manual exports, or aging tools slowing your staff down. We will map out a practical upgrade plan.',
    primaryMetricLabel: 'Release Rhythm',
    primaryMetricValue: 'Every Two Weeks',
    useCaseKicker: 'What We Replace',
    useCaseTitle: 'Tools Shaped Around How Your Staff Actually Work',
    useCaseSubtitle:
      'No bloated license seats or awkward workarounds—just clean internal software built for your exact approval rules and data.',
    galleryKicker: 'Inside the Work',
    galleryTitle: 'Real Back-Office Systems & Clean Engineering',
    gallerySubtitle:
      'A closer look at how we structure databases, admin consoles, and safe data migrations for growing teams.',
    stackTitle: 'Backend & Integration Tools',
    stackSubtitle:
      'Well-documented APIs, indexed SQL databases, and tested migration scripts your future team can maintain easily.',
    complianceTitle: 'Access Control & Code Handover',
    phaseKicker: 'How We Upgrade Systems',
    phaseTitle: 'How We Move Off Legacy Software Without Stopping Work',
    faqTitle: 'Common Questions on Custom Builds',
    visuals: {
      heroBanner: '/src/assets/images/srv_custom_software_arch_1797974655747.jpg',
      primary: {
        src: '/src/assets/images/real_fintech_software_dev_1796990199715.jpg',
        alt: 'Senior engineers shipping custom operations and finance software',
        label: 'Built Around Your Rules',
        caption: 'Clear domain APIs and structured databases replace manual Friday spreadsheets.',
      },
      gallery: [
        {
          src: '/src/assets/images/stock_developer_workspace_1796989744093.jpg',
          alt: 'Software engineer reviewing automated migration tests on monitor',
          label: 'Shadow Testing Before Switch',
          caption: 'New logic runs beside your old tool first so every number matches before go-live.',
        },
        {
          src: '/src/assets/images/proj_stock_legal_software_1796982400782.jpg',
          alt: 'Clean desktop workspace running internal operations portal',
          label: 'Clear Role Permissions',
          caption: 'Finance, ops, and leadership each see only the records and approvals they need.',
        },
      ],
    },
    tiers: [
      {
        name: 'Operational MVP',
        price: '$14k – $25k',
        timeline: '6 – 9 Weeks',
        scope: 'Core internal workflow app, user roles, clean database schema, and cloud launch.',
      },
      {
        name: 'ERP / CRM Growth Core',
        price: '$28k – $55k',
        timeline: '12 – 16 Weeks',
        scope: 'SAP, Salesforce, or HubSpot sync, approval logs, reporting, and automated tests.',
        highlight: true,
      },
      {
        name: 'Legacy Modernization',
        price: '$60k+',
        timeline: '18+ Weeks',
        scope: 'Breaking up an aging monolith, parallel data migration, SSO, and dedicated engineers.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Audit What Exists',
        text: 'We trace live spreadsheets, database bottlenecks, ERP links, and staff workarounds.',
      },
      {
        step: '02',
        name: 'Design the Schema',
        text: 'Clean data tables, API contracts, and migration checkpoints get locked before coding.',
      },
      {
        step: '03',
        name: 'Ship Working Slices',
        text: 'Every two weeks you click through real screens, roles, and live test data.',
      },
      {
        step: '04',
        name: 'Run Both in Parallel',
        text: 'We compare outputs against your legacy tool to catch edge cases before cutover.',
      },
      {
        step: '05',
        name: 'Switch & Train Staff',
        text: 'We move traffic over cleanly, walk your team through the system, and hand over Git.',
      },
    ],
  },
  'private-llm-rag': {
    overviewKicker: 'Self-Hosted AI',
    overviewTitle: 'Private Models & Document Search That Never Leave Your Servers',
    ctaLabel: 'Request VPC Architecture Plan',
    ctaBandTitle: 'Need AI Over Confidential Files?',
    ctaBandSubtitle:
      'Tell us your document volume, compliance rules, and cloud region. We will size GPUs, retrieval design, and a realistic budget.',
    primaryMetricLabel: 'Data Boundary',
    primaryMetricValue: 'Your Own VPC Only',
    useCaseKicker: 'Where Privacy Matters Most',
    useCaseTitle: 'Internal AI for Regulated Teams',
    useCaseSubtitle:
      'Useful when sending client contracts, medical notes, or financial ledgers to a public API is simply off the table.',
    galleryKicker: 'Infrastructure & Citations',
    galleryTitle: 'Dedicated Servers & Verifiable Answers',
    gallerySubtitle:
      'Every response links straight back to the exact source page your user is already cleared to read.',
    stackTitle: 'Model Serving & Retrieval Tools',
    stackSubtitle:
      'Open-weight models served locally, combined with keyword + semantic search and strict permission filters.',
    complianceTitle: 'Isolation & Audit Trail',
    phaseKicker: 'Rollout Sequence',
    phaseTitle: 'Putting a Private Model Into Daily Use',
    faqTitle: 'Questions About Private LLMs & Cost',
    visuals: {
      heroBanner: '/src/assets/images/srv_private_llm_datacenter_1797974656239.jpg',
      primary: {
        src: '/src/assets/images/real_private_llm_rag_dev_1796990198775.jpg',
        alt: 'Engineers tuning private LLM inference and vector search indexes',
        label: 'Hosted Inside Your Cloud',
        caption: 'Llama 3, Qwen 2.5, or Mistral running via vLLM behind your own firewall.',
      },
      gallery: [
        {
          src: '/src/assets/images/srv_private_llm_datacenter_1797974656239.jpg',
          alt: 'Dedicated private cloud GPU server infrastructure for internal retrieval',
          label: 'Inline Page Citations',
          caption: 'Hybrid search points reviewers straight to the clause so nothing gets guessed.',
        },
        {
          src: '/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg',
          alt: 'Executive legal team reviewing internal compliance policies',
          label: 'Matches Existing Permissions',
          caption: 'Synced with Active Directory so staff only retrieve files they can already open.',
        },
      ],
    },
    tiers: [
      {
        name: 'Isolated VPC RAG',
        price: '$45k – $75k',
        timeline: '7 – 10 Weeks',
        scope: 'Private vector + keyword search over contracts or SOPs with clickable page citations.',
      },
      {
        name: 'RAG + LoRA Fine-Tuning',
        price: '$85k – $160k',
        timeline: '12 – 16 Weeks',
        scope: 'Multi-team search, SQL queries, custom QLoRA fine-tuning, and SSO document rules.',
        highlight: true,
      },
      {
        name: 'Air-Gapped GPU Cluster',
        price: '$175k+',
        timeline: '18+ Weeks',
        scope: 'Multi-GPU on-prem vLLM cluster, evaluation suite, compliance logging, and SLA.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Clean & Redact Docs',
        text: 'We parse messy PDFs and tables carefully while keeping page numbers and scrubbing PII.',
      },
      {
        step: '02',
        name: 'Test Base Models First',
        text: 'We score Llama 3, Qwen 2.5, and Mistral on your real questions before spending on training.',
      },
      {
        step: '03',
        name: 'Build Search & Adapters',
        text: 'We wire Qdrant permission filters and any QLoRA tuning directly inside your VPC.',
      },
      {
        step: '04',
        name: 'Check Faithfulness',
        text: 'We verify citations, test missing-answer refusals, and block cross-team data leaks.',
      },
      {
        step: '05',
        name: 'Canary Rollout',
        text: 'Traffic moves gradually with drift alerts and quick rollback if quality dips.',
      },
    ],
  },
  'ai-automation-workflows': {
    overviewKicker: 'Back-Office Automation',
    overviewTitle: 'Take Repetitive Admin Work Off Your Team’s Desk',
    ctaLabel: 'Map One Workflow First',
    ctaBandTitle: 'Which Task Eats Up Your Week?',
    ctaBandSubtitle:
      'Send us one painful spreadsheet, invoice, or lead-routing routine. We will show you how to automate it safely without breaking approvals.',
    primaryMetricLabel: 'Error Safety',
    primaryMetricValue: 'Human Sign-Off Built In',
    useCaseKicker: 'Practical Workflows',
    useCaseTitle: 'Jobs That Run Quietly Around the Clock',
    useCaseSubtitle:
      'AI handles messy reading and sorting; plain code checks the math, enforces limits, and flags exceptions for a person.',
    galleryKicker: 'On the Ground',
    galleryTitle: 'Where Automated Pipelines Save Real Hours',
    gallerySubtitle:
      'Practical setups across freight paperwork, supplier billing, and fast-moving sales teams.',
    stackTitle: 'Queues, Connectors & Agents',
    stackSubtitle:
      'Durable retry queues for critical steps, paired with clean connectors where tools like n8n or Make fit best.',
    complianceTitle: 'Guardrails & Recovery Rules',
    phaseKicker: 'Step-by-Step',
    phaseTitle: 'Shipping Your First Automated Flow',
    faqTitle: 'Automation Questions, Answered Plainly',
    visuals: {
      heroBanner: '/src/assets/images/srv_ai_automation_ops_1797974657455.jpg',
      primary: {
        src: '/src/assets/images/stock_enterprise_meeting_1796989744074.jpg',
        alt: 'Operations team sketching workflow rules and exception queues',
        label: 'Start With the Highest-Payback Task',
        caption: 'We rank repetitive queues by hours lost so the first flow pays for itself quickly.',
      },
      gallery: [
        {
          src: '/src/assets/images/stock_rotterdam_port_terminal_1796981655140.jpg',
          alt: 'Container port operations supported by automated shipping paperwork',
          label: 'Freight & Paperwork Triage',
          caption: 'Bills of lading parsed automatically, matched to shipments, and routed when delayed.',
        },
        {
          src: '/src/assets/images/stock_singapore_fintech_desk_1796981655427.jpg',
          alt: 'Finance desk managing supplier invoices with automated checks',
          label: 'Invoice & PO Matching',
          caption: 'Three-way line checks happen automatically; anything over your limit waits for sign-off.',
        },
      ],
    },
    tiers: [
      {
        name: 'Single Workflow MVP',
        price: '$9k – $18k',
        timeline: '4 – 6 Weeks',
        scope: 'One high-value CRM, email, or invoice flow with retries and exception alerts.',
      },
      {
        name: 'Multi-Dept Suite',
        price: '$20k – $38k',
        timeline: '8 – 11 Weeks',
        scope: 'Connected cross-team flows, Slack/email approval queues, and run logs.',
        highlight: true,
      },
      {
        name: 'High-Volume Setup',
        price: '$42k+',
        timeline: '12+ Weeks',
        scope: 'Kafka or Temporal queues, strict policy rules, SLA alerts, and zero-retention models.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Pick the Best Bottleneck',
        text: 'We measure weekly manual hours and API readiness so you see payback early.',
      },
      {
        step: '02',
        name: 'Lock Rules & Limits',
        text: 'Strict schemas, duplicate protection, and dollar limits decide when humans review.',
      },
      {
        step: '03',
        name: 'Wire the Connectors',
        text: 'Python or LangGraph workers hook into HubSpot, Salesforce, Slack, and your ERP.',
      },
      {
        step: '04',
        name: 'Break It on Purpose',
        text: 'We feed messy PDFs, bad addresses, and API timeouts to confirm safe fallbacks.',
      },
      {
        step: '05',
        name: 'Watch & Refine',
        text: 'Live run logs show every override so prompts and rules sharpen over time.',
      },
    ],
  },
  'ai-voice-agents': {
    overviewKicker: 'Phone & Telephony AI',
    overviewTitle: 'Answer Calls Naturally in Under Half a Second',
    ctaLabel: 'Plan a Voice Pilot',
    ctaBandTitle: 'Missing Calls After Hours?',
    ctaBandSubtitle:
      'Start on one overflow or after-hours phone line. We will hook it to your calendar or CRM and prove call quality on real callers first.',
    primaryMetricLabel: 'Response Speed',
    primaryMetricValue: 'Under 500ms',
    useCaseKicker: 'Live Call Handling',
    useCaseTitle: 'Built for Clinics, Dispatch & Busy Front Desks',
    useCaseSubtitle:
      'Connects to Twilio or your existing SIP lines, books straight into live calendars, and transfers smoothly to staff when needed.',
    galleryKicker: 'Studio & Testing',
    galleryTitle: 'Tuning Audio Quality for Real Phone Lines',
    gallerySubtitle:
      'Stress-tested against road noise, regional accents, and callers who interrupt mid-sentence.',
    stackTitle: 'Telephony & Audio Stack',
    stackSubtitle:
      'Low-latency WebRTC and SIP streaming tuned for crisp turn-taking and clean handoffs.',
    complianceTitle: 'Consent, Privacy & Safe Transfers',
    phaseKicker: 'Pilot Path',
    phaseTitle: 'How We Bring a Phone Line Live Safely',
    faqTitle: 'Voice Latency, Languages & Setup FAQs',
    visuals: {
      heroBanner: '/src/assets/images/srv_ai_voice_studio_1797974657456.jpg',
      primary: {
        src: '/src/assets/images/real_ai_voice_agent_dev_1796990198799.jpg',
        alt: 'Engineers testing live phone latency and speech streaming',
        label: 'Tuned for Natural Interruptions',
        caption: 'Callers can speak over the assistant mid-sentence without awkward pauses.',
      },
      gallery: [
        {
          src: '/src/assets/images/srv_ai_voice_studio_1797974657456.jpg',
          alt: 'Acoustic voice engineering studio tuning low-latency telephony pipelines',
          label: 'Tuned for Real Phone Noise',
          caption: 'Tested across mobile speakerphones, road noise, and bilingual callers before launch.',
        },
        {
          src: '/src/assets/images/real_ai_voice_agent_dev_1796990198799.jpg',
          alt: 'Engineer reviewing live voice turn waveforms and SIP latency',
          label: 'Live Audio Profiling',
          caption: 'Streaming STT, tool calling, and TTS tuned together under 500ms.',
        },
      ],
    },
    tiers: [
      {
        name: 'Single-Line Pilot',
        price: '$9k – $18k',
        timeline: '4 – 6 Weeks',
        scope: 'One inbound or outbound line, live calendar booking, summaries, and warm transfer.',
      },
      {
        name: 'Multilingual Fleet',
        price: '$20k – $42k',
        timeline: '8 – 11 Weeks',
        scope: 'English/Arabic/Spanish lines, ERP order lookups, PII masking, and call analytics.',
        highlight: true,
      },
      {
        name: 'Contact Center Core',
        price: '$45k+',
        timeline: '12+ Weeks',
        scope: 'High-volume SIP cluster, custom voice tuning, consent recording, and SLA.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Script & Handoff Rules',
        text: 'We map normal calls, identity checks, and exact moments a human should step in.',
      },
      {
        step: '02',
        name: 'Connect SIP Trunks',
        text: 'Twilio or LiveKit trunks get configured close to your callers to cut audio delay.',
      },
      {
        step: '03',
        name: 'Wire Live Tools',
        text: 'Calendar slots, CRM updates, and SMS confirmations fire during the actual call.',
      },
      {
        step: '04',
        name: 'Test Noise & Accents',
        text: 'We replay real accents, street noise, and interruptions to verify reliable parsing.',
      },
      {
        step: '05',
        name: 'Roll Out Gradually',
        text: 'Start with overflow or night shifts before putting daytime traffic on the line.',
      },
    ],
  },
  'mobile-apps': {
    overviewKicker: 'iOS & Android Apps',
    overviewTitle: 'Smooth 60fps Mobile Apps That Work Even Offline',
    ctaLabel: 'Estimate My App',
    ctaBandTitle: 'Planning an iOS & Android Launch?',
    ctaBandSubtitle:
      'Share your feature list and target launch date. We will recommend Flutter or native Swift/Kotlin and outline the realistic timeline.',
    primaryMetricLabel: 'Store Releases',
    primaryMetricValue: 'Apple & Play Handled',
    useCaseKicker: 'What We Ship',
    useCaseTitle: 'Shopping Apps, Wallets & Field Tablets',
    useCaseSubtitle:
      'Fast biometric login, one-tap checkout, local offline queues, and clean store submissions without last-minute rejections.',
    galleryKicker: 'On Real Devices',
    galleryTitle: 'Consumer Commerce & Rugged Field Work',
    gallerySubtitle:
      'Tested on everyday phones, older Android handsets, and unreliable cellular connections.',
    stackTitle: 'Mobile Frameworks & Tooling',
    stackSubtitle:
      'Flutter when speed and shared code win; native Swift and Kotlin when device hardware demands it.',
    complianceTitle: 'Device Security & Store Review',
    phaseKicker: 'Launch Steps',
    phaseTitle: 'How We Get Your App Into Both Stores',
    faqTitle: 'Flutter vs. Native & Pricing FAQs',
    visuals: {
      heroBanner: '/src/assets/images/srv_mobile_apps_showcase_1797974657655.jpg',
      primary: {
        src: '/src/assets/images/real_mobile_app_dev_1796990198184.jpg',
        alt: 'Mobile engineers testing iOS and Android prototypes on real hardware',
        label: 'Tested on Real Phones',
        caption: 'We check screen sizes, battery drain, and spotty signal recovery—not just simulators.',
      },
      gallery: [
        {
          src: '/src/assets/images/ui_mobile_veloce_app_1796943314223.jpg',
          alt: 'Consumer mobile shopping app displaying fast checkout screen',
          label: 'Fast Checkout Flows',
          caption: 'Apple Pay, Google Pay, and crisp push reminders built to keep buyers coming back.',
        },
        {
          src: '/src/assets/images/ui_stock_logistics_tablet_app_1796990669126.jpg',
          alt: 'Warehouse field tablet app running offline inspection checklists',
          label: 'Keeps Working Offline',
          caption: 'Encrypted local storage syncs jobs automatically the moment signal returns.',
        },
      ],
    },
    tiers: [
      {
        name: 'Cross-Platform MVP',
        price: '$15k – $26k',
        timeline: '7 – 10 Weeks',
        scope: 'One Flutter codebase for iOS and Android, login, push alerts, and store launch.',
      },
      {
        name: 'Native / Growth App',
        price: '$28k – $52k',
        timeline: '12 – 16 Weeks',
        scope: 'Apple/Google Pay, offline sync cache, live tracking, and custom native plugins.',
        highlight: true,
      },
      {
        name: 'Enterprise Field Suite',
        price: '$58k+',
        timeline: '18+ Weeks',
        scope: 'Scanner/MDM hardware SDKs, video calls, multi-region ops, and Fastlane CI.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Clickable Flows First',
        text: 'Thumb-friendly screens, dark states, and empty/offline layouts get approved early.',
      },
      {
        step: '02',
        name: 'Build Core Screens',
        text: 'Smooth 60fps views wired to clean APIs and secure device token storage.',
      },
      {
        step: '03',
        name: 'Test Payments & Signal',
        text: 'We verify Apple/Google Pay, biometrics, and offline sync conflict recovery.',
      },
      {
        step: '04',
        name: 'Beta on Real Devices',
        text: 'TestFlight and internal Play builds run across real phones before public launch.',
      },
      {
        step: '05',
        name: 'Store Review & CI',
        text: 'We handle Apple and Google review notes plus automated future release builds.',
      },
    ],
  },
  'web-engineering': {
    overviewKicker: 'SaaS & Headless Web',
    overviewTitle: 'Web Platforms Built Fast Enough That Templates Cannot Compete',
    ctaLabel: 'Scope My Web Build',
    ctaBandTitle: 'Building a SaaS Product or Custom Store?',
    ctaBandSubtitle:
      'Tell us about your users, payment model, and traffic goals. We will propose a clean stack and delivery plan without over-engineering.',
    primaryMetricLabel: 'Load Target',
    primaryMetricValue: 'Under 1.2s LCP',
    useCaseKicker: 'Core Platforms',
    useCaseTitle: 'Multi-Tenant SaaS, Headless Stores & Client Portals',
    useCaseSubtitle:
      'Clean codebases that stay quick under heavy traffic, rank cleanly on search, and handle billing without webhook headaches.',
    galleryKicker: 'Interface Examples',
    galleryTitle: 'Interactive SaaS Console & Headless Storefront Previews',
    gallerySubtitle:
      'Click around both live UI examples below—approve a pending transfer or switch currencies and fabric swatches.',
    stackTitle: 'Web & API Stack',
    stackSubtitle:
      'React, Next.js, TypeScript, Node.js, PostgreSQL, and Redis chosen for speed and straightforward hiring later.',
    complianceTitle: 'Tenant Safety & Uptime',
    phaseKicker: 'Build Rhythm',
    phaseTitle: 'How a Web Platform Goes Live',
    faqTitle: 'Web Engineering & SaaS FAQs',
    visuals: {
      heroBanner: '/src/assets/images/srv_web_saas_workspace_1797974658640.jpg',
      primary: {
        src: '/src/assets/images/real_web_ecommerce_dev_1796990198594.jpg',
        alt: 'Frontend and backend engineers checking page speed budgets',
        label: 'Fast by Default',
        caption: 'Lean JS bundles, edge caching, and clean HTML keep pages snapping open on mobile.',
      },
      gallery: [
        {
          src: '/src/assets/images/stock_stockholm_furniture_studio_1796981654052.jpg',
          alt: 'Minimalist showroom interior for headless storefront showcase',
          label: 'Headless Storefront',
          caption: 'Multi-currency pricing with live warehouse stock.',
        },
        {
          src: '/src/assets/images/stock_milan_footwear_app_1796981653207.jpg',
          alt: 'Retail commerce photography',
          label: 'Commerce Ready',
          caption: 'Sub-second browsing across mobile and desktop.',
        },
      ],
    },
    tiers: [
      {
        name: 'Launch Web Platform',
        price: '$12k – $22k',
        timeline: '6 – 8 Weeks',
        scope: 'Fast React/Next.js frontend, core API, technical SEO, and cloud hosting.',
      },
      {
        name: 'SaaS / Headless Core',
        price: '$24k – $48k',
        timeline: '10 – 14 Weeks',
        scope: 'Workspace billing, ERP or Shopify Plus sync, analytics views, and CI/CD.',
        highlight: true,
      },
      {
        name: 'Distributed Enterprise',
        price: '$55k+',
        timeline: '16+ Weeks',
        scope: 'Multi-region uptime setup, SSO/SAML, audit ledgers, and performance SLA.',
      },
    ],
    phases: [
      {
        step: '01',
        name: 'Map Data & Routes',
        text: 'Tenant boundaries, URL structure, caching rules, and billing events are defined clearly.',
      },
      {
        step: '02',
        name: 'Build Clean UI Tokens',
        text: 'Accessible, responsive components tuned so layouts never jump while loading.',
      },
      {
        step: '03',
        name: 'Wire Billing & Live Data',
        text: 'Idempotent Stripe webhooks, ERP syncs, and scoped database queries go in next.',
      },
      {
        step: '04',
        name: 'Load & Speed Check',
        text: 'We audit Core Web Vitals, slow SQL queries, and concurrent traffic behavior.',
      },
      {
        step: '05',
        name: 'Launch & Document',
        text: 'Automated deploy to edge hosting, uptime alerts, and clear handoff notes.',
      },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────
// Unique interactive visual module per dedicated /services/:slug page
// ─────────────────────────────────────────────────────────────────────────

export function ServiceInteractiveModule({ slug }: { slug: string }) {
  const { openEstimateModal, navigate } = useSite();

  if (slug === 'custom-software')
    return <CustomSoftwareModule onScope={() => openEstimateModal('Custom Software')} />;
  if (slug === 'private-llm-rag')
    return (
      <PrivateLlmModule
        onScope={() => openEstimateModal('Private LLM & RAG')}
        onViewBlueprint={() => navigate('/services#services-ai-architecture')}
      />
    );
  if (slug === 'ai-automation-workflows')
    return <AutomationModule onScope={() => openEstimateModal('AI Agent Development')} />;
  if (slug === 'ai-voice-agents')
    return <VoiceAgentModule onScope={() => openEstimateModal('AI Agent Development')} />;
  if (slug === 'mobile-apps')
    return <MobileStrategyModule onScope={() => openEstimateModal('Mobile App Development')} />;
  if (slug === 'web-engineering')
    return <WebArchitectureModule onScope={() => openEstimateModal('Web Engineering')} />;
  return null;
}

function CustomSoftwareModule({ onScope }: { onScope: () => void }) {
  const [mode, setMode] = useState<'legacy' | 'modern'>('modern');
  const rows =
    mode === 'legacy'
      ? [
          {
            label: 'Release Pace',
            value: 'Quarterly deploys over late weekends',
            detail: 'One tangled codebase slows down even small changes.',
          },
          {
            label: 'Data & ERP Sync',
            value: 'Manual CSV uploads between tools',
            detail: 'Files go stale and create Friday reconciliation headaches.',
          },
          {
            label: 'Permissions',
            value: 'Shared logins with little change history',
            detail: 'Hard to tell who approved a price or invoice edit.',
          },
          {
            label: 'Peak Traffic',
            value: 'Slowdowns whenever billing runs',
            detail: 'Heavy exports lock the same tables staff use daily.',
          },
        ]
      : [
          {
            label: 'Release Pace',
            value: 'Weekly updates with fast rollback',
            detail: 'Modular services ship independently with automated checks.',
          },
          {
            label: 'Data & ERP Sync',
            value: 'Live APIs & duplicate-safe queues',
            detail: 'SAP, Salesforce, and Stripe stay aligned automatically.',
          },
          {
            label: 'Permissions',
            value: 'SSO / RBAC roles + full change log',
            detail: 'Every edit and sign-off carries a user name and timestamp.',
          },
          {
            label: 'Peak Traffic',
            value: 'Indexed SQL & background workers',
            detail: 'Reports run quietly off the main user path.',
          },
        ];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-5 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Side-by-Side Comparison
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0">
            What Changes After Modernization
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-white/[0.08] w-full sm:w-auto sm:self-start">
          {(['legacy', 'modern'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`min-h-[38px] flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                mode === k ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {k === 'legacy' ? 'Before: Legacy' : 'After: Modern'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-7">
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full"
            >
              {rows.map((r, i) => (
                <div
                  key={r.label}
                  className={`rounded-xl border p-4 flex flex-col justify-between ${
                    mode === 'legacy'
                      ? 'bg-white/[0.03] border-rose-400/30'
                      : 'bg-white/[0.05] border-emerald-400/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {r.label}
                      </span>
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          mode === 'legacy' ? 'text-rose-300' : 'text-emerald-300'
                        }`}
                      >
                        0{i + 1}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white leading-snug mb-1.5">{r.value}</p>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-0">{r.detail}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-white/10 bg-[#0f172a] relative min-h-[220px]">
          <SmartImage
            src="/src/assets/images/srv_custom_software_arch_1797974655747.jpg"
            alt="Architects planning modular software upgrade"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/45 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
              {mode === 'legacy' ? 'Where Teams Get Stuck' : 'Where You Land'}
            </p>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed mb-0">
              {mode === 'legacy'
                ? 'Manual exports and fragile releases turn routine updates into high-risk weekends.'
                : 'Clean modules and shadow testing let your team ship changes safely every week.'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
        <p className="text-xs sm:text-sm text-slate-300 mb-0">
          We map database risks and rollback steps before changing a single table.
        </p>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <span>Plan My Upgrade</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function PrivateLlmModule({
  onScope,
  onViewBlueprint,
}: {
  onScope: () => void;
  onViewBlueprint: () => void;
}) {
  const [selected, setSelected] = useState<'vpc' | 'airgap' | 'hybrid'>('vpc');
  const modes = {
    vpc: {
      title: 'Isolated Cloud Private VPC',
      residency: 'Your AWS, GCP, or Azure account',
      models: 'Llama 3.1 / 3.3, Qwen 2.5, Mistral via vLLM',
      security: 'Zero third-party retention · KMS + PrivateLink · RBAC',
      fit: 'Legal firms, banking desks, enterprise SaaS, and EU/GCC compliance.',
      boundaryLabel: 'Private VPC Boundary (No Public LLM Egress)',
      hops: ['SSO / AD Users', 'RBAC Query Proxy', 'Qdrant Index', 'Local vLLM'],
    },
    airgap: {
      title: 'Air-Gapped On-Prem GPU Cluster',
      residency: 'On-site hardware with no internet route',
      models: 'Quantized open-weight models + local embeddings',
      security: 'Physical isolation · Active Directory · Immutable logs',
      fit: 'Defense, public sector, central banks, and strict healthcare.',
      boundaryLabel: 'Physical Air-Gapped Rack (Zero External Traffic)',
      hops: ['Intranet Client', 'Local Auth Gate', 'On-Prem Vectors', 'GPU Rack'],
    },
    hybrid: {
      title: 'Zero-Retention Hybrid Router',
      residency: 'Private data stays local; general prompts route out',
      models: 'LoRA-tuned local core + enterprise API fallback',
      security: 'Presidio PII redaction proxy · Cost & latency routing',
      fit: 'Fast-growing teams balancing accuracy, GPU bills, and global traffic.',
      boundaryLabel: 'Dual-Zone PII-Redacted Routing Layer',
      hops: ['Client Request', 'PII Scrub Filter', 'Local LoRA / Router', 'Cited Answer'],
    },
  };
  const info = modes[selected];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Hosting Options
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0">
            Pick Your Privacy Level
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-white/[0.08] p-1 rounded-xl w-full sm:w-auto sm:self-start">
          {(
            [
              { id: 'vpc', label: 'Private VPC' },
              { id: 'airgap', label: 'Air-Gapped' },
              { id: 'hybrid', label: 'Hybrid Router' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t.id)}
              className={`min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selected === t.id ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-[#fbac3b]/45 bg-white/[0.025] p-4 sm:p-5 mb-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#fbac3b]">
            <Server className="w-4 h-4" aria-hidden="true" />
            <span>{info.boundaryLabel}</span>
          </span>
          <span className="text-[11px] font-medium text-slate-400">Encrypted mTLS</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {info.hops.map((hop, idx) => (
            <div
              key={hop}
              className="rounded-lg bg-[#0f172a] border border-white/10 px-4 py-3 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <span className="block font-[var(--font-mono)] text-[10px] font-bold text-[#fbac3b] mb-0.5 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white break-words">{hop}</span>
              </div>
              {idx < info.hops.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 hidden lg:block shrink-0" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7"
        >
          {[
            { icon: Lock, label: 'Where Data Lives', val: info.residency },
            { icon: Cpu, label: 'Model Serving', val: info.models },
            { icon: ShieldCheck, label: 'Protection', val: info.security },
            { icon: Database, label: 'Best Fit', val: info.fit },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <Icon className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {item.label}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed mb-0">
                  {item.val}
                </p>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap gap-3 pt-5 border-t border-white/10">
        <button
          type="button"
          onClick={onViewBlueprint}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold text-center cursor-pointer transition-colors"
        >
          <span>See Code &amp; Diagram Blueprint</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/25 hover:border-[#fbac3b] text-white text-sm font-bold text-center cursor-pointer transition-colors"
        >
          <span>Scope $45k–$350k+ Build</span>
        </button>
      </div>
    </div>
  );
}

function AutomationModule({ onScope }: { onScope: () => void }) {
  const flows = [
    {
      id: 'invoice',
      label: 'Invoice & ERP Sync',
      savings: 'Typically ~28 hrs/wk saved per finance desk',
      steps: [
        { title: 'Invoice Arrives', role: 'Email / Webhook' },
        { title: 'Read Line Items', role: 'OCR + Schema' },
        { title: 'Match PO Number', role: 'ERP SQL Lookup' },
        { title: 'Flag Over $5k', role: 'Slack Sign-Off' },
        { title: 'Post to Ledger', role: 'Duplicate-Safe API' },
      ],
    },
    {
      id: 'leads',
      label: 'Sales Lead Routing',
      savings: 'Under 90s median reply speed',
      steps: [
        { title: 'Lead Form Hit', role: 'Inbound Event' },
        { title: 'Enrich Company', role: 'Domain Lookup' },
        { title: 'Score & Check Fit', role: 'Rules Filter' },
        { title: 'Assign Owner', role: 'HubSpot / SFDC' },
        { title: 'Draft Reply Brief', role: 'Slack & Email' },
      ],
    },
    {
      id: 'refund',
      label: 'Refund & Order Triage',
      savings: 'Roughly 68% resolved without manual lookup',
      steps: [
        { title: 'Customer Request', role: 'Ticket / Email' },
        { title: 'Check Policy', role: 'WMS / Shopify' },
        { title: 'Fraud Screen', role: 'Rules Engine' },
        { title: 'Approve or Flag', role: 'Staff Queue' },
        { title: 'Stripe + Update', role: 'Customer Notice' },
      ],
    },
  ];
  const [active, setActive] = useState(flows[0].id);
  const current = flows.find((f) => f.id === active) || flows[0];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Example Pipelines
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0">
            See How a Multi-Step Flow Runs
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-white/[0.08] p-1 rounded-xl w-full sm:w-auto sm:self-start">
          {flows.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              className={`min-h-[38px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active === f.id ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-7"
        >
          {current.steps.map((st, idx) => (
            <div
              key={st.title}
              className="rounded-xl bg-white/[0.05] border border-white/10 p-4 flex flex-col justify-between relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-[var(--font-mono)] text-xs font-bold text-[#fbac3b] tabular-nums">
                  0{idx + 1}
                </span>
                {idx < current.steps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 hidden lg:block" aria-hidden="true" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-snug mb-1">{st.title}</p>
                <p className="text-[11px] font-medium text-slate-400 mb-0">{st.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-300">
          <Workflow className="w-4 h-4" aria-hidden="true" />
          <span>{current.savings}</span>
        </span>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <span>Automate This Flow</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function VoiceAgentModule({ onScope }: { onScope: () => void }) {
  const scenarios = [
    {
      id: 'clinic',
      label: 'English Clinic Line',
      totalMs: '440ms',
      stages: [
        { name: 'SIP / Twilio Ingress', ms: 45 },
        { name: 'Streaming STT', ms: 95 },
        { name: 'LLM + Slot Tool', ms: 180 },
        { name: 'Streaming TTS', ms: 120 },
      ],
      note: 'Checks live doctor availability, sends an SMS reminder, and transfers urgent calls right away.',
    },
    {
      id: 'arabic',
      label: 'Arabic / EN VIP Desk',
      totalMs: '470ms',
      stages: [
        { name: 'Regional SIP Trunk', ms: 50 },
        { name: 'Bilingual STT', ms: 105 },
        { name: 'CRM Order Lookup', ms: 190 },
        { name: 'Natural Voice TTS', ms: 125 },
      ],
      note: 'Switches cleanly between Gulf Arabic and English mid-call with redacted transcripts.',
    },
    {
      id: 'logistics',
      label: 'Dispatch ETA Line',
      totalMs: '455ms',
      stages: [
        { name: 'Carrier Trunk', ms: 45 },
        { name: 'Noise-Safe STT', ms: 100 },
        { name: 'TMS Shipment API', ms: 185 },
        { name: 'Low-Latency TTS', ms: 125 },
      ],
      note: 'Handles noisy truck cabs, reads container release updates, and flags customs holds.',
    },
  ];
  const [active, setActive] = useState('clinic');
  const cur = scenarios.find((s) => s.id === active) || scenarios[0];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Latency Breakdown
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0 tabular-nums">
            Where the {cur.totalMs} Turn Budget Goes
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-white/[0.08] p-1 rounded-xl w-full sm:w-auto sm:self-start">
          {scenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={`min-h-[38px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active === s.id ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex h-3 w-full rounded-full overflow-hidden gap-0.5 bg-white/5 mb-3">
          {cur.stages.map((st, idx) => {
            const total = cur.stages.reduce((acc, item) => acc + item.ms, 0);
            const shades = ['bg-slate-400', 'bg-sky-400', 'bg-[#fbac3b]', 'bg-emerald-400'];
            return (
              <div
                key={st.name}
                className={`${shades[idx % shades.length]} h-full transition-all duration-200`}
                style={{ width: `${(st.ms / total) * 100}%` }}
                title={`${st.name}: ${st.ms}ms`}
              />
            );
          })}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {cur.stages.map((st) => (
            <div key={st.name} className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <Mic className="w-4 h-4 text-[#fbac3b]" aria-hidden="true" />
                <span className="font-[var(--font-mono)] text-xs font-bold text-emerald-300 tabular-nums">
                  {st.ms}ms
                </span>
              </div>
              <p className="text-sm font-bold text-white mb-0">{st.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
        <p className="text-xs sm:text-sm text-slate-300 mb-0 flex items-center gap-2 max-w-2xl">
          <PhoneCall className="w-4 h-4 text-[#fbac3b] shrink-0" aria-hidden="true" />
          <span>{cur.note}</span>
        </p>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <span>Request Voice Pilot</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function MobileStrategyModule({ onScope }: { onScope: () => void }) {
  const options = [
    {
      id: 'speed',
      label: 'Fastest Launch',
      rec: 'Flutter (One Codebase)',
      timeline: '7 – 10 Weeks',
      why: 'One Dart team ships smooth 60fps iOS and Android apps together, cutting initial build cost by about a third.',
      extras: 'Firebase · Riverpod · Fastlane CI',
      preview: '/src/assets/images/ui_mobile_veloce_app_1796943314223.jpg',
    },
    {
      id: 'hardware',
      label: 'Hardware / Video',
      rec: 'Native Swift + Kotlin',
      timeline: '12 – 16 Weeks',
      why: 'Best choice when Bluetooth scanners, HD telehealth video, biometrics, or custom camera work sit at the core.',
      extras: 'SwiftUI · Jetpack Compose · WebRTC',
      preview: '/src/assets/images/srv_mobile_apps_showcase_1797974657655.jpg',
    },
    {
      id: 'offline',
      label: 'Offline Field Ops',
      rec: 'Flutter + Encrypted SQLite',
      timeline: '10 – 14 Weeks',
      why: 'Local-first queues let drivers, port staff, and inspectors keep working even with zero signal.',
      extras: 'Conflict-Safe Sync · Barcode SDK',
      preview: '/src/assets/images/ui_stock_logistics_tablet_app_1796990669126.jpg',
    },
  ];
  const [active, setActive] = useState('speed');
  const cur = options.find((o) => o.id === active) || options[0];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Stack Picker
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0">
            Flutter or Native? Match It to Your App
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-white/[0.08] p-1 rounded-xl w-full sm:w-auto sm:self-start">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setActive(o.id)}
              className={`min-h-[38px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active === o.id ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-7">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <Smartphone className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Recommended</p>
            <p className="text-base font-extrabold text-white mb-0">{cur.rec}</p>
          </div>
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <RefreshCw className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Typical Launch</p>
            <p className="text-base font-extrabold text-emerald-300 tabular-nums mb-0">{cur.timeline}</p>
          </div>
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <Layers className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Tooling</p>
            <p className="text-sm font-bold text-slate-100 mb-0">{cur.extras}</p>
          </div>
          <div className="sm:col-span-3 rounded-xl bg-white/[0.03] border border-white/10 p-4">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-0">{cur.why}</p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-white/10 bg-[#0f172a] min-h-[200px] aspect-[16/10] lg:aspect-auto">
          <SmartImage
            src={cur.preview}
            alt={`${cur.rec} preview`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
        <p className="text-xs sm:text-sm text-slate-300 mb-0">
          TestFlight beta testing, store screenshots, and review submission are covered.
        </p>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <span>Estimate App Build</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function WebArchitectureModule({ onScope }: { onScope: () => void }) {
  const tracks = [
    {
      id: 'saas' as const,
      label: 'Multi-Tenant SaaS',
      render: 'React SPA + Edge API',
      vitals: 'LCP < 1.2s · INP < 100ms',
      data: 'PostgreSQL RLS + Redis',
      note: 'Tenant isolation, Stripe metered billing, SSO/SAML, and workspace analytics.',
    },
    {
      id: 'commerce' as const,
      label: 'Headless Storefront',
      render: 'Next.js SSR / ISR Edge',
      vitals: 'LCP < 1.0s · CLS < 0.02',
      data: 'Shopify Plus / SAP + Edge Cache',
      note: 'Multi-currency checkout, live warehouse stock, and clean search indexing.',
    },
    {
      id: 'ledger' as const,
      label: 'FinTech & Portals',
      render: 'Strict TS + WebSockets',
      vitals: 'Zero drift · Sub-50ms push',
      data: 'Double-entry SQL + Kafka',
      note: 'Dual-control approvals, immutable history, and real-time settlement status.',
    },
  ];
  const [active, setActive] = useState<'saas' | 'commerce' | 'ledger'>('saas');
  const cur = tracks.find((t) => t.id === active) || tracks[0];

  return (
    <div className="rounded-2xl bg-[#0b1120] text-white p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#fbac3b] uppercase mb-1.5">
            Architecture Blueprint
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-0">
            How We Set Up Each Type of Web Platform
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-white/[0.08] p-1 rounded-xl w-full sm:w-auto sm:self-start">
          {tracks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`min-h-[38px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active === t.id ? 'bg-[#fbac3b] text-[#0f172a]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-7">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <Globe2 className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Rendering</p>
            <p className="text-sm font-extrabold text-white mb-0">{cur.render}</p>
          </div>
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <Zap className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Speed Target</p>
            <p className="text-sm font-extrabold text-emerald-300 tabular-nums mb-0">{cur.vitals}</p>
          </div>
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
            <Database className="w-4 h-4 text-[#fbac3b] mb-2" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Data Layer</p>
            <p className="text-sm font-bold text-slate-100 mb-0">{cur.data}</p>
          </div>
          <div className="sm:col-span-3 rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-start gap-2.5">
            <Activity className="w-4 h-4 text-[#fbac3b] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-0">{cur.note}</p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <WebArchitecturePreview active={active} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
        <p className="text-xs sm:text-sm text-slate-300 mb-0">
          Performance budgets, monitoring, and deploy pipelines come wired from day one.
        </p>
        <button
          type="button"
          onClick={onScope}
          className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbac3b] hover:bg-[#e59b2e] text-[#0f172a] text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <span>Scope Web Platform</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
