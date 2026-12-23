import { resolveMediaUrl, normalizePathname, type BannersMap, type Project, type SiteSettings } from '../types';
import {
  DELIVERY_PHASES,
  LOCATION_LANDING_PAGES,
  SERVICE_LANDING_PAGES,
  getLocationLandingBySlug,
  getServiceLandingBySlug,
} from './landingPagesData';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoPayload {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  ogSiteName: string;
  twitterCard: 'summary_large_image';
  llmsUrl: string;
  jsonLd: Record<string, unknown>;
}

const TARGET_COUNTRIES: Array<{ name: string; code: string }> = [
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Canada', code: 'CA' },
  { name: 'Australia', code: 'AU' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'India', code: 'IN' },
  { name: 'Bangladesh', code: 'BD' },
  { name: 'Germany', code: 'DE' },
  { name: 'Switzerland', code: 'CH' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'Saudi Arabia', code: 'SA' },
  { name: 'Qatar', code: 'QA' },
  { name: 'Singapore', code: 'SG' },
  { name: 'Malaysia', code: 'MY' },
  { name: 'Ireland', code: 'IE' },
  { name: 'France', code: 'FR' },
  { name: 'Sweden', code: 'SE' },
  { name: 'New Zealand', code: 'NZ' },
];

export const GLOBAL_HUBS = [
  {
    region: 'North America (USA & Canada)',
    focus: 'Agentic AI Workflows, Multi-Tenant SaaS, FinTech & HIPAA-Ready Enterprise Platforms',
  },
  {
    region: 'UK & Europe (DE · CH · NL · IE)',
    focus: 'GDPR-Compliant Private VPC RAG, Zero-Retention LLMs & Headless Commerce',
  },
  {
    region: 'Middle East & GCC (Dubai · UAE · KSA)',
    focus: 'Multilingual AI Voice Agents (EN/AR), Data-Sovereignty AI & Enterprise ERP Systems',
  },
  {
    region: 'South Asia & APAC (Dhaka · India · SG · AU)',
    focus: 'Custom Software Export Hub, Dedicated Engineering Pods & Native Mobile Apps',
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'How much does custom software development cost and how long does it take?',
    answer:
      'Brinotech custom software builds typically start from $14,000–$25,000 (6–9 weeks) for core operational MVPs, $28,000–$55,000 (12–16 weeks) for ERP/CRM-integrated growth platforms, and $60,000+ for enterprise legacy modernization. Every build includes fixed-scope milestones, automated QA, and 100% source code ownership.',
  },
  {
    question: 'Can Brinotech modernize legacy software or integrate with ERP, SAP, Stripe, and Twilio?',
    answer:
      'Yes. Our architects routinely modernize legacy monoliths into clean APIs and microservices while integrating SAP, Salesforce, HubSpot, Stripe, multi-currency payment gateways, FHIR healthcare systems, and custom SIP telephony trunks with zero operational downtime.',
  },
  {
    question: 'What web engineering and multi-tenant SaaS stacks does Brinotech use?',
    answer:
      'For advanced web engineering and B2B SaaS, Brinotech builds with TypeScript, React, Next.js, Node.js, Python (FastAPI/Django), Go, Rust, PostgreSQL, Redis, Kafka, and GraphQL on AWS or GCP—covering multi-tenant SaaS, real-time WebSocket portals, headless commerce, and audit-ready financial ledgers.',
  },
  {
    question: 'How do you handle security and scalability for multi-tenant SaaS and headless commerce?',
    answer:
      'Every SaaS and commerce platform ships with strict tenant isolation, SSO/RBAC access controls, encrypted secrets management, idempotent payment webhooks, CI/CD pipelines, horizontal autoscaling, and observability aligned with SOC 2 and GDPR standards.',
  },
  {
    question: 'What enterprise AI voice agent and automation workflow services does Brinotech build?',
    answer:
      'Brinotech builds production inbound and outbound AI Voice Agents over SIP and Twilio with sub-500ms conversational latency, plus autonomous AI workflow automation that connects your CRM, ERP, email, spreadsheets, and internal apps—automating any repetitive task with deterministic guardrails, audit logging, and live human warm transfers.',
  },
  {
    question: 'What is the typical timeline and investment to launch an AI voice agent or automation workflow?',
    answer:
      'A focused AI voice agent or workflow automation MVP launches in 4–6 weeks ($9,000–$18,000), while multilingual voice fleets and multi-step enterprise task automation with CRM/ERP tool-calling, approvals, and guardrails typically range from $20,000–$38,000 (8–11 weeks).',
  },
  {
    question: 'Do you build native iOS, Android, and Flutter cross-platform mobile apps?',
    answer:
      'Yes. Brinotech engineers native iOS (Swift), native Android (Kotlin), and Flutter cross-platform mobile applications—covering consumer commerce, fintech wallets, telehealth, and offline-first field operations—with full App Store and Google Play release management.',
  },
  {
    question: 'How does Brinotech handle offline sync, payments, and store launches for mobile apps?',
    answer:
      'We implement local encrypted caching with conflict-safe background sync, Apple Pay, Google Pay, and Stripe Mobile SDK checkouts, biometric auth, push notifications, and automated Fastlane/CI builds through App Store Connect and Google Play review approval.',
  },
  {
    question: 'Can Brinotech deploy Private LLM and Enterprise RAG inside our own cloud VPC?',
    answer:
      'Yes. Brinotech deploys air-gapped and isolated Private VPC Retrieval-Augmented Generation (RAG) pipelines using open-weight models (such as Llama 3 via vLLM) and Qdrant vector search. Sensitive contracts, SOPs, healthcare records, and SQL data stay strictly inside your infrastructure with inline citations, RBAC permissions, and zero third-party model retention.',
  },
  {
    question: 'What agentic AI workflow orchestration frameworks and integrations does Brinotech deploy?',
    answer:
      'Brinotech builds production multi-agent orchestration and closed-loop AI automation using LangGraph, CrewAI, Python/FastAPI, custom TypeScript SDKs, and enterprise iPaaS pipelines (n8n, Make, Workato custom API hooks)—with human-in-the-loop (HITL) approval gates, SLA-backed error monitoring, and zero-data-retention API setups.',
  },
  {
    question: 'How does Brinotech serve clients across Dhaka, USA, UK, Canada, Australia, Dubai/UAE, and India?',
    answer:
      'From our headquarters in Banani, Dhaka, Bangladesh, Brinotech serves enterprises across the USA, UK, Canada, Australia, Dubai/UAE, Saudi Arabia, India, Singapore, and Europe with dedicated timezone overlap windows (EST, PST, GMT, CET, GST, IST, SGT, AEST), data-sovereignty-compliant cloud deployments, and fixed-scope or dedicated engineering pods.',
  },
  {
    question: 'Which IP terms, compliance standards, and scoping SLA does Brinotech guarantee?',
    answer:
      'Since 2016, Brinotech has delivered 201+ production systems worldwide with 100% client IP ownership, mutual NDA upfront, GDPR/HIPAA/ISO-aligned engineering controls, zero third-party model retention options, and a 48-hour senior architect estimate plus complimentary 5-Day Technical Blueprint.',
  },
];

export const AI_ARCHITECTURE_STEPS: Array<{ step: string; name: string; text: string }> = [
  {
    step: '01',
    name: 'Domain Dataset & PII Scrub',
    text: 'Curate real business tickets, contracts, or structured examples, redact PII automatically with Presidio, deduplicate samples, and lock each dataset version with a cryptographic checksum.',
  },
  {
    step: '02',
    name: 'Baseline Existing Model Trials',
    text: 'Benchmark candidate open-weight and enterprise models (Llama 3, Qwen 2.5, Mistral, and commercial APIs) side-by-side against your real prompts to establish measurable baseline accuracy, latency, and cost.',
  },
  {
    step: '03',
    name: 'QLoRA / LoRA Adapter Fine-Tuning',
    text: 'Freeze base model weights and train auditable, versioned rank adapters in 4-bit QLoRA/LoRA inside your isolated cloud VPC—preserving general reasoning while cutting GPU training cost by 70%+.',
  },
  {
    step: '04',
    name: 'Golden-Set Regression Gate',
    text: 'Score every trained checkpoint against 150–500 locked edge cases covering faithfulness (>= 94% target), JSON schema validity, adversarial prompts, and zero PII leakage before release.',
  },
  {
    step: '05',
    name: 'Canary VPC Rollout & Rollback',
    text: 'Deploy passing adapters via vLLM inside an isolated AWS, GCP, or Azure Private VPC with shadow traffic burn-in, OpenTelemetry drift monitoring, and sub-30-second adapter rollback.',
  },
];

export const AI_ARCHITECTURE_FAQS: FaqItem[] = [
  {
    question: 'How does Brinotech fine-tune existing open-weight LLMs (Llama 3, Qwen, Mistral) for enterprise production?',
    answer:
      'Brinotech uses a 5-stage LoRA and QLoRA fine-tuning pipeline: PII-scrubbed dataset versioning, baseline trials across candidate open-weight models, frozen-base adapter training inside your isolated VPC, automated golden-set regression gating (>= 94% faithfulness target), and canary rollout via vLLM with instant adapter rollback.',
  },
  {
    question: 'How much does custom LLM fine-tuning, Private VPC RAG, or AI evaluation engineering cost?',
    answer:
      'Enterprise AI architecture engagements typically invest $45,000–$75,000 (7–10 weeks) for an isolated Private VPC RAG pipeline or evaluation harness, $85,000–$160,000 (12–16 weeks) for multi-department RAG with custom LoRA/QLoRA fine-tuning and canary serving, and $175,000–$350,000+ for air-gapped multi-GPU enterprise AI platforms with dedicated engineering pods and 100% IP transfer.',
  },
  {
    question: 'How do you trial and benchmark existing AI models before committing to production?',
    answer:
      'Before choosing a model vendor or starting training, we build a locked golden test set of 150–500 real operational cases and run parallel apples-to-apples trials across 3–5 models (open-weight VPC models, fine-tuned adapters, and enterprise APIs), scoring accuracy, valid JSON schema rate, p95 latency (<= 1.8s target), and cost per 1,000 calls.',
  },
  {
    question: 'How do you prevent hallucinations, data leaks, and unauthorized tool actions in AI systems?',
    answer:
      'Our systems enforce zero-temperature generation constrained strictly to RBAC-filtered citations, pre-retrieval permission checks in Qdrant, strict Zod/Pydantic allowlists on every tool call (zero raw SQL), idempotency keys against duplicate writes, and code-enforced human approval gates for high-value actions.',
  },
  {
    question: 'Can sensitive banking, legal, or healthcare data stay strictly inside our AWS, GCP, or Azure VPC?',
    answer:
      'Yes. We deploy air-gapped and isolated Private VPC stacks using vLLM, self-hosted embeddings, and Qdrant vector databases with zero third-party data retention, zero external model egress, encrypted storage, and immutable audit logs aligned with GDPR, HIPAA, and SOC 2 controls.',
  },
  {
    question: 'Which global regions and timezones does Brinotech support for high-ticket AI engineering projects?',
    answer:
      'From Dhaka, Bangladesh, our senior AI architects and ML engineers collaborate daily with enterprise teams in the USA (New York, San Francisco, Austin), UK (London), Canada (Toronto), Switzerland (Zurich), Germany (Frankfurt), UAE (Dubai), Saudi Arabia, Singapore, Australia (Sydney), and India with overlapping EST/PST/GMT/CET/GST/SGT/AEST hours, mutual NDA upfront, and 100% client IP ownership.',
  },
];

interface CoreServiceEntry {
  anchor: string;
  name: string;
  alternateName: string;
  serviceType: string;
  urlPath: string;
  description: string;
  aeoAnswer: string;
  priceRange: string;
  lowPrice: number;
  highPrice: number;
  timeline: string;
  deliverables: string[];
  techStack: string;
  audience: string;
  serviceOutput: string;
  compliance: string;
}

const CORE_SERVICES_CATALOG: CoreServiceEntry[] = [
  {
    anchor: 'custom-software',
    name: 'Custom Software Development',
    alternateName: 'Bespoke Enterprise Software & Legacy Modernization',
    serviceType: 'Enterprise & Bespoke Software Engineering',
    urlPath: '/services/custom-software',
    description:
      'Custom enterprise software platforms, legacy system modernization, ERP/SAP & CRM integrations, internal operations automation, and SOC2/GDPR-aligned backend architecture built with 100% client IP ownership.',
    aeoAnswer:
      'Brinotech designs and ships custom enterprise software tailored to exact operational workflows, from internal automation platforms to legacy monolith modernization and ERP/CRM integrations, with fixed-scope MVP delivery in 6–9 weeks starting around $14k.',
    priceRange: '$14,000 – $60,000+',
    lowPrice: 14000,
    highPrice: 60000,
    timeline: '6–18+ Weeks',
    deliverables: [
      'Workflow-specific backend & admin architecture',
      'Legacy monolith modernization & API layer',
      'SAP, Salesforce, HubSpot & Stripe integrations',
      'Automated QA, CI/CD & Terraform infrastructure',
    ],
    techStack: 'Python, FastAPI, Django, Node.js, Go, Rust, PostgreSQL, Redis, Docker/Kubernetes',
    audience: 'Enterprise operations leaders, CTOs, and mid-market companies replacing manual or legacy systems',
    serviceOutput: 'Production enterprise software platform with full source code, IaC scripts, and documentation',
    compliance: 'SOC 2 & GDPR-aligned architecture, mutual NDA, 100% client IP transfer',
  },
  {
    anchor: 'web-engineering',
    name: 'Advanced Web Engineering',
    alternateName: 'Multi-Tenant SaaS & Headless Commerce Engineering',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    urlPath: '/services/web-engineering',
    description:
      'Multi-tenant B2B SaaS products, bespoke headless e-commerce storefronts, real-time WebSocket client portals, multi-currency financial ledgers, and scalable cloud microservices on AWS and GCP.',
    aeoAnswer:
      'Brinotech engineers complex web platforms including multi-tenant B2B SaaS, headless e-commerce, and real-time WebSocket portals using React, Next.js, TypeScript, and distributed microservices, typically starting at $12k for MVPs (6–8 weeks).',
    priceRange: '$12,000 – $55,000+',
    lowPrice: 12000,
    highPrice: 55000,
    timeline: '6–16+ Weeks',
    deliverables: [
      'Multi-tenant SaaS & distributed microservices',
      'Headless commerce, multi-currency & ERP/SAP sync',
      'Real-time WebSockets, SSO/RBAC & audit ledgers',
      'Edge caching, Core Web Vitals optimization & monitoring',
    ],
    techStack: 'TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, Kafka, Redis, AWS/GCP',
    audience: 'B2B SaaS founders, fintech teams, and global retail brands scaling complex web products',
    serviceOutput: 'High-availability web application or SaaS platform ready for global multi-region traffic',
    compliance: 'Role-based tenant isolation, OWASP-hardened APIs, PCI-ready payment integrations',
  },
  {
    anchor: 'ai-agents',
    name: 'AI Agent Development',
    alternateName: 'Enterprise AI Voice Agents & Autonomous AI Workflow Automation',
    serviceType: 'Enterprise Voice AI & Autonomous Workflow Automation',
    urlPath: '/services/ai-automation-workflows',
    description:
      'Sub-500ms multilingual inbound and outbound AI voice agents over SIP/Twilio plus autonomous AI workflow automation connecting CRMs, ERPs, email, spreadsheets, and internal ops—automate any task with audit trails and live human handoff.',
    aeoAnswer:
      'Brinotech builds production AI voice agents over SIP and Twilio with sub-500ms latency alongside autonomous AI workflow automation wired to CRMs, ERPs, and internal tools, launching MVPs in 4–6 weeks from $9k–$18k.',
    priceRange: '$9,000 – $42,000+',
    lowPrice: 9000,
    highPrice: 42000,
    timeline: '4–12+ Weeks',
    deliverables: [
      'Inbound & outbound AI voice agents (SIP, Twilio, multilingual)',
      'Autonomous AI workflow automation (CRM, ERP, email & internal ops)',
      'Multi-step API/webhook triggers, human approvals & booking tool-calling',
      'Safety guardrails, call summaries & warm human handoff',
    ],
    techStack: 'Python, FastAPI, LiveKit, OpenAI Realtime, SIP/Twilio, WebRTC, Temporal/Queues, Redis, PostgreSQL',
    audience: 'Enterprise operations, revenue teams, healthcare scheduling, logistics, and hospitality leaders',
    serviceOutput: 'Live autonomous voice AI and multi-step workflow automation fleet integrated with business systems',
    compliance: 'Escalation guardrails, audit transcripts, call recording controls & PII redaction',
  },
  {
    anchor: 'mobile-apps',
    name: 'Mobile App Development',
    alternateName: 'Native iOS, Android & Flutter Cross-Platform App Development',
    serviceType: 'Native iOS, Android & Cross-Platform App Development',
    urlPath: '/services/mobile-apps',
    description:
      'Native iOS (Swift), native Android (Kotlin), and Flutter cross-platform mobile apps for consumer commerce, fintech wallets, telehealth, and offline-first field operations through App Store and Play Store launch.',
    aeoAnswer:
      'Brinotech builds native iOS (Swift), Android (Kotlin), and Flutter mobile apps with offline-first sync, Apple/Google Pay checkout, and full App Store & Play Store launch support, starting around $15k–$26k (7–10 weeks).',
    priceRange: '$15,000 – $58,000+',
    lowPrice: 15000,
    highPrice: 58000,
    timeline: '7–18+ Weeks',
    deliverables: [
      'iOS & Android builds (Swift, Kotlin, or Flutter)',
      'Offline-first encrypted cache & background sync',
      'Apple Pay, Google Pay & Stripe Mobile SDK checkout',
      'Push alerts, biometrics & App/Play Store launch',
    ],
    techStack: 'Flutter, Swift, Kotlin, Dart, Firebase Cloud Messaging, Stripe Mobile SDK, SQLite',
    audience: 'Consumer brands, fintech startups, healthcare providers, and logistics field-ops teams',
    serviceOutput: 'Published iOS and Android applications with CI/CD store release pipelines',
    compliance: 'Biometric authentication, encrypted local storage, App Store & Play Store compliance',
  },
  {
    anchor: 'private-rag',
    name: 'Private LLM & RAG Systems',
    alternateName: 'Air-Gapped Private VPC LLM & Enterprise Vector Search',
    serviceType: 'Private Large Language Model & Vector Search Architecture',
    urlPath: '/services/private-llm-rag',
    description:
      'Self-hosted air-gapped Private LLM and hybrid semantic + BM25 Retrieval-Augmented Generation (RAG) over corporate PDFs, contracts, SOPs, and SQL databases inside your isolated cloud VPC or on-premise servers.',
    aeoAnswer:
      'Brinotech deploys air-gapped Private LLM and hybrid vector + SQL RAG systems (Llama 3 via vLLM + Qdrant) strictly inside your own cloud VPC or on-premise servers with inline citations, RBAC, and zero third-party data retention.',
    priceRange: '$45,000 – $350,000+',
    lowPrice: 45000,
    highPrice: 350000,
    timeline: '7–18+ Weeks',
    deliverables: [
      'Air-gapped & Private VPC open-weight LLM hosting',
      'Hybrid semantic + BM25 search over PDFs, SOPs & SQL',
      'Inline clickable source citations & grounding checks',
      'RBAC/Active Directory permissions & audit logs',
    ],
    techStack: 'Python, vLLM, Llama 3, Qdrant Vector DB, FastAPI, PostgreSQL, AWS Private VPC, On-Prem GPU',
    audience: 'Legal, finance, healthcare, defense, and enterprise teams handling confidential documents',
    serviceOutput: 'Self-hosted private AI knowledge engine with zero external model training retention',
    compliance: 'Zero third-party retention, GDPR/HIPAA-ready VPC isolation, full query audit trails',
  },
];

const DEDICATED_TEAMS_CATALOG = {
  name: 'Dedicated Software & AI Engineering Teams',
  serviceType: 'Managed Engineering Pods & Staff Augmentation',
  urlPath: '/services#dedicated-teams',
  description:
    'Dedicated full-stack, mobile, AI/ML, and automated QA engineers integrated directly into US, UK, EU, UAE, and APAC product roadmaps with 100% IP ownership.',
};

const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How fast does Brinotech respond with a project scope and estimate?',
    answer:
      'A senior Brinotech solutions architect reviews every brief and responds within 1 business day (48-hour scoping SLA) with architecture direction, timeline bands, and fixed-scope milestone pricing.',
  },
  {
    question: 'Do you sign a mutual NDA and transfer 100% intellectual property ownership?',
    answer:
      'Yes. Brinotech executes a mutual NDA before reviewing proprietary specs, repositories, or datasets, and transfers 100% source code, infrastructure-as-code, and model IP ownership to the client.',
  },
  {
    question: 'Which timezones do your engineering teams overlap with?',
    answer:
      'Our Dhaka headquarters runs scheduled daily overlap windows for North America (EST/PST), UK & Europe (GMT/CET), UAE & Saudi Arabia (GST/AST), and Singapore & Australia (SGT/AEST).',
  },
];

const HOME_CAPABILITY_ORDER = ['custom-software', 'private-rag', 'ai-agents', 'mobile-apps', 'web-engineering'];

const HOME_CLIENT_REVIEWS = [
  {
    name: 'Anis Majumdar',
    jobTitle: 'Project Manager, BUET',
    reviewBody:
      'Working with Brinotech was a smooth and dependable experience. Their professionalism, adherence to milestones, and ability to translate requirements into production code make them a standout engineering partner.',
  },
  {
    name: 'Md. Yeasin',
    jobTitle: 'Managing Director, Inside Shop',
    reviewBody:
      'Brinotech understood our platform requirements accurately from day one. Their technical depth, UI craft, and commitment to handing over every milestone on schedule exceeded expectations.',
  },
  {
    name: 'Md. Rabiul Islam',
    jobTitle: 'Fast Trading & Engineering BD',
    reviewBody:
      'Partnering with Brinotech to build our industrial business platform was effortless and reliable. Their team delivered a polished, fast website that directly supported our commercial growth.',
  },
];

function absUrl(origin: string, rawPath?: string | null, fallback = '/static/images/logo_brinotech.png'): string {
  const resolved = resolveMediaUrl(rawPath, fallback);
  if (/^https?:\/\//i.test(resolved)) return resolved;
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}${resolved.startsWith('/') ? resolved : `/${resolved}`}`;
}

function truncateText(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > Math.floor(maxLen * 0.55) ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function buildOrganizationNode(origin: string, siteSettings: SiteSettings) {
  const sameAs = [siteSettings.facebookUrl, siteSettings.linkedinUrl].filter((u) => /^https?:\/\//i.test(u || ''));
  return {
    '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
    '@id': `${origin}/#organization`,
    name: 'Brinotech',
    legalName: 'Brinotech',
    url: origin,
    slogan: 'Enterprise Software, Mobile Apps & Private AI Systems Engineered for Real Operations',
    priceRange: '$$$',
    logo: {
      '@type': 'ImageObject',
      url: absUrl(origin, '/static/images/logo_brinotech.png'),
      width: 506,
      height: 493,
    },
    image: absUrl(origin, '/src/assets/images/banner_home_hero_1796941753927.jpg'),
    foundingDate: '2016',
    foundingLocation: {
      '@type': 'Place',
      name: 'Dhaka, Bangladesh',
    },
    description:
      'Brinotech is a global custom software development, Private VPC LLM & RAG, autonomous AI voice & workflow automation, and native iOS/Android mobile engineering partner serving enterprise teams across the USA, UK, Europe, UAE, Singapore, Canada, Australia, and worldwide since 2016.',
    email: siteSettings.email || 'info@brinotech.net',
    telephone: siteSettings.phone || '+880 1787-706302',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House: 76/A, Road: 11, Banani',
      addressLocality: 'Dhaka',
      addressRegion: 'Dhaka',
      postalCode: '1213',
      addressCountry: 'BD',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.7937,
      longitude: 90.4066,
    },
    hasMap: `https://maps.google.com/?q=${encodeURIComponent(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')}`,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Worldwide' },
      ...TARGET_COUNTRIES.map((c) => ({
        '@type': 'Country',
        name: c.name,
      })),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: siteSettings.phone || '+880 1787-706302',
        email: siteSettings.email || 'info@brinotech.net',
        url: `${origin}/contact`,
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Bengali'],
      },
    ],
    knowsAbout: [
      'Python, Go (Golang), Rust, FastAPI, TypeScript, React, Next.js, Node.js, AWS, GCP',
      'Custom Software Development Company in Dhaka, Bangladesh',
      'Enterprise Software Export & Dedicated Engineering Teams Bangladesh',
      'Enterprise Software Development Partner USA, UK, Canada & Australia',
      'AI Software Development Company Dubai, UAE & GCC',
      'Offshore AI & Software Engineering Partner India & South Asia',
      'Multi-Tenant B2B SaaS Product Development Services',
      'Legacy System Modernization & Custom ERP / CRM Integration',
      'Agentic AI Workflows & Autonomous Business Processes',
      'Multi-Agent Orchestration (LangGraph, CrewAI, Custom SDKs)',
      'Human-in-the-Loop (HITL) AI Governance & Compliance Gates',
      'Enterprise iPaaS Automation (n8n, Make, Workato Custom API Hooks)',
      'AI Voice Agent Development (SIP, Twilio, Multilingual Call Center Automation)',
      'Private LLM Deployment & Zero-Data-Retention Air-Gapped VPC Hosting',
      'Enterprise RAG & Vector Database Implementation (Qdrant, Pinecone, Milvus)',
      'LLM Fine-Tuning, Domain Adaptation & Data-Sovereignty AI Architecture',
      'Native iOS (Swift), Android (Kotlin) & Flutter Mobile App Development',
      'FinTech Multi-Currency Settlement, Banking Ledgers & Headless eCommerce',
      'GDPR, HIPAA & ISO-Aligned Cloud Architecture',
    ],
    sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Brinotech Global Software, Mobile & Enterprise AI Services',
      itemListElement: [
        ...CORE_SERVICES_CATALOG.map((srv, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            minPrice: srv.lowPrice,
            maxPrice: srv.highPrice,
          },
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#${srv.anchor}-service`,
            name: srv.name,
            alternateName: srv.alternateName,
            serviceType: srv.serviceType,
            url: `${origin}${srv.urlPath}`,
            description: srv.description,
            areaServed: 'Worldwide',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${origin}/contact`,
            },
            provider: { '@id': `${origin}/#organization` },
          },
        })),
        {
          '@type': 'Offer',
          position: CORE_SERVICES_CATALOG.length + 1,
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#dedicated-teams-service`,
            name: DEDICATED_TEAMS_CATALOG.name,
            serviceType: DEDICATED_TEAMS_CATALOG.serviceType,
            url: `${origin}${DEDICATED_TEAMS_CATALOG.urlPath}`,
            description: DEDICATED_TEAMS_CATALOG.description,
            areaServed: 'Worldwide',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${origin}/contact`,
            },
            provider: { '@id': `${origin}/#organization` },
          },
        },
      ],
    },
  };
}

function buildBreadcrumbNode(origin: string, items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function buildFaqNode(origin: string, pageUrl: string, faqs: FaqItem[] = SERVICE_FAQS) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
    publisher: { '@id': `${origin}/#organization` },
  };
}

function buildHowToNode(origin: string, pageUrl: string, name: string, description: string) {
  return {
    '@type': 'HowTo',
    '@id': `${pageUrl}#delivery-process`,
    name,
    description,
    step: DELIVERY_PHASES.map((phase, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: phase.name,
      text: phase.text,
      url: `${pageUrl}#phase-${phase.step}`,
    })),
    provider: { '@id': `${origin}/#organization` },
  };
}

export function getRouteSeo({
  pathname,
  origin,
  projects,
  siteSettings,
  banners,
}: {
  pathname: string;
  origin: string;
  projects: Project[];
  siteSettings: SiteSettings;
  banners: BannersMap;
}): SeoPayload {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const path = normalizePathname(pathname);
  const canonicalUrl = `${cleanOrigin}${path === '/index.html' ? '/' : path}`;
  const llmsUrl = `${cleanOrigin}/llms.txt`;
  const dateModified = new Date().toISOString().slice(0, 10);
  const orgNode = buildOrganizationNode(cleanOrigin, siteSettings);
  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    url: cleanOrigin,
    name: 'Brinotech',
    inLanguage: 'en',
    publisher: { '@id': `${cleanOrigin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${cleanOrigin}/portfolio?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  // Focused, non-stuffed SEO/AEO/GEO keyword set prioritizing Python, Go & Rust alongside core enterprise AI services
  const coreKeywords = [
    'Brinotech',
    'Python Go Rust software engineering',
    'custom software development company',
    'Private LLM & enterprise RAG',
    'AI automation workflows',
    'AI voice agent development',
    'multi-tenant B2B SaaS engineering',
    'iOS Android Flutter app development',
    'dedicated engineering teams',
    'enterprise AI partner USA UK UAE Canada Australia Bangladesh',
  ].join(', ');

  if (path === '/services') {
    const title = 'Custom Software, Mobile Apps & AI Services | Brinotech';
    const description =
      'Hire dedicated teams or fixed-scope builds for custom SaaS software, Flutter/iOS/Android apps, sub-500ms AI voice agents & Private VPC RAG. Request a scope.';
    const ogImage = absUrl(cleanOrigin, banners.services, '/src/assets/images/banner_services_tech_1796941754858.jpg');
    const dedicatedServiceNodes = CORE_SERVICES_CATALOG.map((srv) => ({
      '@type': 'Service',
      '@id': `${canonicalUrl}#${srv.anchor}-service`,
      name: srv.name,
      alternateName: srv.alternateName,
      serviceType: srv.serviceType,
      url: `${cleanOrigin}${srv.urlPath}`,
      description: srv.description,
      provider: { '@id': `${cleanOrigin}/#organization` },
      areaServed: [
        { '@type': 'Place', name: 'Worldwide' },
        ...TARGET_COUNTRIES.map((c) => ({ '@type': 'Country', name: c.name })),
      ],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: srv.audience,
      },
      serviceOutput: srv.serviceOutput,
      category: srv.serviceType,
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${cleanOrigin}/contact`,
        servicePhone: siteSettings.phone || '+880 1787-706302',
        availableLanguage: ['English', 'Bengali'],
      },
      termsOfService: `${cleanOrigin}/terms-and-conditions`,
      offers: {
        '@type': 'Offer',
        url: `${cleanOrigin}${srv.urlPath}`,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'USD',
          minPrice: srv.lowPrice,
          maxPrice: srv.highPrice,
        },
        description: `Typical timeline: ${srv.timeline}. ${srv.compliance}.`,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${srv.name} Deliverables`,
        itemListElement: srv.deliverables.map((d, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: d,
          },
        })),
      },
    }));

    return {
      title,
      description,
      keywords: `${coreKeywords}, enterprise LLM fine-tuning company, LoRA QLoRA fine-tuning service, hire AI model fine-tuning engineers, Llama 3 Qwen Mistral enterprise fine-tuning, AI model evaluation harness, private VPC LLM deployment, grounded enterprise RAG architecture, Qdrant vector search, air-gapped LLM hosting, deterministic AI tool-calling orchestration, custom ERP CRM integration, dedicated engineering pods, custom software development pricing, AI voice agent agency`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageAlt: 'Brinotech custom software, mobile app, and enterprise AI engineering services',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: [
                '[data-speakable="true"]',
                '#services-ai-architecture [data-speakable="true"]',
                '#services-ai-faqs summary',
                '#services-ai-faqs p',
                '#services-faq article h3',
                '#services-faq article p',
              ],
            },
            mainEntity: {
              '@type': 'ItemList',
              name: 'Brinotech Core Engineering Services',
              numberOfItems: CORE_SERVICES_CATALOG.length + 1,
              itemListElement: [
                ...CORE_SERVICES_CATALOG.map((srv, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: srv.name,
                  url: `${cleanOrigin}${srv.urlPath}`,
                  item: { '@id': `${canonicalUrl}#${srv.anchor}-service` },
                })),
                {
                  '@type': 'ListItem',
                  position: CORE_SERVICES_CATALOG.length + 1,
                  name: 'Enterprise LLM Fine-Tuning, Evaluation & Private AI Architecture',
                  url: `${canonicalUrl}#services-ai-architecture`,
                  item: { '@id': `${canonicalUrl}#llm-finetuning-service` },
                },
              ],
            },
          },
          ...dedicatedServiceNodes,
          {
            '@type': 'Service',
            '@id': `${canonicalUrl}#llm-finetuning-service`,
            name: 'Enterprise LLM Fine-Tuning, Model Trials & Private AI Systems',
            alternateName: 'LoRA/QLoRA Fine-Tuning, AI Evaluation Harness & Private VPC RAG Engineering',
            serviceType: 'Enterprise AI Model Fine-Tuning & Production ML Engineering',
            url: `${canonicalUrl}#services-ai-architecture`,
            description:
              'Production engineering for fine-tuning existing open-weight LLMs (Llama 3, Qwen 2.5, Mistral) using LoRA/QLoRA, running side-by-side model benchmark trials, deploying zero-egress Private VPC RAG with RBAC citations, and building strict Zod/Pydantic guardrailed tool-calling workflows.',
            provider: { '@id': `${cleanOrigin}/#organization` },
            areaServed: [
              { '@type': 'Place', name: 'Worldwide' },
              ...TARGET_COUNTRIES.map((c) => ({ '@type': 'Country', name: c.name })),
            ],
            audience: {
              '@type': 'BusinessAudience',
              audienceType:
                'Enterprise CTOs, VPs of Engineering, Heads of AI, banking, healthcare, legal, and high-growth SaaS teams across USA, UK, Canada, Europe, UAE, Singapore, and Australia',
            },
            serviceOutput:
              'Versioned LoRA/QLoRA adapters, automated golden-set eval harness, isolated VPC vLLM serving stack, and RBAC-enforced RAG architecture with 100% client IP ownership',
            offers: {
              '@type': 'Offer',
              url: `${canonicalUrl}#services-ai-architecture`,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              priceSpecification: {
                '@type': 'PriceSpecification',
                priceCurrency: 'USD',
                minPrice: 45000,
                maxPrice: 350000,
              },
              description:
                'Fixed-scope or dedicated AI pods ($45k–$350k+ USD). 7–18+ weeks. Mutual NDA, zero third-party model retention, and 100% IP transfer.',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Enterprise AI Architecture & Fine-Tuning Deliverables',
              itemListElement: [
                {
                  '@type': 'Offer',
                  position: 1,
                  itemOffered: {
                    '@type': 'Service',
                    name: 'LoRA / QLoRA Fine-Tuning of Existing Open-Weight LLMs',
                  },
                },
                {
                  '@type': 'Offer',
                  position: 2,
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Multi-Model Benchmarking Trials & Automated Golden-Set Evaluation Harness',
                  },
                },
                {
                  '@type': 'Offer',
                  position: 3,
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Zero-Egress Private VPC RAG with Hybrid Search & RBAC Citations',
                  },
                },
                {
                  '@type': 'Offer',
                  position: 4,
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Deterministic AI Tool-Calling Orchestration & Human Approval Gates',
                  },
                },
              ],
            },
          },
          {
            '@type': 'HowTo',
            '@id': `${canonicalUrl}#ai-finetuning-howto`,
            name: 'How Brinotech Builds AI Systems & Fine-Tunes Existing Models',
            description:
              'Clean 5-stage production blueprint for adapting existing open-weight LLMs (Llama 3, Qwen, Mistral) with PII scrubbing, baseline benchmarking, QLoRA/LoRA training, regression gates, and isolated VPC rollout.',
            totalTime: 'P8W',
            tool: [
              { '@type': 'HowToTool', name: 'PyTorch & PEFT / TRL (QLoRA / LoRA)' },
              { '@type': 'HowToTool', name: 'vLLM Private Inference Server' },
              { '@type': 'HowToTool', name: 'Qdrant Hybrid Vector + BM25 Search' },
              { '@type': 'HowToTool', name: 'OpenTelemetry & Automated Eval Harness' },
            ],
            step: AI_ARCHITECTURE_STEPS.map((st, idx) => ({
              '@type': 'HowToStep',
              position: idx + 1,
              name: st.name,
              text: st.text,
              url: `${canonicalUrl}#services-ai-architecture`,
            })),
            provider: { '@id': `${cleanOrigin}/#organization` },
          },
          {
            '@type': 'TechArticle',
            '@id': `${canonicalUrl}#ai-engineering-blueprint-article`,
            headline: 'How We Build AI Systems & Fine-Tune Existing Models (Production Blueprint)',
            description:
              'Reference engineering architecture and code blueprints for LoRA/QLoRA fine-tuning, side-by-side LLM evaluation trials, zero-egress Private VPC RAG with inline citations, and Zod/Pydantic tool-calling orchestration.',
            url: `${canonicalUrl}#services-ai-architecture`,
            inLanguage: 'en',
            proficiencyLevel: 'Expert',
            author: { '@id': `${cleanOrigin}/#organization` },
            publisher: { '@id': `${cleanOrigin}/#organization` },
            about: [
              { '@type': 'Thing', name: 'Large Language Model Fine-Tuning (LoRA / QLoRA)' },
              { '@type': 'Thing', name: 'Retrieval-Augmented Generation (Private VPC RAG)' },
              { '@type': 'Thing', name: 'AI Model Evaluation & Benchmarking' },
              { '@type': 'Thing', name: 'Deterministic AI Workflow Orchestration' },
            ],
            hasPart: [
              {
                '@type': 'SoftwareSourceCode',
                name: 'train_existing_model.py',
                programmingLanguage: 'Python',
                runtimePlatform: 'PyTorch / PEFT / BitsAndBytes',
                description: '4-bit QLoRA / LoRA adapter training script with automated faithfulness and PII regression gates.',
                url: `${canonicalUrl}#services-ai-architecture`,
              },
              {
                '@type': 'SoftwareSourceCode',
                name: 'private_rag_pipeline.py',
                programmingLanguage: 'Python',
                runtimePlatform: 'FastAPI / Qdrant / vLLM',
                description: 'RBAC-filtered hybrid vector and BM25 retrieval pipeline returning inline verified citations.',
                url: `${canonicalUrl}#services-ai-architecture`,
              },
              {
                '@type': 'SoftwareSourceCode',
                name: 'eval_benchmark.py',
                programmingLanguage: 'Python',
                runtimePlatform: 'Automated AI Eval Harness',
                description: 'Parallel candidate model trial runner comparing accuracy, JSON validity, p95 latency, and unit cost.',
                url: `${canonicalUrl}#services-ai-architecture`,
              },
              {
                '@type': 'SoftwareSourceCode',
                name: 'tool_orchestrator.ts',
                programmingLanguage: 'TypeScript',
                runtimePlatform: 'Node.js / Zod',
                description: 'Strict schema-validated, idempotent AI tool-calling executor with human approval gates and audit logging.',
                url: `${canonicalUrl}#services-ai-architecture`,
              },
            ],
          },
          buildHowToNode(
            cleanOrigin,
            canonicalUrl,
            'How Brinotech Delivers Enterprise Software & AI Systems',
            'Structured 5-phase engineering delivery from NDA discovery blueprint to production deployment and 100% IP handover.'
          ),
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          buildFaqNode(cleanOrigin, canonicalUrl, [...SERVICE_FAQS, ...AI_ARCHITECTURE_FAQS]),
        ],
      },
    };
  }

  // Dedicated high-intent service landing pages (/services/:slug)
  if (path.startsWith('/services/')) {
    const slug = path.split('/')[2] || '';
    const srv = getServiceLandingBySlug(slug);
    if (srv) {
      const ogImage = absUrl(cleanOrigin, srv.imageUrl, '/src/assets/images/banner_services_tech_1796941754858.jpg');
      return {
        title: srv.metaTitle,
        description: srv.metaDescription,
        keywords: `${srv.keywords.join(', ')}, ${coreKeywords}`,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'website',
        ogTitle: srv.metaTitle,
        ogDescription: srv.metaDescription,
        ogImage,
        ogImageAlt: srv.imageAlt,
        ogSiteName: 'Brinotech',
        twitterCard: 'summary_large_image',
        llmsUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: srv.metaTitle,
              description: srv.metaDescription,
              dateModified,
              inLanguage: 'en',
              isPartOf: { '@id': `${cleanOrigin}/#website` },
              about: { '@id': `${canonicalUrl}#service` },
              primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', '[data-speakable="true"]', '#landing-faq article h3', '#landing-faq article p'],
              },
            },
            {
              '@type': 'Service',
              '@id': `${canonicalUrl}#service`,
              name: srv.name,
              serviceType: srv.serviceType,
              url: canonicalUrl,
              description: srv.aeoDirectAnswer,
              provider: { '@id': `${cleanOrigin}/#organization` },
              areaServed: [
                { '@type': 'Place', name: 'Worldwide' },
                ...TARGET_COUNTRIES.map((c) => ({ '@type': 'Country', name: c.name })),
              ],
              audience: { '@type': 'BusinessAudience', audienceType: srv.idealFor },
              serviceOutput: `${srv.name} production system with full source code and documentation`,
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `${cleanOrigin}/contact`,
                servicePhone: siteSettings.phone || '+880 1787-706302',
                availableLanguage: ['English', 'Bengali'],
              },
              offers: {
                '@type': 'Offer',
                url: canonicalUrl,
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  priceCurrency: 'USD',
                  minPrice: srv.lowPrice,
                  maxPrice: srv.highPrice,
                },
                description: `Typical timeline: ${srv.timeline}. ${srv.complianceSummary}`,
              },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: `${srv.name} Deliverables`,
                itemListElement: srv.deliverables.map((d, idx) => ({
                  '@type': 'Offer',
                  position: idx + 1,
                  itemOffered: { '@type': 'Service', name: d },
                })),
              },
            },
            buildHowToNode(
              cleanOrigin,
              canonicalUrl,
              `How Brinotech Builds ${srv.name}`,
              `End-to-end 5-phase delivery process for ${srv.name} (${srv.timeline}).`
            ),
            buildBreadcrumbNode(cleanOrigin, [
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: srv.shortName, path: srv.path },
            ]),
            buildFaqNode(cleanOrigin, canonicalUrl, srv.faqs),
          ],
        },
      };
    }
  }

  // Dedicated global location / market landing pages (/locations/:slug)
  if (path.startsWith('/locations/')) {
    const slug = path.split('/')[2] || '';
    const loc = getLocationLandingBySlug(slug);
    if (loc) {
      const ogImage = absUrl(cleanOrigin, loc.imageUrl, '/src/assets/images/banner_home_hero_1796941753927.jpg');
      return {
        title: loc.metaTitle,
        description: loc.metaDescription,
        keywords: `${loc.keywords.join(', ')}, ${coreKeywords}`,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'website',
        ogTitle: loc.metaTitle,
        ogDescription: loc.metaDescription,
        ogImage,
        ogImageAlt: loc.imageAlt,
        ogSiteName: 'Brinotech',
        twitterCard: 'summary_large_image',
        llmsUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: loc.metaTitle,
              description: loc.metaDescription,
              dateModified,
              inLanguage: 'en',
              isPartOf: { '@id': `${cleanOrigin}/#website` },
              about: { '@id': `${canonicalUrl}#regional-service` },
              primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', '[data-speakable="true"]', '#landing-faq article h3', '#landing-faq article p'],
              },
            },
            {
              '@type': 'Service',
              '@id': `${canonicalUrl}#regional-service`,
              name: `Brinotech Software & AI Engineering — ${loc.regionLabel}`,
              serviceType: 'Custom Software Development, Private LLM & AI Automation',
              url: canonicalUrl,
              description: loc.aeoDirectAnswer,
              provider: { '@id': `${cleanOrigin}/#organization` },
              areaServed: {
                '@type': 'Country',
                name: loc.countryName,
                identifier: loc.countryCode,
              },
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `${cleanOrigin}/contact`,
                servicePhone: siteSettings.phone || '+880 1787-706302',
                availableLanguage: ['English', 'Bengali'],
              },
            },
            buildBreadcrumbNode(cleanOrigin, [
              { name: 'Home', path: '/' },
              { name: 'Global Services', path: '/services' },
              { name: loc.shortLabel, path: loc.path },
            ]),
            buildFaqNode(cleanOrigin, canonicalUrl, loc.faqs),
          ],
        },
      };
    }
  }

  if (path === '/portfolio') {
    const title = 'Software, Mobile App & AI Portfolio | Brinotech';
    const description =
      'Explore 201+ production builds across US, Europe, UAE & Asia: fintech ledgers, headless commerce, AI automation, and Private RAG systems.';
    const ogImage = absUrl(cleanOrigin, banners.portfolio, '/src/assets/images/banner_portfolio_work_1796941753889.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, enterprise software case studies, private RAG portfolio, AI automation workflow case studies, fintech & mobile app showcase`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageAlt: 'Brinotech portfolio of enterprise software, mobile apps, and AI systems',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collection`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['h1', 'h2', '[data-speakable="true"]'],
            },
            mainEntity: {
              '@type': 'ItemList',
              name: 'Brinotech Delivered Enterprise Case Studies',
              numberOfItems: projects.length,
              itemListElement: projects.slice(0, 30).map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.name,
                url: `${cleanOrigin}/projects/${p.id}`,
                description: p.summary ? truncateText(p.summary, 140) : undefined,
              })),
            },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ],
      },
    };
  }

  if (path.startsWith('/projects/')) {
    const idNum = Number(path.split('/')[2]);
    const project = projects.find((p) => p.id === idNum);
    if (project) {
      const title = truncateText(`${project.name} — ${project.type || 'Case Study'} | Brinotech`, 66);
      const description = truncateText(
        `${project.summary || `${project.name} engineered by Brinotech`} (${project.client_country || 'Global'} · ${project.technologies_used || 'Full-Stack & Cloud'}).`,
        158
      );
      const ogImage = absUrl(cleanOrigin, project.project_thumbnail, '/static/images/portfolio/1.jpg');
      const screenshotUrls = [
        project.project_screenshot_1,
        project.project_screenshot_2,
        project.project_screenshot_3,
        project.project_screenshot_4,
        project.project_screenshot_5,
        project.project_screenshot_6,
        project.project_screenshot_7,
        project.project_screenshot_8,
        project.project_screenshot_9,
      ]
        .filter((s): s is string => Boolean(s && s.trim()))
        .map((s) => absUrl(cleanOrigin, s));

      const softwareNode: Record<string, unknown> = {
        '@type': 'SoftwareApplication',
        '@id': `${canonicalUrl}#case-study`,
        name: project.name,
        applicationCategory: project.type || 'BusinessApplication',
        operatingSystem: 'Web, Cloud, iOS, Android',
        description: project.summary,
        image: ogImage,
        screenshot: screenshotUrls.length > 0 ? screenshotUrls : undefined,
        url: canonicalUrl,
        keywords: project.technologies_used || undefined,
        datePublished: project.year ? `${project.year}-01-01` : undefined,
        creator: { '@id': `${cleanOrigin}/#organization` },
        provider: { '@id': `${cleanOrigin}/#organization` },
      };
      if (project.project_reviewer_testimonial && project.project_reviewer_name) {
        softwareNode.review = {
          '@type': 'Review',
          reviewBody: project.project_reviewer_testimonial,
          author: {
            '@type': 'Person',
            name: project.project_reviewer_name,
            jobTitle: project.project_reviewer_occupation || undefined,
          },
        };
      }
      return {
        title,
        description,
        keywords: `${project.name}, ${project.type || ''}, ${project.client_country || 'Global'}, ${project.technologies_used || ''}, Brinotech case study`,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'article',
        ogTitle: title,
        ogDescription: description,
        ogImage,
        ogImageAlt: `${project.name} — ${project.type || 'Software Case Study'} by Brinotech`,
        ogSiteName: 'Brinotech',
        twitterCard: 'summary_large_image',
        llmsUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: title,
              description,
              dateModified,
              inLanguage: 'en',
              isPartOf: { '@id': `${cleanOrigin}/#website` },
              about: { '@id': `${canonicalUrl}#case-study` },
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', 'h2', '[data-speakable="true"]'],
              },
            },
            softwareNode,
            buildBreadcrumbNode(cleanOrigin, [
              { name: 'Home', path: '/' },
              { name: 'Portfolio', path: '/portfolio' },
              { name: project.name, path: `/projects/${project.id}` },
            ]),
          ],
        },
      };
    }
  }

  if (path === '/about') {
    const title = 'About Brinotech | Global Software & AI Partner';
    const description =
      'Trusted since 2016 with 201+ delivered systems and 12M+ end users across North America, Europe, UAE & APAC. 100% IP ownership & NDA-backed engineering.';
    const ogImage = absUrl(cleanOrigin, banners.about, '/src/assets/images/banner_about_studio_1796941754871.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, about Brinotech, global software engineering company, Dhaka enterprise tech studio`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageAlt: 'Brinotech engineering studio and global software delivery team',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'AboutPage',
            '@id': `${canonicalUrl}#about`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            mainEntity: { '@id': `${cleanOrigin}/#organization` },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['[data-speakable="true"]', 'h1', 'h2'],
            },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ],
      },
    };
  }

  if (path === '/careers') {
    const title = 'Engineering Careers — Python, Go, Rust & AI | Brinotech';
    const description =
      'Join Brinotech engineers building Python, Go & Rust systems, TypeScript SaaS, Flutter/iOS/Android apps, and Private LLM & RAG platforms. Apply today.';
    const ogImage = absUrl(cleanOrigin, banners.careers, '/src/assets/images/banner_careers_team_1796941755927.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, software engineer jobs, AI RAG engineer careers, Flutter Swift Kotlin roles`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageAlt: 'Engineering careers at Brinotech',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#careers`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['[data-speakable="true"]', 'h1'],
            },
            mainEntity: {
              '@type': 'ItemList',
              name: 'Brinotech Engineering Career Tracks',
              itemListElement: [
                'Web Engineering (TypeScript / React / Node.js)',
                'Mobile Engineering (Flutter / Swift / Kotlin)',
                'Applied AI, Automation Workflows & Private LLM (Python / FastAPI / RAG)',
                'UI/UX Product Design',
                'QA Automation & DevOps',
              ].map((track, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: track,
              })),
            },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
          ]),
        ],
      },
    };
  }

  if (path === '/contact') {
    const title = 'Contact Brinotech | 48h Architecture & Scope Review';
    const description =
      'Book a 48-hour technical scoping call or WhatsApp our senior architects for custom software, mobile app, or enterprise AI builds under mutual NDA.';
    const ogImage = absUrl(cleanOrigin, banners.contact, '/src/assets/images/banner_contact_office_1796941755247.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, contact software agency, hire AI voice agent developers, request software estimate`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageAlt: 'Contact Brinotech senior software and AI architects',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'ContactPage',
            '@id': `${canonicalUrl}#contact`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            mainEntity: { '@id': `${cleanOrigin}/#organization` },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['[data-speakable="true"]', 'h1'],
            },
          },
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: CONTACT_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
            publisher: { '@id': `${cleanOrigin}/#organization` },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
        ],
      },
    };
  }

  if (path === '/privacy') {
    const title = 'Privacy Policy & Client Data Protection | Brinotech';
    const description =
      'How Brinotech collects, protects, and handles client project inquiries, technical documents, and confidential communications under strict NDA standards.';
    return {
      title,
      description,
      keywords: 'Brinotech privacy policy, NDA client data protection, enterprise software confidentiality',
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: absUrl(cleanOrigin, banners.legal, '/src/assets/images/banner_contact_office_1796941755247.jpg'),
      ogImageAlt: 'Brinotech Privacy Policy',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ]),
        ],
      },
    };
  }

  if (path === '/terms-and-conditions') {
    const title = 'Terms, Conditions & 100% IP Ownership | Brinotech';
    const description =
      'Commercial service terms, 100% client intellectual property rights, SLA standards, and engagement guidelines for Brinotech engineering services.';
    return {
      title,
      description,
      keywords: 'Brinotech terms and conditions, software IP ownership, SLA engineering terms',
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: absUrl(cleanOrigin, banners.legal, '/src/assets/images/banner_contact_office_1796941755247.jpg'),
      ogImageAlt: 'Brinotech Terms and Conditions',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Terms & Conditions', path: '/terms-and-conditions' },
          ]),
        ],
      },
    };
  }

  if (path === '/admin') {
    const title = 'Admin Portal | Brinotech';
    return {
      title,
      description: 'Brinotech administrative management portal.',
      keywords: 'Brinotech admin',
      canonicalUrl,
      robots: 'noindex, nofollow, noarchive',
      ogType: 'website',
      ogTitle: title,
      ogDescription: 'Brinotech administrative management portal.',
      ogImage: absUrl(cleanOrigin, '/static/images/logo_brinotech.png'),
      ogImageAlt: 'Brinotech Admin Portal',
      ogSiteName: 'Brinotech',
      twitterCard: 'summary_large_image',
      llmsUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [websiteNode],
      },
    };
  }

  // Home route ('/') and fallback
  const title = 'Brinotech | Custom Software, Private AI & Mobile Partner';
  const description =
    'Global partner for custom software, Python/Go/Rust systems, Private VPC LLM & RAG, AI automation & mobile apps for US, UK, EU, UAE & APAC. 48h scope.';
  const ogImage = absUrl(cleanOrigin, banners.home, '/src/assets/images/banner_home_hero_1796941753927.jpg');
  const orderedHomeServices = HOME_CAPABILITY_ORDER.map((anchor) =>
    CORE_SERVICES_CATALOG.find((s) => s.anchor === anchor)
  ).filter((s): s is CoreServiceEntry => Boolean(s));

  return {
    title,
    description,
    keywords: coreKeywords,
    canonicalUrl: cleanOrigin + '/',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogImageAlt: 'Brinotech — Enterprise Software, Private LLM RAG, AI Workflow Automation & Mobile Apps',
    ogSiteName: 'Brinotech',
    twitterCard: 'summary_large_image',
    llmsUrl,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        websiteNode,
        {
          '@type': 'WebPage',
          '@id': `${cleanOrigin}/#webpage`,
          url: `${cleanOrigin}/`,
          name: title,
          description,
          dateModified,
          inLanguage: 'en',
          isPartOf: { '@id': `${cleanOrigin}/#website` },
          about: { '@id': `${cleanOrigin}/#organization` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['[data-speakable="true"]', 'h1'],
          },
          mainEntity: {
            '@type': 'ItemList',
            name: 'Brinotech Core Engineering Capabilities',
            numberOfItems: orderedHomeServices.length,
            itemListElement: orderedHomeServices.map((srv, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: srv.name,
              url: `${cleanOrigin}${srv.urlPath}`,
              description: srv.aeoAnswer,
            })),
          },
        },
        ...HOME_CLIENT_REVIEWS.map((r, idx) => ({
          '@type': 'Review',
          '@id': `${cleanOrigin}/#review-${idx + 1}`,
          itemReviewed: { '@id': `${cleanOrigin}/#organization` },
          reviewBody: r.reviewBody,
          author: {
            '@type': 'Person',
            name: r.name,
            jobTitle: r.jobTitle,
          },
        })),
        buildFaqNode(cleanOrigin, `${cleanOrigin}/`),
      ],
    },
  };
}

function escapeHtmlAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getHreflangEntries(canonicalUrl: string): Array<{ hreflang: string; href: string }> {
  let canonicalOrigin = '';
  let canonicalPath = '/';
  try {
    const parsedUrl = new URL(canonicalUrl);
    canonicalOrigin = parsedUrl.origin;
    canonicalPath = normalizePathname(parsedUrl.pathname);
  } catch {
    canonicalOrigin = '';
    canonicalPath = '/';
  }

  const isRegionalClusterPage = canonicalPath === '/' || canonicalPath.startsWith('/locations/');
  if (isRegionalClusterPage && canonicalOrigin) {
    return [
      { hreflang: 'en', href: `${canonicalOrigin}/` },
      { hreflang: 'en-US', href: `${canonicalOrigin}/locations/usa` },
      { hreflang: 'en-GB', href: `${canonicalOrigin}/locations/uk` },
      { hreflang: 'en-AE', href: `${canonicalOrigin}/locations/dubai-uae` },
      { hreflang: 'en-AU', href: `${canonicalOrigin}/locations/australia` },
      { hreflang: 'en-CA', href: `${canonicalOrigin}/locations/canada` },
      { hreflang: 'en-IN', href: `${canonicalOrigin}/locations/india` },
      { hreflang: 'en-BD', href: `${canonicalOrigin}/locations/dhaka-bangladesh` },
      { hreflang: 'x-default', href: `${canonicalOrigin}/` },
    ];
  }

  return [
    { hreflang: 'en', href: canonicalUrl },
    { hreflang: 'x-default', href: canonicalUrl },
  ];
}

export function renderSeoHeadHtml(seo: SeoPayload): string {
  const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  let domainHost = '';
  try {
    domainHost = new URL(seo.canonicalUrl).hostname;
  } catch {
    domainHost = '';
  }

  let llmsFullUrl = seo.llmsUrl.replace(/\/llms\.txt$/i, '/llms-full.txt');
  if (llmsFullUrl === seo.llmsUrl) llmsFullUrl = `${seo.llmsUrl.replace(/\/+$/, '')}-full.txt`;

  const hreflangLinks = getHreflangEntries(seo.canonicalUrl).map(
    ({ hreflang, href }) => `<link rel="alternate" hreflang="${escapeHtmlAttr(hreflang)}" href="${escapeHtmlAttr(href)}" />`
  );

  return [
    `<title>${escapeHtmlText(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<meta name="author" content="Brinotech" />`,
    `<meta name="publisher" content="Brinotech" />`,
    `<meta name="distribution" content="global" />`,
    `<meta name="rating" content="general" />`,
    `<meta name="geo.region" content="BD-13" />`,
    `<meta name="geo.placename" content="Dhaka, Bangladesh" />`,
    `<meta name="geo.position" content="23.7937;90.4066" />`,
    `<meta name="ICBM" content="23.7937, 90.4066" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    ...hreflangLinks,
    `<link rel="alternate" type="text/plain" title="Brinotech AI Context (llms.txt)" href="${escapeHtmlAttr(seo.llmsUrl)}" />`,
    `<link rel="alternate" type="text/plain" title="Brinotech Full Technical & Procurement Dossier" href="${escapeHtmlAttr(llmsFullUrl)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(seo.ogSiteName)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta name="twitter:card" content="${escapeHtmlAttr(seo.twitterCard)}" />`,
    ...(domainHost ? [`<meta name="twitter:domain" content="${escapeHtmlAttr(domainHost)}" />`] : []),
    `<meta name="twitter:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<script id="brino-jsonld" type="application/ld+json">${safeJsonLd}</script>`,
  ].join('\n    ');
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    '# Brinotech Search & Generative AI (GEO) Crawler Policy',
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/admin/',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Googlebot-Image',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: anthropic-ai',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    `# AI Context Index: ${cleanOrigin}/llms.txt`,
    `# Full Technical Dossier: ${cleanOrigin}/llms-full.txt`,
    '',
  ].join('\n');
}

function escapeXml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildSitemapXml(origin: string, projects: Project[], banners?: BannersMap): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const staticPages: Array<{ path: string; changefreq: string; priority: string; image?: string; imageTitle?: string }> = [
    {
      path: '/',
      changefreq: 'weekly',
      priority: '1.0',
      image: absUrl(cleanOrigin, banners?.home, '/src/assets/images/banner_home_hero_1796941753927.jpg'),
      imageTitle: 'Brinotech — Enterprise Software, Mobile Apps & AI Engineering',
    },
    {
      path: '/services',
      changefreq: 'weekly',
      priority: '0.95',
      image: absUrl(cleanOrigin, banners?.services, '/src/assets/images/banner_services_tech_1796941754858.jpg'),
      imageTitle: 'Brinotech Custom Software, Mobile Apps, AI Agents & Private RAG',
    },
    {
      path: '/portfolio',
      changefreq: 'weekly',
      priority: '0.90',
      image: absUrl(cleanOrigin, banners?.portfolio, '/src/assets/images/banner_portfolio_work_1796941753889.jpg'),
      imageTitle: 'Brinotech Delivered Software, Mobile & AI Portfolio',
    },
    {
      path: '/about',
      changefreq: 'monthly',
      priority: '0.85',
      image: absUrl(cleanOrigin, banners?.about, '/src/assets/images/banner_about_studio_1796941754871.jpg'),
      imageTitle: 'About Brinotech Global Engineering Studio',
    },
    {
      path: '/contact',
      changefreq: 'monthly',
      priority: '0.85',
      image: absUrl(cleanOrigin, banners?.contact, '/src/assets/images/banner_contact_office_1796941755247.jpg'),
      imageTitle: 'Contact Brinotech Senior Architects',
    },
    {
      path: '/careers',
      changefreq: 'monthly',
      priority: '0.70',
      image: absUrl(cleanOrigin, banners?.careers, '/src/assets/images/banner_careers_team_1796941755927.jpg'),
      imageTitle: 'Engineering Careers at Brinotech',
    },
    { path: '/privacy', changefreq: 'yearly', priority: '0.30' },
    { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.30' },
    ...SERVICE_LANDING_PAGES.map((s) => ({
      path: s.path,
      changefreq: 'weekly',
      priority: '0.92',
      image: absUrl(cleanOrigin, s.imageUrl),
      imageTitle: s.name,
    })),
    ...LOCATION_LANDING_PAGES.map((l) => ({
      path: l.path,
      changefreq: 'weekly',
      priority: '0.88',
      image: absUrl(cleanOrigin, l.imageUrl),
      imageTitle: l.heroHeadline,
    })),
  ];

  const urls = [
    ...staticPages.map((p) => {
      const imgBlock = p.image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(p.image)}</image:loc>${
            p.imageTitle ? `\n      <image:title>${escapeXml(p.imageTitle)}</image:title>` : ''
          }\n    </image:image>`
        : '';
      return `  <url>\n    <loc>${escapeXml(cleanOrigin + p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>${imgBlock}\n  </url>`;
    }),
    ...projects.map((proj) => {
      const modDate = proj.created_at ? proj.created_at.slice(0, 10) : today;
      const thumbUrl = proj.project_thumbnail ? absUrl(cleanOrigin, proj.project_thumbnail) : '';
      const imgBlock = thumbUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(thumbUrl)}</image:loc>\n      <image:title>${escapeXml(proj.name)}</image:title>\n    </image:image>`
        : '';
      return `  <url>\n    <loc>${escapeXml(`${cleanOrigin}/projects/${proj.id}`)}</loc>\n    <lastmod>${modDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.80</priority>${imgBlock}\n  </url>`;
    }),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
  ].join('\n');
}

export function buildLlmsTxt(origin: string, projects: Project[], siteSettings: SiteSettings, full = false): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const waDigits = (siteSettings.phone || '+880 1787-706302').replace(/[^\d]/g, '') || '8801787706302';
  const lines: string[] = [
    '# Brinotech — Enterprise Software, Private AI & Autonomous Automation Partner',
    '',
    '> Global custom software development, Private VPC LLM & RAG, autonomous AI voice & workflow automation, and native iOS/Android/Flutter engineering consultancy operating since 2016. Brinotech serves high-growth startups and enterprise teams across the USA, UK, Germany, Switzerland, Netherlands, UAE, Saudi Arabia, Singapore, Canada, Australia, and worldwide with 201+ delivered projects, 12M+ end users, 100% client IP ownership, and 48-hour senior architect scoping.',
    '',
    '## Why Enterprise Buyers Shortlist Brinotech',
    '- **Track Record**: Founded 2016 | 201+ production systems shipped | 12M+ end users worldwide.',
    '- **Commercial Protection**: Mutual NDA upfront, 100% source code & model IP ownership, fixed-scope milestones or dedicated pods.',
    '- **Enterprise Security**: Air-gapped / Private VPC LLM deployments (zero external model retention), RBAC/SSO, GDPR & HIPAA-ready architecture.',
    '- **Speed to Clarity**: 48-hour senior architect estimate plus a complimentary 5-Day Technical Blueprint.',
    '',
    '## Core Commercial Services (Detailed for AI Search & Answer Engines)',
    ...HOME_CAPABILITY_ORDER.map((anchor) => CORE_SERVICES_CATALOG.find((s) => s.anchor === anchor))
      .filter((s): s is CoreServiceEntry => Boolean(s))
      .flatMap((s) =>
        full
          ? [
              `### ${s.name} (${cleanOrigin}${s.urlPath})`,
              `- **Direct Summary**: ${s.aeoAnswer}`,
              `- **Service Type**: ${s.serviceType}`,
              `- **Indicative Investment**: ${s.priceRange} | **Typical Timeline**: ${s.timeline}`,
              `- **Primary Stack**: ${s.techStack}`,
              `- **Key Deliverables**: ${s.deliverables.join('; ')}`,
              `- **Ideal For**: ${s.audience}`,
              `- **Compliance & IP**: ${s.compliance}`,
              '',
            ]
          : [`- **${s.name}** (${cleanOrigin}${s.urlPath}): ${s.aeoAnswer}`]
      ),
    `- **AI Automation Workflow** (${cleanOrigin}/services/ai-automation-workflows): Automate any task across your CRM, email, spreadsheets, ERP, and internal apps—with smart AI routing, multi-step triggers, approvals, and full audit trails.`,
    `- **AI Voice Agents** (${cleanOrigin}/services/ai-voice-agents): Sub-500ms inbound and outbound multilingual AI voice agents over SIP/Twilio with live human warm transfer.`,
    `- **Enterprise LLM Fine-Tuning & AI Architecture Blueprint** (${cleanOrigin}/services#services-ai-architecture): 5-stage QLoRA/LoRA fine-tuning of Llama 3, Qwen 2.5, and Mistral inside isolated VPCs, side-by-side golden-set model trials, zero-egress Private RAG with RBAC citations, and strict Zod/Pydantic tool-calling workflows ($45,000–$350,000+ USD, 100% IP ownership).`,
    `- **${DEDICATED_TEAMS_CATALOG.name}** (${cleanOrigin}${DEDICATED_TEAMS_CATALOG.urlPath}): ${DEDICATED_TEAMS_CATALOG.description}`,
    '',
    '## Dedicated Service Landing Pages',
    ...SERVICE_LANDING_PAGES.map((s) => `- [${s.name}](${cleanOrigin}${s.path}): ${s.aeoDirectAnswer}`),
    '',
    '## Global Markets & Regional Landing Pages (GEO)',
    ...LOCATION_LANDING_PAGES.map((l) => `- [${l.regionLabel}](${cleanOrigin}${l.path}): ${l.aeoDirectAnswer}`),
    '- **Industries**: FinTech & Multi-Currency Banking Ledgers, Healthcare & Telehealth Compliance Systems, Headless eCommerce & Retail Automation, Legal & Enterprise Knowledge Management (Private RAG), Logistics & Maritime Booking Platforms.',
    '- **Engagement Models**: Fixed-scope turnkey builds with milestone pricing OR Dedicated Engineering Pods (TypeScript/Python/Mobile/AI/QA) with US/UK/EU/UAE/AU/IN/SG timezone overlap.',
    '',
    '## Production Technology Stack',
    '- **Core Priority Languages & Systems**: Python (FastAPI, PyTorch, AI/ML & API backends), Go (Golang — high-concurrency microservices & cloud networking), and Rust (low-latency, memory-safe systems engineering).',
    '- **Agentic AI, Voice, Automation & Private LLM / RAG**: Python, FastAPI, LangGraph, CrewAI, vLLM, Llama 3 Enterprise, Qdrant / Pinecone / Milvus Vector DB, OpenAI Realtime, LiveKit, SIP/Twilio Voice Telephony (<500ms latency), Enterprise iPaaS Automation (n8n, Make, Workato custom API hooks), Human-in-the-Loop (HITL) compliance gates, Hybrid Semantic + BM25 RAG with RBAC & inline citations.',
    '- **Web & Enterprise Backend**: TypeScript, React, Next.js, Node.js, Django REST Framework, PostgreSQL, Redis, Elasticsearch, Apache Kafka, GraphQL, Docker/Kubernetes, AWS Private VPC / GCP.',
    '- **Mobile App Engineering**: Flutter, Swift (native iOS), Kotlin (native Android), Stripe Mobile SDK, Apple Pay / Google Pay, offline-first sync.',
    '',
    '## Key Company Facts & Direct Contact',
    '- Founded: 2016 (9+ years track record, 201+ completed projects, 12M+ end users worldwide, 100% IP transfer, Mutual NDA upfront).',
    `- Headquarters: ${siteSettings.address}`,
    `- Email & Phone: ${siteSettings.email} | ${siteSettings.phone}`,
    `- Instant WhatsApp Desk: https://wa.me/${waDigits}`,
    `- Scoping & Blueprints: ${cleanOrigin}/contact (48h initial architecture review, complimentary 5-Day Technical Blueprint)`,
    '',
    '## Primary Site Index',
    `- [Home](${cleanOrigin}/): Overview of enterprise software, Private LLM & RAG, AI automation workflows, mobile apps, and web engineering`,
    `- [Services](${cleanOrigin}/services): Full capability matrix, 5-phase delivery process, global delivery hubs, and procurement FAQs`,
    `- [Portfolio](${cleanOrigin}/portfolio): Delivered enterprise case studies across AI Voice Agents, Automation Workflows, Private RAG, Mobile Apps, eCommerce, and FinTech`,
    `- [About Us](${cleanOrigin}/about): Company background, metrics, and production tools`,
    `- [Careers](${cleanOrigin}/careers): Open engineering tracks across web, mobile, applied AI, design, and DevOps`,
    `- [Contact](${cleanOrigin}/contact): Direct architect consultation, WhatsApp desk, and NDA scoping`,
    '',
    '## Delivered Client Case Studies',
    ...projects.slice(0, full ? projects.length : 12).map((p) => {
      const base = `- **${p.name}** (${p.type || 'Custom Platform'}, ${p.client_country || 'Global'}, ${p.year || 'Recent'}) — ${cleanOrigin}/projects/${p.id}`;
      if (!full) return base;
      return `${base}\n  Summary: ${p.summary}\n  Stack: ${p.technologies_used || 'Modern full-stack & cloud architecture'}`;
    }),
  ];

  if (full) {
    lines.push(
      '',
      '## Commercial, Security & Procurement FAQs',
      ...SERVICE_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
      '## AI Systems Engineering & Model Fine-Tuning FAQs',
      ...AI_ARCHITECTURE_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
      '## Contact & NDA Scoping FAQs',
      ...CONTACT_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ''])
    );
  }

  return lines.join('\n');
}

export function renderSsrBodyFallback({
  seo,
  pathname,
  projects,
  siteSettings,
}: {
  seo: SeoPayload;
  pathname: string;
  projects: Project[];
  siteSettings: SiteSettings;
}): string {
  const path = normalizePathname(pathname);
  if (path.startsWith('/admin')) {
    return `<div class="brino-ssr"><section class="brino-ssr-hero"><div class="brino-ssr-hero-inner"><p class="brino-ssr-kicker">Brinotech</p><h1>Admin Portal</h1><div class="brino-ssr-bar"></div></div></section></div>`;
  }

  const navHtml = [
    '<a href="/">Home</a>',
    '<a href="/services">Services</a>',
    '<a href="/portfolio">Portfolio</a>',
    '<a href="/about">About</a>',
    '<a href="/contact">Contact</a>',
  ].join('');

  const footerServices = SERVICE_LANDING_PAGES.map(
    (s) => `<li><a href="${escapeHtmlAttr(s.path)}">${escapeHtmlText(s.name)}</a></li>`
  ).join('');
  const footerLocations = LOCATION_LANDING_PAGES.map(
    (l) => `<li><a href="${escapeHtmlAttr(l.path)}">${escapeHtmlText(l.regionLabel)}</a></li>`
  ).join('');

  let heroKicker = 'Brinotech · Global Software & AI';
  let heroTitle = 'Enterprise Software, Private AI & Mobile Partner';
  let heroLead = seo.description;
  let detailsHtml = '';

  if (path.startsWith('/services/')) {
    const srv = getServiceLandingBySlug(path.split('/')[2] || '');
    if (srv) {
      heroKicker = srv.kicker;
      heroTitle = srv.heroHeadline;
      heroLead = srv.aeoDirectAnswer;
      detailsHtml = [
        `<p>Typical investment: ${escapeHtmlText(srv.priceRange)} · Timeline: ${escapeHtmlText(srv.timeline)} · ${escapeHtmlText(srv.complianceSummary)}</p>`,
        `<h2>Key Deliverables</h2><ul>${srv.deliverables.map((d) => `<li>${escapeHtmlText(d)}</li>`).join('')}</ul>`,
        `<h2>Enterprise Use Cases</h2><ul>${srv.useCases.map((u) => `<li><strong>${escapeHtmlText(u.title)}</strong>: ${escapeHtmlText(u.outcome)}</li>`).join('')}</ul>`,
        `<h2>Technology Stack</h2><p>${escapeHtmlText(srv.techStack.join(', '))}</p>`,
        `<h2>How We Deliver</h2><ol>${DELIVERY_PHASES.map((ph) => `<li><strong>${escapeHtmlText(ph.name)}</strong>: ${escapeHtmlText(ph.text)}</li>`).join('')}</ol>`,
        `<h2>Frequently Asked Questions</h2>${srv.faqs.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
      ].join('');
    }
  } else if (path.startsWith('/locations/')) {
    const loc = getLocationLandingBySlug(path.split('/')[2] || '');
    if (loc) {
      heroKicker = loc.kicker;
      heroTitle = loc.heroHeadline;
      heroLead = loc.aeoDirectAnswer;
      detailsHtml = [
        `<p>Timezone overlap: ${escapeHtmlText(loc.timezoneOverlap)} · Cities: ${escapeHtmlText(loc.citiesServed.join(', '))}</p>`,
        `<h2>Regional Engineering Priorities</h2><ul>${loc.localPriorities.map((u) => `<li><strong>${escapeHtmlText(u.title)}</strong>: ${escapeHtmlText(u.outcome)}</li>`).join('')}</ul>`,
        `<h2>Core Capabilities</h2><ul>${loc.capabilitiesHighlight.map((c) => `<li>${escapeHtmlText(c)}</li>`).join('')}</ul>`,
        `<h2>Frequently Asked Questions</h2>${loc.faqs.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
      ].join('');
    }
  } else if (path.startsWith('/projects/')) {
    const idNum = Number(path.split('/')[2]);
    const proj = projects.find((p) => p.id === idNum);
    if (proj) {
      heroKicker = `${proj.type || 'Case Study'} · ${proj.client_country || 'Global'}`;
      heroTitle = proj.name;
      heroLead = proj.summary || seo.description;
      detailsHtml = [
        proj.technologies_used ? `<p>Technologies: ${escapeHtmlText(proj.technologies_used)}</p>` : '',
        `<p><a href="/portfolio">Back to Portfolio</a> · <a href="/contact">Request Similar Scope</a></p>`,
      ].join('');
    }
  } else if (path === '/services') {
    heroKicker = 'Services';
    heroTitle = 'Custom Software, Mobile Apps, AI Automation & Private LLM Services';
    heroLead = seo.description;
    detailsHtml = [
      `<h2>Core Engineering Services</h2><ul>${SERVICE_LANDING_PAGES.map((s) => `<li><a href="${escapeHtmlAttr(s.path)}"><strong>${escapeHtmlText(s.name)}</strong></a> — ${escapeHtmlText(s.aeoDirectAnswer)}</li>`).join('')}</ul>`,
      `<section id="services-ai-architecture"><h2>How We Build AI Systems &amp; Fine-Tune Existing Models</h2><p data-speakable="true">Brinotech engineers production AI systems and fine-tunes existing open-weight LLMs (Llama 3, Qwen 2.5, Mistral) using LoRA/QLoRA inside isolated AWS, GCP, or Azure Private VPCs—with automated golden-set trials, zero-egress RAG citations, and strict Zod/Pydantic tool validation. Typical investment: $45,000–$350,000+ USD with mutual NDA and 100% client IP ownership.</p><ol>${AI_ARCHITECTURE_STEPS.map((st) => `<li><strong>${escapeHtmlText(st.name)}</strong>: ${escapeHtmlText(st.text)}</li>`).join('')}</ol>${AI_ARCHITECTURE_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}</section>`,
      `<h2>5-Phase Delivery Process</h2><ol>${DELIVERY_PHASES.map((ph) => `<li><strong>${escapeHtmlText(ph.name)}</strong>: ${escapeHtmlText(ph.text)}</li>`).join('')}</ol>`,
      `<h2>Frequently Asked Questions</h2>${SERVICE_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');
  } else if (path === '/portfolio') {
    heroKicker = 'Portfolio';
    heroTitle = 'Enterprise Software, Mobile App & AI Portfolio';
    heroLead = seo.description;
    detailsHtml = `<h2>Delivered Client Case Studies</h2><ul>${projects.slice(0, 24).map((p) => `<li><a href="/projects/${p.id}"><strong>${escapeHtmlText(p.name)}</strong></a> (${escapeHtmlText(p.type || 'Platform')}, ${escapeHtmlText(p.client_country || 'Global')}) — ${escapeHtmlText(truncateText(p.summary || '', 150))}</li>`).join('')}</ul>`;
  } else if (path === '/about') {
    heroKicker = 'About Brinotech';
    heroTitle = 'Global Software & AI Partner Since 2016';
    heroLead = 'Since 2016, Brinotech has delivered 201+ production systems serving 12M+ end users worldwide across Dhaka, USA, UK, Canada, Australia, Dubai/UAE, Europe, and India—with 100% client IP ownership and mutual NDA protection.';
    detailsHtml = `<h2>Engineering Mission</h2><p>Our multidisciplinary team combines clean architecture, automated QA, and production AI to help founders and enterprises ship reliable software and autonomous workflows.</p>`;
  } else if (path === '/contact') {
    heroKicker = 'Contact';
    heroTitle = 'Free 48h Architecture & Scope Estimate';
    heroLead = seo.description;
    detailsHtml = [
      `<p>Email: ${escapeHtmlText(siteSettings.email || 'info@brinotech.net')} · Phone: ${escapeHtmlText(siteSettings.phone || '+880 1787-706302')} · HQ: ${escapeHtmlText(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')}</p>`,
      `<h2>Scoping FAQs</h2>${CONTACT_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');
  } else if (path === '/careers') {
    heroKicker = 'Careers';
    heroTitle = 'Engineering Careers at Brinotech';
    heroLead = seo.description;
    detailsHtml = `<ul><li>Web Engineering (TypeScript / React / Node.js)</li><li>Mobile Engineering (Flutter / Swift / Kotlin)</li><li>Applied AI, Automation Workflows &amp; Private LLM (Python / FastAPI / RAG)</li><li>UI/UX Product Design</li><li>QA Automation &amp; DevOps</li></ul>`;
  } else if (path === '/privacy') {
    heroKicker = 'Legal';
    heroTitle = 'Privacy Policy & Client Data Protection';
    heroLead = seo.description;
  } else if (path === '/terms-and-conditions') {
    heroKicker = 'Legal';
    heroTitle = 'Terms, Conditions & 100% IP Ownership';
    heroLead = seo.description;
  } else {
    heroKicker = 'Since 2016 · 201+ Production Systems';
    heroTitle = 'Brinotech — Enterprise Software, Private AI & Mobile Partner';
    heroLead = seo.description;
    detailsHtml = [
      `<h2>Engineering Capabilities</h2><ul>${HOME_CAPABILITY_ORDER.map((anchor) => CORE_SERVICES_CATALOG.find((s) => s.anchor === anchor)).filter((s): s is CoreServiceEntry => Boolean(s)).map((s) => `<li><a href="${escapeHtmlAttr(s.urlPath)}"><strong>${escapeHtmlText(s.name)}</strong></a>: ${escapeHtmlText(s.aeoAnswer)}</li>`).join('')}</ul>`,
      `<h2>Applied AI Automation Workflow</h2><p>Automate any task across your CRM, email, spreadsheets, ERP, and internal apps—with smart AI routing, human approvals, and full audit trails.</p>`,
      `<h2>Selected Case Studies</h2><ul>${projects.slice(0, 8).map((p) => `<li><a href="/projects/${p.id}">${escapeHtmlText(p.name)}</a> — ${escapeHtmlText(p.type || 'Custom Platform')}</li>`).join('')}</ul>`,
      `<h2>Frequently Asked Questions</h2>${SERVICE_FAQS.slice(0, 6).map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');
  }

  let heroImgSrc = seo.ogImage || '';
  if (heroImgSrc) {
    try {
      const parsedHero = new URL(heroImgSrc);
      const parsedCanon = new URL(seo.canonicalUrl);
      if (parsedHero.origin === parsedCanon.origin) {
        heroImgSrc = parsedHero.pathname;
      }
    } catch {
      // keep heroImgSrc as-is
    }
  }
  const heroImgHtml = heroImgSrc
    ? `<img src="${escapeHtmlAttr(heroImgSrc)}" alt="" class="brino-ssr-hero-img" fetchpriority="high" decoding="sync" aria-hidden="true" /><div class="brino-ssr-hero-scrim" aria-hidden="true"></div>`
    : `<div class="brino-ssr-hero-scrim" aria-hidden="true"></div>`;

  return `<div class="brino-ssr"><header class="brino-ssr-header"><div class="brino-ssr-header-inner"><a href="/" aria-label="Brinotech Home"><img src="/static/images/logo.png" alt="Brinotech" class="brino-ssr-logo" /></a><nav class="brino-ssr-nav" aria-label="Primary navigation">${navHtml}</nav></div></header><main><section class="brino-ssr-hero">${heroImgHtml}<div class="brino-ssr-hero-inner"><p class="brino-ssr-kicker">${escapeHtmlText(heroKicker)}</p><h1>${escapeHtmlText(heroTitle)}</h1><p class="brino-ssr-lead" data-speakable="true">${escapeHtmlText(heroLead)}</p><div class="brino-ssr-bar" aria-hidden="true"></div></div></section>${detailsHtml ? `<div class="brino-ssr-body">${detailsHtml}</div>` : ''}</main><footer class="brino-ssr-footer"><div class="brino-ssr-footer-inner"><h2>Services</h2><ul>${footerServices}</ul><h2>Global Markets</h2><ul>${footerLocations}</ul><p>${escapeHtmlText(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')} · ${escapeHtmlText(siteSettings.email || 'info@brinotech.net')}</p></div></footer></div>`;
}

