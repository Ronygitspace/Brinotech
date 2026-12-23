export interface LandingFaq {
  question: string;
  answer: string;
}

export interface LandingUseCase {
  title: string;
  outcome: string;
}

export interface DeliveryPhase {
  step: string;
  name: string;
  text: string;
}

export const DELIVERY_PHASES: DeliveryPhase[] = [
  {
    step: '01',
    name: 'Architecture & Discovery Blueprint',
    text: 'Senior architects map workflows, security boundaries, data models, API integrations, and fixed-scope milestones within 5 business days under mutual NDA.',
  },
  {
    step: '02',
    name: 'System Design & UX Prototyping',
    text: 'Interactive wireframes, database schemas, prompt/evaluation harnesses (for AI), and infrastructure-as-code plans are validated before engineering sprints begin.',
  },
  {
    step: '03',
    name: 'Agile Engineering Sprints',
    text: 'Dedicated TypeScript, Python, mobile, and AI engineers ship weekly staging builds with live demos, transparent Jira tracking, and automated CI checks.',
  },
  {
    step: '04',
    name: 'Automated QA, Security & Load Testing',
    text: 'End-to-end tests, OWASP API hardening, latency benchmarking, AI grounding evaluations, and RBAC audits validate readiness prior to launch.',
  },
  {
    step: '05',
    name: 'Production Deployment & 100% IP Handover',
    text: 'Zero-downtime release to your cloud VPC or app stores, full documentation, observability dashboards, SLA support options, and 100% client source code ownership.',
  },
];

export interface ServiceLandingPageData {
  slug: string;
  path: string;
  anchor: string;
  kicker: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubtitle: string;
  aeoDirectAnswer: string;
  serviceType: string;
  priceRange: string;
  lowPrice: number;
  highPrice: number;
  timeline: string;
  idealFor: string;
  complianceSummary: string;
  deliverables: string[];
  techStack: string[];
  compliancePoints: string[];
  useCases: LandingUseCase[];
  faqs: LandingFaq[];
  keywords: string[];
  estimatePreset: string;
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  imageUrl: string;
  imageAlt: string;
  bannerKey: 'services' | 'home' | 'about' | 'contact';
  projectMatchKeywords: string[];
}

export interface LocationLandingPageData {
  slug: string;
  path: string;
  kicker: string;
  countryName: string;
  countryCode: string;
  regionLabel: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubtitle: string;
  aeoDirectAnswer: string;
  timezoneOverlap: string;
  complianceFocus: string;
  engagementModels: string;
  citiesServed: string[];
  localPriorities: LandingUseCase[];
  capabilitiesHighlight: string[];
  faqs: LandingFaq[];
  keywords: string[];
  estimatePreset: string;
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  bannerKey: 'services' | 'home' | 'about' | 'contact';
  imageUrl: string;
  imageAlt: string;
}

export const SERVICE_LANDING_PAGES: ServiceLandingPageData[] = [
  {
    slug: 'custom-software',
    path: '/services/custom-software',
    anchor: 'custom-software',
    kicker: 'Enterprise Engineering',
    name: 'Custom Software Development',
    shortName: 'Custom Software',
    metaTitle: 'Custom Software Development Services | Brinotech',
    metaDescription:
      'Bespoke enterprise software, legacy modernization & ERP/CRM integrations with 100% IP ownership. Fixed-scope MVPs in 6–9 weeks. Get a 48h estimate.',
    heroHeadline: 'Custom Software Built Around Your Operations',
    heroSubtitle:
      'Replace tangled spreadsheets and aging tools with clean software shaped around your staff, approvals, and daily data.',
    aeoDirectAnswer:
      'Brinotech builds custom business software—legacy upgrades, ERP/CRM integrations, and internal ops tools—with working MVPs shipping in 6–9 weeks from $14,000–$25,000 and full source-code ownership.',
    serviceType: 'Enterprise & Bespoke Software Engineering',
    priceRange: '$14,000 – $60,000+',
    lowPrice: 14000,
    highPrice: 60000,
    timeline: '6–18+ Weeks',
    idealFor: 'Operations leads, CTOs, and growing companies outgrowing spreadsheets or rigid off-the-shelf software.',
    complianceSummary: 'SOC 2 & GDPR-aligned setup, NDA signed upfront, full code ownership.',
    deliverables: [
      'Custom backend, clean SQL schema, and role-based admin screens',
      'Breaking up aging monoliths into modular REST or GraphQL APIs',
      'Two-way sync with SAP, Salesforce, HubSpot, Stripe, and internal tools',
      'Automated test suites, CI/CD deploys, and cloud infrastructure scripts',
    ],
    techStack: ['Python', 'Go (Golang)', 'Rust', 'FastAPI', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS / GCP'],
    compliancePoints: [
      'NDA signed before looking at your repositories or workflows',
      'Role-based access, SSO, and timestamped change logs',
      'Encrypted secrets and OWASP API security checks',
      'Full ownership of source code, database schemas, and cloud scripts',
    ],
    useCases: [
      {
        title: 'Replacing Aging Monoliths',
        outcome: 'Split slow legacy systems into clean services so teams ship updates weekly instead of once a quarter.',
      },
      {
        title: 'One Internal Operations Hub',
        outcome: 'Bring finance, inventory, dispatch, and approvals into a single screen with clear history.',
      },
      {
        title: 'ERP, CRM & Billing Sync',
        outcome: 'Stop copying numbers between SAP, Salesforce, HubSpot, and accounting ledgers by hand.',
      },
      {
        title: 'Regulated Industry Back-Offices',
        outcome: 'Healthcare, logistics, legal, and fintech tools structured around GDPR, HIPAA, and ISO rules.',
      },
    ],
    faqs: [
      {
        question: 'How much does custom software development cost with Brinotech?',
        answer:
          'Core operational MVPs typically range from $14,000–$25,000 (6–9 weeks), ERP/CRM-integrated growth platforms range from $28,000–$55,000 (12–16 weeks), and enterprise legacy modernization starts at $60,000+. Every quote is milestone-based with zero hidden licensing fees.',
      },
      {
        question: 'Can you integrate custom software with our existing ERP, SAP, or payment gateways?',
        answer:
          'Yes. Our senior engineers routinely integrate SAP, Salesforce, HubSpot, Stripe, multi-currency payment processors, FHIR healthcare APIs, and proprietary SQL databases without disrupting daily operations.',
      },
      {
        question: 'Who owns the source code and intellectual property?',
        answer:
          'You own 100% of the source code, database schemas, infrastructure scripts, documentation, and deployed artifacts upon milestone completion, backed by a signed mutual NDA and IP assignment clause.',
      },
    ],
    keywords: [
      'custom software development company',
      'enterprise software engineering services',
      'legacy system modernization agency',
      'bespoke ERP CRM integration',
      'custom software development Dhaka USA UK UAE',
    ],
    estimatePreset: 'Custom Software Development',
    relatedServiceSlugs: ['private-llm-rag', 'ai-automation-workflows', 'web-engineering'],
    relatedLocationSlugs: ['dhaka-bangladesh', 'usa', 'uk', 'dubai-uae'],
    imageUrl: '/src/assets/images/srv_custom_software_arch_1797974655747.jpg',
    imageAlt: 'Brinotech custom enterprise software development and legacy system modernization',
    bannerKey: 'services',
    projectMatchKeywords: ['erp', 'software', 'enterprise', 'trading', 'management', 'ledger', 'logistics'],
  },
  {
    slug: 'private-llm-rag',
    path: '/services/private-llm-rag',
    anchor: 'private-rag',
    kicker: 'Zero-Retention Enterprise AI',
    name: 'Private LLM & RAG Systems',
    shortName: 'Private LLM & RAG',
    metaTitle: 'Private LLM & Enterprise RAG Deployment | Brinotech',
    metaDescription:
      'Air-gapped Private VPC LLM hosting & hybrid vector + SQL RAG systems using Llama 3, vLLM & Qdrant. Zero external data retention. Request a blueprint.',
    heroHeadline: 'Private LLM & RAG Running Inside Your Own VPC',
    heroSubtitle:
      'Search contracts, SOPs, and internal SQL data with cited answers—without sending confidential files to outside model APIs.',
    aeoDirectAnswer:
      'Brinotech sets up private, self-hosted LLMs (such as Llama 3 via vLLM) paired with hybrid Qdrant search inside your own cloud VPC or on-premise servers, giving teams cited answers that respect existing document permissions.',
    serviceType: 'Private Large Language Model & Vector Search Architecture',
    priceRange: '$45,000 – $350,000+',
    lowPrice: 45000,
    highPrice: 350000,
    timeline: '7–18+ Weeks',
    idealFor: 'Legal, finance, healthcare, defense, and GCC/EU teams with strict confidentiality rules.',
    complianceSummary: 'No external model retention, VPC isolation, full query logs.',
    deliverables: [
      'Self-hosted open-weight models via vLLM (Llama 3, Qwen 2.5, Mistral)',
      'Hybrid semantic + keyword retrieval over PDFs, contracts, wikis, and SQL',
      'Inline page citations and evaluation tests to catch wrong answers',
      'Active Directory permission filters and query audit history',
    ],
    techStack: ['Python', 'Go (Golang)', 'Rust', 'vLLM', 'Llama 3', 'Qdrant', 'Pinecone', 'Milvus', 'FastAPI', 'PostgreSQL', 'LangGraph', 'AWS Private VPC'],
    compliancePoints: [
      'Zero prompts or documents sent to public training endpoints',
      'Data stays inside your chosen US, EU, UK, UAE, or on-prem hardware',
      'Document access mirrors your existing SSO / Active Directory groups',
      'Citation accuracy tests catch hallucinations before staff see them',
    ],
    useCases: [
      {
        title: 'Contract & Legal Review',
        outcome: 'Search thousands of MSAs, NDAs, and filings with exact clause citations while keeping files private.',
      },
      {
        title: 'Internal Knowledge Search',
        outcome: 'Let engineers and ops staff pull quick, permission-safe answers from SOPs, tickets, and databases.',
      },
      {
        title: 'Finance & Risk Research',
        outcome: 'Cross-check quarterly reports, ledgers, and internal policies without leaving your VPC.',
      },
      {
        title: 'Healthcare & GCC Sovereignty',
        outcome: 'Meet HIPAA, GDPR, and Middle East residency mandates on hardware you control.',
      },
    ],
    faqs: [
      {
        question: 'Can Brinotech deploy a Private LLM completely inside our AWS VPC or on-premise servers?',
        answer:
          'Yes. We deploy open-weight models via vLLM and vector databases like Qdrant or Milvus strictly inside your isolated cloud VPC or on-premise GPU cluster so sensitive documents never leave your network boundary.',
      },
      {
        question: 'How do you prevent hallucinations and enforce user permissions in Enterprise RAG?',
        answer:
          'We combine hybrid semantic + BM25 search, cross-encoder reranking, strict citation requirements, automated evaluation harnesses, and document-level RBAC synced with your SSO/Active Directory.',
      },
      {
        question: 'What is the typical investment and launch timeline for a Private RAG system?',
        answer:
          'A focused isolated VPC RAG deployment typically launches in 7–10 weeks ($45,000–$75,000), multi-department systems with SQL tool-calling, custom LoRA/QLoRA fine-tuning, and strict RBAC governance range from $85,000–$160,000 (12–16 weeks), and air-gapped enterprise GPU clusters start at $175,000+.',
      },
    ],
    keywords: [
      'private LLM deployment services',
      'enterprise RAG development company',
      'air-gapped VPC LLM hosting',
      'Qdrant vector database implementation',
      'zero data retention AI architecture',
    ],
    estimatePreset: 'Private LLM & RAG Systems',
    relatedServiceSlugs: ['ai-automation-workflows', 'ai-voice-agents', 'custom-software'],
    relatedLocationSlugs: ['uk', 'dubai-uae', 'usa', 'canada'],
    imageUrl: '/src/assets/images/srv_private_llm_datacenter_1797974656239.jpg',
    imageAlt: 'Enterprise boardroom deploying air-gapped Private LLM and RAG knowledge systems with Brinotech',
    bannerKey: 'services',
    projectMatchKeywords: ['rag', 'llm', 'private', 'ai', 'knowledge', 'legal', 'document', 'vector'],
  },
  {
    slug: 'ai-automation-workflows',
    path: '/services/ai-automation-workflows',
    anchor: 'ai-agents',
    kicker: 'Autonomous Operations',
    name: 'AI Automation Workflows',
    shortName: 'AI Automation',
    metaTitle: 'AI Automation Workflows & Agentic Ops | Brinotech',
    metaDescription:
      'Automate any task across CRM, ERP, email & internal apps with agentic AI workflows, LangGraph orchestration & HITL approvals. Book a 48h scope.',
    heroHeadline: 'AI Automation Workflows That Clear Manual Queues',
    heroSubtitle:
      'Link your CRM, ERP, inbox, and spreadsheets into dependable workflows with clear limits, human sign-off, and run logs.',
    aeoDirectAnswer:
      'Brinotech builds practical AI workflow automations across CRM, ERP, email, and spreadsheets using Python/FastAPI, LangGraph, and tools like n8n or Make—with human review on sensitive actions, starting from $9,000–$18,000.',
    serviceType: 'Autonomous AI Workflow Automation & Multi-Agent Orchestration',
    priceRange: '$9,000 – $38,000+',
    lowPrice: 9000,
    highPrice: 38000,
    timeline: '4–11+ Weeks',
    idealFor: 'COOs, RevOps, finance teams, and logistics firms drowning in repetitive back-office tasks.',
    complianceSummary: 'Human sign-off gates, retry queues, PII masking, and full run history.',
    deliverables: [
      'Multi-step workflows in LangGraph, CrewAI, Python, or TypeScript',
      'Direct links across CRM, ERP, email, invoices, and spreadsheets',
      'Pause-for-approval queues when dollar amounts or exceptions exceed limits',
      'Retry queues, failure alerts, and step-by-step run logs',
    ],
    techStack: ['Python', 'Go (Golang)', 'Rust', 'FastAPI', 'LangGraph', 'CrewAI', 'Temporal', 'n8n', 'Make', 'Redis', 'PostgreSQL'],
    compliancePoints: [
      'Plain code rules block risky financial or database changes automatically',
      'Zero-retention API configs or routing through your private model',
      'Every step leaves a searchable trace for audits and debugging',
      'Scoped API keys and role-based approval buttons',
    ],
    useCases: [
      {
        title: 'Lead-to-Quote Routing',
        outcome: 'Check inbound leads, enrich company details, draft quotes, and assign reps in under two minutes.',
      },
      {
        title: 'Invoice & PO Matching',
        outcome: 'Read supplier PDFs, verify line items against ERP purchase orders, and flag mismatches automatically.',
      },
      {
        title: 'Email & Ticket Triage',
        outcome: 'Sort incoming messages, update records cleanly, and notify the right owner with context.',
      },
      {
        title: 'Cross-System Syncing',
        outcome: 'Keep Slack, spreadsheets, SAP, HubSpot, Salesforce, and weekly reports aligned without manual exports.',
      },
    ],
    faqs: [
      {
        question: 'What kinds of tasks can Brinotech AI automation workflows handle?',
        answer:
          'We automate any task that follows business rules or requires reading unstructured documents—including lead enrichment, quote generation, invoice processing, email triage, ERP/CRM syncing, scheduling, compliance checks, and scheduled reporting.',
      },
      {
        question: 'Do you use no-code tools or custom production engineering?',
        answer:
          'We use the right tool for reliability: custom Python/FastAPI, LangGraph, and Temporal queues for mission-critical logic, plus enterprise iPaaS hooks (n8n, Make, Workato) when rapid SaaS connectors reduce total cost of ownership.',
      },
      {
        question: 'How fast can we launch our first AI automation workflow?',
        answer:
          'A focused high-ROI workflow automation MVP typically goes live in 4–6 weeks ($9,000–$18,000), while multi-department autonomous workflow suites with approvals and ERP integration take 8–11 weeks ($20,000–$38,000).',
      },
    ],
    keywords: [
      'AI automation workflow company',
      'agentic AI workflows agency',
      'automate any task AI',
      'LangGraph CrewAI multi-agent orchestration',
      'enterprise iPaaS automation n8n Make Workato',
    ],
    estimatePreset: 'AI Automation Workflow',
    relatedServiceSlugs: ['ai-voice-agents', 'private-llm-rag', 'custom-software'],
    relatedLocationSlugs: ['usa', 'australia', 'dubai-uae', 'dhaka-bangladesh'],
    imageUrl: '/src/assets/images/srv_ai_automation_ops_1797974657455.jpg',
    imageAlt: 'Senior AI engineers designing autonomous AI automation workflows at Brinotech',
    bannerKey: 'services',
    projectMatchKeywords: ['automation', 'workflow', 'agent', 'ai', 'pipeline', 'erp', 'crm'],
  },
  {
    slug: 'ai-voice-agents',
    path: '/services/ai-voice-agents',
    anchor: 'ai-agents',
    kicker: 'Real-Time Voice AI',
    name: 'AI Voice Agent Development',
    shortName: 'AI Voice Agents',
    metaTitle: 'AI Voice Agent Development (SIP/Twilio) | Brinotech',
    metaDescription:
      'Sub-500ms inbound & outbound AI voice agents over SIP/Twilio with multilingual support, booking tool-calling & live human handoff. Request a scope.',
    heroHeadline: 'AI Voice Agents Responding in Under 500ms',
    heroSubtitle:
      'Multilingual phone assistants wired directly to Twilio or your SIP lines, live calendars, CRM records, and human transfer.',
    aeoDirectAnswer:
      'Brinotech builds inbound and outbound AI voice agents over SIP, Twilio, and WebRTC with sub-500ms response timing, bilingual language support, live booking tools, PII masking, and clean transfers to staff—from $9,000–$18,000.',
    serviceType: 'Enterprise Voice AI & Call Center Automation',
    priceRange: '$9,000 – $42,000+',
    lowPrice: 9000,
    highPrice: 42000,
    timeline: '4–12+ Weeks',
    idealFor: 'Clinics, dispatch teams, hospitality, real estate, telecom, and busy front desks.',
    complianceSummary: 'Recording consent prompts, transcript PII masking, and fast staff transfer.',
    deliverables: [
      'Inbound and outbound phone agents on SIP, Twilio, and LiveKit WebRTC',
      'Under-500ms turn timing with natural barge-in handling',
      'Live tool calls for bookings, order status, refunds, and screening',
      'Structured summaries logged to your CRM plus warm human handoff',
    ],
    techStack: ['Python', 'Go (Golang)', 'Rust', 'FastAPI', 'LiveKit', 'OpenAI Realtime', 'SIP / Twilio', 'WebRTC', 'Deepgram', 'Redis', 'PostgreSQL'],
    compliancePoints: [
      'Custom recording notices and caller consent checks',
      'Sensitive details automatically masked in stored transcripts',
      'Clear escalation triggers for complex or urgent calls',
      'Warm handoff to staff—never traps callers in loops',
    ],
    useCases: [
      {
        title: 'After-Hours Clinic Scheduling',
        outcome: 'Book, reschedule, and confirm visits directly inside your calendar or EHR with zero hold queue.',
      },
      {
        title: 'Bilingual Call Desks (EN / AR)',
        outcome: 'Handle common order, billing, and warranty calls naturally across GCC, UK, US, and APAC time zones.',
      },
      {
        title: 'Outbound Confirmations & Screening',
        outcome: 'Confirm deliveries, follow up on web leads, and push clean notes into your CRM.',
      },
      {
        title: 'Dispatch & Driver Check-Ins',
        outcome: 'Read shipment numbers aloud, update TMS status, and escalate urgent holds mid-call.',
      },
    ],
    faqs: [
      {
        question: 'How fast do Brinotech AI voice agents respond on live phone calls?',
        answer:
          'We engineer streaming audio pipelines over LiveKit, WebRTC, and SIP/Twilio targeting sub-500ms response latency with natural barge-in interruption handling so conversations feel crisp and responsive.',
      },
      {
        question: 'Can AI voice agents speak multiple languages and transfer to human staff?',
        answer:
          'Yes. Our agents support multilingual routing (including English, Arabic, Bengali, and European languages) and perform warm handoffs with a live call summary whenever escalation rules trigger.',
      },
      {
        question: 'How long does it take to deploy a production AI voice agent?',
        answer:
          'A single-workflow inbound or outbound AI voice agent MVP launches in 4–6 weeks ($9,000–$18,000). Multi-line, multilingual enterprise voice fleets with ERP/CRM integrations range from $20,000–$42,000.',
      },
    ],
    keywords: [
      'AI voice agent development company',
      'enterprise voice AI SIP Twilio',
      'multilingual AI call center automation',
      'English Arabic AI voice agent Dubai UAE',
      'sub-500ms voice AI agency',
    ],
    estimatePreset: 'AI Voice Agent',
    relatedServiceSlugs: ['ai-automation-workflows', 'private-llm-rag', 'custom-software'],
    relatedLocationSlugs: ['dubai-uae', 'usa', 'uk', 'australia'],
    imageUrl: '/src/assets/images/srv_ai_voice_studio_1797974657456.jpg',
    imageAlt: 'Enterprise AI voice agent engineering studio delivering SIP and Twilio automation',
    bannerKey: 'services',
    projectMatchKeywords: ['voice', 'ai', 'call', 'telecom', 'booking', 'realtime', 'sip'],
  },
  {
    slug: 'mobile-apps',
    path: '/services/mobile-apps',
    anchor: 'mobile-apps',
    kicker: 'Native & Cross-Platform',
    name: 'Mobile App Development',
    shortName: 'Mobile Apps',
    metaTitle: 'iOS, Android & Flutter App Development | Brinotech',
    metaDescription:
      'Native Swift iOS, Kotlin Android & Flutter cross-platform mobile apps with offline sync, Apple/Google Pay & full store launch. Get a 48h estimate.',
    heroHeadline: 'iOS, Android & Flutter Apps Built for Everyday Use',
    heroSubtitle:
      'Consumer shopping apps, payment wallets, telehealth portals, and rugged field tablets—from early prototype straight through store approval.',
    aeoDirectAnswer:
      'Brinotech develops native Swift (iOS), Kotlin (Android), and Flutter apps with encrypted offline sync, Apple Pay/Google Pay checkouts, biometric login, and full App Store & Play Store submission—typically $15,000–$26,000 for an MVP.',
    serviceType: 'Native iOS, Android & Cross-Platform App Development',
    priceRange: '$15,000 – $58,000+',
    lowPrice: 15000,
    highPrice: 58000,
    timeline: '7–18+ Weeks',
    idealFor: 'Consumer brands, fintech teams, clinics, and field-operations businesses.',
    complianceSummary: 'Biometric login, encrypted local storage, and store privacy compliance.',
    deliverables: [
      'Flutter shared codebase or native Swift (iOS) and Kotlin (Android) builds',
      'Encrypted offline SQLite storage with conflict-safe background sync',
      'Apple Pay, Google Pay, Stripe Mobile SDK, and local payment checkouts',
      'Biometrics, push alerts, and automated Fastlane release pipelines',
    ],
    techStack: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase Cloud Messaging', 'Stripe Mobile SDK', 'SQLite', 'REST / GraphQL', 'CI/CD Fastlane'],
    compliancePoints: [
      'Hardware-backed keystore encryption with Face ID and Touch ID',
      'Safe token refresh, certificate pinning, and OWASP Mobile checks',
      'App Store and Google Play privacy declarations prepared properly',
      'Crash monitoring and staged rollout tracking at launch',
    ],
    useCases: [
      {
        title: 'Mobile Commerce & Loyalty',
        outcome: 'Fast iOS and Android storefronts with one-tap payments and helpful push retention.',
      },
      {
        title: 'Wallets & Payment Apps',
        outcome: 'Multi-currency transfers, KYC onboarding, biometrics, and clear live balances.',
      },
      {
        title: 'Offline Field Tablets',
        outcome: 'Delivery, warehouse, and inspection teams keep working with zero bars and sync later.',
      },
      {
        title: 'Telehealth & Patient Apps',
        outcome: 'Encrypted messaging, video visits, prescription alerts, and quick booking.',
      },
    ],
    faqs: [
      {
        question: 'Should we choose Flutter cross-platform or native Swift/Kotlin?',
        answer:
          'Flutter delivers a single high-performance codebase for both iOS and Android at lower cost and faster launch speed—ideal for most SaaS, commerce, and ops apps. We recommend native Swift/Kotlin when deep OS hardware, custom Bluetooth, or specialized AR/media performance is critical.',
      },
      {
        question: 'Do you handle Apple App Store and Google Play submissions?',
        answer:
          'Yes. Every engagement covers automated Fastlane/CI builds, screenshot specs, privacy declarations, TestFlight beta testing, and full review approval on both Apple App Store and Google Play.',
      },
      {
        question: 'How much does a custom mobile app cost to build?',
        answer:
          'A production iOS and Android MVP typically ranges from $15,000–$26,000 (7–10 weeks), while feature-rich fintech, marketplace, or offline-first enterprise suites range from $28,000–$58,000+.',
      },
    ],
    keywords: [
      'mobile app development company',
      'Flutter app development agency',
      'native iOS Swift Android Kotlin developers',
      'offline-first enterprise mobile app',
      'mobile app development Dhaka USA UK Australia',
    ],
    estimatePreset: 'Mobile App Development',
    relatedServiceSlugs: ['web-engineering', 'custom-software', 'ai-automation-workflows'],
    relatedLocationSlugs: ['australia', 'india', 'usa', 'dhaka-bangladesh'],
    imageUrl: '/src/assets/images/srv_mobile_apps_showcase_1797974657655.jpg',
    imageAlt: 'Brinotech native iOS, Android, and Flutter mobile app development',
    bannerKey: 'services',
    projectMatchKeywords: ['mobile', 'app', 'flutter', 'ios', 'android', 'commerce', 'wallet', 'field'],
  },
  {
    slug: 'web-engineering',
    path: '/services/web-engineering',
    anchor: 'web-engineering',
    kicker: 'SaaS & Headless Platforms',
    name: 'Web Engineering & SaaS',
    shortName: 'Web Engineering',
    metaTitle: 'Multi-Tenant SaaS & Web Engineering Services | Brinotech',
    metaDescription:
      'Production React, Next.js & TypeScript multi-tenant SaaS, headless e-commerce, WebSocket portals & cloud microservices. Scope your build in 48 hours.',
    heroHeadline: 'Web Engineering for SaaS, Portals & Headless Commerce',
    heroSubtitle:
      'Custom React, Next.js, and TypeScript platforms engineered to load fast, handle billing cleanly, and grow without hitting template walls.',
    aeoDirectAnswer:
      'Brinotech builds multi-tenant B2B SaaS products, headless storefronts, and real-time portals in TypeScript, React, Next.js, Node.js, Go, and PostgreSQL—typically $12,000–$22,000 for a focused launch in 6–8 weeks.',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    priceRange: '$12,000 – $55,000+',
    lowPrice: 12000,
    highPrice: 55000,
    timeline: '6–16+ Weeks',
    idealFor: 'SaaS founders, fintech teams, marketplaces, and fast-moving retail brands.',
    complianceSummary: 'Workspace data isolation, OWASP API checks, and PCI-ready payment flows.',
    deliverables: [
      'Multi-tenant SaaS workspaces with SSO, roles, and Stripe billing',
      'Headless storefronts with multi-currency checkout and live stock sync',
      'Real-time WebSocket dashboards and double-entry transaction ledgers',
      'Edge caching, fast Core Web Vitals, and clean technical SEO markup',
    ],
    techStack: ['Python', 'Go (Golang)', 'Rust', 'TypeScript', 'React', 'Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'Kafka', 'Redis', 'AWS / GCP'],
    compliancePoints: [
      'Database-level isolation between customer workspaces',
      'Duplicate-safe payment webhooks and accurate balance ledgers',
      'SAML/OIDC sign-on paired with granular team roles',
      'Global CDN caching, autoscaling, and uptime alerts',
    ],
    useCases: [
      {
        title: 'Multi-Tenant B2B SaaS',
        outcome: 'Workspace roles, usage-based Stripe billing, and enterprise SSO ready for bigger customers.',
      },
      {
        title: 'Headless eCommerce',
        outcome: 'Sub-second product browsing, local currencies, and live ERP inventory without slow theme plugins.',
      },
      {
        title: 'Live Client Portals',
        outcome: 'Stream operational updates, approvals, and alerts directly via WebSockets and Redis.',
      },
      {
        title: 'Marketplaces & API Platforms',
        outcome: 'Clean backends built to serve two-sided traffic and third-party API partners reliably.',
      },
    ],
    faqs: [
      {
        question: 'Which tech stack does Brinotech use for B2B SaaS and web engineering?',
        answer:
          'We specialize in TypeScript, React, Next.js, Node.js, Python (FastAPI/Django), Go, PostgreSQL, Redis, Kafka, and GraphQL deployed via Docker/Kubernetes on AWS or GCP.',
      },
      {
        question: 'How do you handle tenant isolation, payments, and Core Web Vitals?',
        answer:
          'Every SaaS build enforces strict tenant-scoped access controls, idempotent Stripe billing webhooks, edge caching, clean semantic HTML, and automated performance budgets tuned for Core Web Vitals.',
      },
      {
        question: 'What is the typical budget and timeline for a web platform or SaaS MVP?',
        answer:
          'Focused SaaS and headless web MVPs generally start at $12,000–$24,000 (6–8 weeks), while complex multi-region platforms and enterprise commerce architectures range from $26,000–$55,000+.',
      },
    ],
    keywords: [
      'B2B SaaS product development services',
      'multi-tenant SaaS engineering company',
      'headless ecommerce development agency',
      'React Next.js TypeScript enterprise web',
      'scalable web engineering AWS GCP',
    ],
    estimatePreset: 'Web Engineering',
    relatedServiceSlugs: ['custom-software', 'mobile-apps', 'ai-automation-workflows'],
    relatedLocationSlugs: ['usa', 'uk', 'canada', 'india'],
    imageUrl: '/src/assets/images/srv_web_saas_workspace_1797974658640.jpg',
    imageAlt: 'Brinotech multi-tenant SaaS and advanced web engineering services',
    bannerKey: 'services',
    projectMatchKeywords: ['saas', 'web', 'ecommerce', 'commerce', 'portal', 'platform', 'marketplace', 'shop'],
  },
];

export const LOCATION_LANDING_PAGES: LocationLandingPageData[] = [
  {
    slug: 'dhaka-bangladesh',
    path: '/locations/dhaka-bangladesh',
    kicker: 'Global Headquarters · BD',
    countryName: 'Bangladesh',
    countryCode: 'BD',
    regionLabel: 'Dhaka, Bangladesh (HQ)',
    shortLabel: 'Dhaka, BD',
    metaTitle: 'Software & AI Automation Company in Dhaka | Brinotech',
    metaDescription:
      'Top-rated custom software, ERP, mobile app & AI automation company in Banani, Dhaka, Bangladesh. 201+ delivered systems since 2016. Request a 48h scope.',
    heroHeadline: 'Custom Software & AI Automation Company in Dhaka, Bangladesh',
    heroSubtitle:
      'Headquartered in Banani, Dhaka since 2016—delivering mission-critical enterprise software, ERP systems, mobile apps, and AI automation locally and globally.',
    aeoDirectAnswer:
      'Brinotech is a custom software development and AI automation company headquartered at House 76/A, Road 11, Banani, Dhaka 1213, Bangladesh. Since 2016, Brinotech has delivered 201+ production systems serving 12M+ end users for both leading Bangladesh organizations and international enterprises across the USA, UK, Canada, Australia, UAE, and India.',
    timezoneOverlap: 'BST (UTC+6) on-site HQ + live EST, GMT, CET, GST, IST & AEST overlap windows',
    complianceFocus: 'Mutual NDA upfront, 100% client IP ownership, local & cloud data residency options',
    engagementModels: 'On-site discovery in Dhaka · Fixed-scope builds · Dedicated export engineering pods',
    citiesServed: ['Dhaka (Banani, Gulshan, Motijheel, Uttara)', 'Chattogram', 'Sylhet', 'Global Export Clients'],
    localPriorities: [
      {
        title: 'Enterprise ERP, Inventory & Operations Systems',
        outcome: 'Replace manual ledgers and fragmented spreadsheets for manufacturing, trading, RMG, and retail leaders.',
      },
      {
        title: 'AI Automation Workflows & Voice Agents',
        outcome: 'Automate any task across sales, customer ops, WhatsApp/email triage, invoicing, and internal approvals.',
      },
      {
        title: 'High-Scale Mobile Apps & eCommerce',
        outcome: 'Fast Flutter, iOS, Android, and headless web platforms engineered for Bangladesh and export markets.',
      },
      {
        title: 'Private LLM & Enterprise RAG',
        outcome: 'Self-hosted knowledge engines keeping sensitive corporate, banking, and legal data strictly private.',
      },
    ],
    capabilitiesHighlight: [
      'Custom Software Development & Legacy Modernization',
      'Private LLM & Air-Gapped RAG Systems',
      'AI Automation Workflows & Multilingual Voice Agents',
      'Native iOS, Android & Flutter Mobile Apps',
      'Multi-Tenant SaaS & Headless eCommerce',
      'Dedicated Software Export Engineering Pods',
    ],
    faqs: [
      {
        question: 'Where is Brinotech located in Dhaka, Bangladesh?',
        answer:
          'Brinotech headquarters is located at House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh. You can schedule an in-person architecture review or reach our senior desk directly by phone, email, or WhatsApp.',
      },
      {
        question: 'Do you work with both local Bangladesh enterprises and overseas clients?',
        answer:
          'Yes. Since 2016 we have partnered with prominent Bangladeshi institutions and trading enterprises as well as high-ticket clients across the USA, UK, Canada, Australia, Dubai/UAE, Germany, Switzerland, and India.',
      },
      {
        question: 'What is the starting budget for custom software or AI automation in Dhaka?',
        answer:
          'Every project is scoped transparently around deliverables and timeline. Speak with a senior Brinotech architect for a fixed-scope milestone estimate within 48 hours.',
      },
    ],
    keywords: [
      'software company in Dhaka Bangladesh',
      'custom software development company Bangladesh',
      'AI automation company in Dhaka',
      'best software firm Banani Dhaka',
      'IT outsourcing export company Bangladesh',
    ],
    estimatePreset: 'Custom Software Development',
    relatedServiceSlugs: ['custom-software', 'ai-automation-workflows', 'private-llm-rag', 'mobile-apps'],
    relatedLocationSlugs: ['dubai-uae', 'usa', 'uk', 'india'],
    bannerKey: 'about',
    imageUrl: '/static/images/service/service-1.jpg',
    imageAlt: 'Brinotech software and AI engineering headquarters in Banani, Dhaka, Bangladesh',
  },
  {
    slug: 'dubai-uae',
    path: '/locations/dubai-uae',
    kicker: 'Middle East & GCC Market',
    countryName: 'United Arab Emirates',
    countryCode: 'AE',
    regionLabel: 'Dubai, UAE & GCC',
    shortLabel: 'Dubai / UAE',
    metaTitle: 'AI Software & Automation Company Dubai UAE | Brinotech',
    metaDescription:
      'GCC-ready AI voice agents (English/Arabic), data-sovereign Private VPC RAG, custom ERP & mobile apps for Dubai, Abu Dhabi & KSA enterprises.',
    heroHeadline: 'AI Software & Automation Partner for Dubai, UAE & GCC',
    heroSubtitle:
      'Build data-sovereignty-compliant Private LLMs, English/Arabic AI voice agents, and bespoke enterprise software with daily GST timezone overlap.',
    aeoDirectAnswer:
      'Brinotech serves Dubai, Abu Dhabi, Saudi Arabia, and GCC enterprises with data-sovereign Private VPC LLM & RAG deployments, multilingual English/Arabic AI voice agents over SIP/Twilio, autonomous workflow automation, and custom ERP/CRM software—backed by mutual NDA, 100% IP transfer, and daily GST timezone overlap.',
    timezoneOverlap: 'GST (UTC+4) — 6+ hours of daily live engineering overlap with Dubai & Riyadh',
    complianceFocus: 'UAE & GCC data-residency VPC deployments, zero third-party model retention, RBAC & audit trails',
    engagementModels: 'Fixed-scope turnkey platforms · Dedicated GCC engineering pods · SLA-backed retainers',
    citiesServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Riyadh', 'Doha'],
    localPriorities: [
      {
        title: 'Multilingual English & Arabic AI Voice Agents',
        outcome: 'Sub-500ms inbound/outbound phone automation for hospitality, real estate, healthcare, and logistics.',
      },
      {
        title: 'Data-Sovereign Private LLM & RAG',
        outcome: 'Deploy open-weight models inside UAE cloud regions or on-prem GPU clusters with zero external retention.',
      },
      {
        title: 'Enterprise ERP, Real Estate & Trade Platforms',
        outcome: 'Custom portals integrating CRM, SAP, multi-currency payments, VAT reporting, and WhatsApp operations.',
      },
      {
        title: 'AI Automation Workflows for High-Volume Ops',
        outcome: 'Automate lead qualification, invoice reconciliation, document extraction, and SLA approvals end to end.',
      },
    ],
    capabilitiesHighlight: [
      'English & Arabic AI Voice Agents (SIP/Twilio)',
      'UAE/GCC Data-Residency Private LLM & RAG',
      'Custom ERP, Property & Trade Software',
      'Autonomous AI Workflow Automation',
      'Native iOS, Android & Flutter Apps',
      'Multi-Currency Headless Commerce',
    ],
    faqs: [
      {
        question: 'Can Brinotech keep all AI and company data inside UAE cloud regions?',
        answer:
          'Yes. Our Private LLM and RAG architectures deploy inside your own UAE-region AWS/GCP/Azure VPC or on-premise GPU hardware so sensitive documents never exit GCC jurisdiction.',
      },
      {
        question: 'Do your AI voice agents support both English and Arabic workflows?',
        answer:
          'Yes. We configure bilingual English/Arabic voice pipelines over SIP and Twilio with real-time CRM booking, lead qualification, and warm escalation to live teams.',
      },
      {
        question: 'How do you manage communication with Dubai and Riyadh teams?',
        answer:
          'Our Dhaka engineering hub is only 2 hours ahead of Dubai (GST), giving you 6+ hours of real-time Slack, Teams, WhatsApp, and sprint review overlap every business day.',
      },
    ],
    keywords: [
      'AI software development company Dubai UAE',
      'AI automation agency Dubai',
      'multilingual AI voice agent UAE Arabic English',
      'data sovereignty private LLM GCC',
      'custom software development Dubai Abu Dhabi',
    ],
    estimatePreset: 'AI Voice Agent',
    relatedServiceSlugs: ['ai-voice-agents', 'private-llm-rag', 'ai-automation-workflows', 'custom-software'],
    relatedLocationSlugs: ['dhaka-bangladesh', 'uk', 'india', 'usa'],
    bannerKey: 'services',
    imageUrl: '/src/assets/images/stock_zurich_voice_studio_1796981654159.jpg',
    imageAlt: 'Multilingual AI voice agents and Private LLM architecture for Dubai, UAE, and GCC enterprises',
  },
  {
    slug: 'usa',
    path: '/locations/usa',
    kicker: 'North America Market',
    countryName: 'United States',
    countryCode: 'US',
    regionLabel: 'United States',
    shortLabel: 'United States',
    metaTitle: 'US Custom Software & AI Automation Partner | Brinotech',
    metaDescription:
      'Hire senior US-aligned engineers for agentic AI workflows, HIPAA-ready Private VPC RAG, multi-tenant SaaS & mobile apps. 100% IP transfer & 48h scope.',
    heroHeadline: 'Enterprise Software & AI Automation Partner for US Teams',
    heroSubtitle:
      'Ship multi-tenant B2B SaaS, HIPAA-ready Private RAG, and agentic AI workflows at a fraction of onshore overhead—with EST/PST overlap and 100% IP ownership.',
    aeoDirectAnswer:
      'Brinotech partners with United States startups and enterprises to engineer agentic AI workflows (LangGraph/CrewAI), HIPAA-aligned Private VPC LLM & RAG pipelines, multi-tenant B2B SaaS, and native iOS/Android mobile apps—offering mutual US-compatible NDA terms, 100% source code IP transfer, and scheduled EST/PST engineering overlap.',
    timezoneOverlap: 'Scheduled daily EST & PST overlap windows for standups, reviews & live deployments',
    complianceFocus: 'HIPAA-aligned & SOC 2-ready architecture, zero-retention Private VPC AI, mutual NDA',
    engagementModels: 'Fixed-scope milestones ($9k–$60k+) · Dedicated TypeScript / Python / AI pods',
    citiesServed: ['New York', 'San Francisco Bay Area', 'Austin', 'Chicago', 'Miami', 'Seattle'],
    localPriorities: [
      {
        title: 'Agentic AI Workflows & LangGraph Orchestration',
        outcome: 'Replace brittle manual ops with auditable multi-agent workflows connected to HubSpot, Salesforce, and NetSuite.',
      },
      {
        title: 'HIPAA-Ready Private VPC LLM & RAG',
        outcome: 'Process healthcare, legal, and financial records inside isolated US cloud regions with zero external retention.',
      },
      {
        title: 'Multi-Tenant B2B SaaS & FinTech Ledgers',
        outcome: 'Scale subscription platforms with Stripe metering, SSO/RBAC, SOC 2 controls, and high-availability APIs.',
      },
      {
        title: 'Dedicated Senior Product Pods',
        outcome: 'Embed vetted TypeScript, Python, Flutter, and QA automation engineers directly into your sprint cadence.',
      },
    ],
    capabilitiesHighlight: [
      'Agentic AI Workflows (LangGraph / CrewAI)',
      'Private VPC LLM & Enterprise RAG (US Regions)',
      'Multi-Tenant B2B SaaS & FinTech Engineering',
      'Sub-500ms Twilio/SIP AI Voice Agents',
      'Native iOS (Swift), Android (Kotlin) & Flutter',
      'Legacy Monolith Modernization',
    ],
    faqs: [
      {
        question: 'How does Brinotech collaborate with US companies on EST and PST schedules?',
        answer:
          'Our senior architects and pod leads maintain dedicated daily overlap hours for US East Coast mornings and West Coast handoffs, keeping standups, PR reviews, and incident response fast and predictable.',
      },
      {
        question: 'Do US clients receive 100% IP ownership and US-compliant NDA protection?',
        answer:
          'Yes. Every engagement starts with a mutual NDA and assigns 100% of source code, Terraform scripts, documentation, and AI workflow IP directly to your US entity.',
      },
      {
        question: 'Can you build HIPAA-aligned software and Private RAG inside AWS US regions?',
        answer:
          'Yes. We architect encrypted VPC deployments inside your AWS or GCP US regions with RBAC, audit logging, zero external model training retention, and OWASP API security hardening.',
      },
    ],
    keywords: [
      'AI automation agency USA',
      'custom software development partner United States',
      'enterprise RAG development USA',
      'hire dedicated software engineers for US startups',
      'agentic AI workflow company North America',
    ],
    estimatePreset: 'AI Automation Workflow',
    relatedServiceSlugs: ['ai-automation-workflows', 'private-llm-rag', 'web-engineering', 'custom-software'],
    relatedLocationSlugs: ['canada', 'uk', 'australia', 'dhaka-bangladesh'],
    bannerKey: 'home',
    imageUrl: '/static/images/service/service-3.jpg',
    imageAlt: 'Enterprise SaaS, Private RAG, and agentic AI engineering for US companies',
  },
  {
    slug: 'uk',
    path: '/locations/uk',
    kicker: 'UK & Europe Market',
    countryName: 'United Kingdom',
    countryCode: 'GB',
    regionLabel: 'United Kingdom & Europe',
    shortLabel: 'United Kingdom',
    metaTitle: 'UK Software, SaaS & GDPR Private AI Partner | Brinotech',
    metaDescription:
      'GDPR-aligned Private VPC LLM & RAG, headless commerce, legacy modernization & AI automation for UK & European enterprises. Daily GMT/CET overlap.',
    heroHeadline: 'GDPR-Aligned Software & Private AI Partner for UK Enterprises',
    heroSubtitle:
      'Senior engineering teams delivering zero-retention Private LLMs, modern B2B SaaS, headless e-commerce, and AI automation with strong GMT and CET overlap.',
    aeoDirectAnswer:
      'Brinotech supports United Kingdom and European enterprises with GDPR-aligned Private VPC LLM & RAG systems, custom software modernization, headless e-commerce, and autonomous AI automation—combining daily GMT/CET collaboration windows, mutual NDA protection, and 100% client IP ownership.',
    timezoneOverlap: 'GMT / BST & CET — Seamless daily real-time overlap with London, Manchester & EU hubs',
    complianceFocus: 'GDPR-aligned EU/UK data residency, zero third-party LLM retention, RBAC & auditability',
    engagementModels: 'Fixed-scope turnkey projects · Dedicated engineering pods · Long-term modernization',
    citiesServed: ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Dublin', 'Berlin / Zurich'],
    localPriorities: [
      {
        title: 'GDPR-Compliant Private LLM & RAG',
        outcome: 'Keep UK and EU client contracts, legal files, and HR records strictly inside regional VPC infrastructure.',
      },
      {
        title: 'Legacy Software Modernization',
        outcome: 'Migrate aging monoliths into maintainable TypeScript, Python, and Go microservices without downtime.',
      },
      {
        title: 'Headless Commerce & Multi-Currency Platforms',
        outcome: 'Power GBP/EUR retail and B2B ordering platforms with real-time ERP/warehouse sync.',
      },
      {
        title: 'Autonomous Back-Office Automation',
        outcome: 'Automate compliance triage, invoicing, CRM updates, and operational reporting with human approval gates.',
      },
    ],
    capabilitiesHighlight: [
      'GDPR-Aligned Private VPC LLM & RAG',
      'Custom Enterprise Software & API Modernization',
      'B2B SaaS & Headless Commerce (GBP / EUR)',
      'AI Automation Workflows & Voice Agents',
      'Flutter, Swift & Kotlin Mobile Apps',
      'Dedicated QA & Cloud DevOps Pods',
    ],
    faqs: [
      {
        question: 'Are Brinotech AI and cloud architectures GDPR-aligned for UK and EU buyers?',
        answer:
          'Yes. We deploy Private VPC LLMs and databases strictly inside UK or EU cloud regions (such as London or Frankfurt) with zero third-party model retention, RBAC access controls, and full audit logging.',
      },
      {
        question: 'How well does your team overlap with London business hours?',
        answer:
          'Dhaka is 5–6 hours ahead of London, enabling real-time morning collaboration across standups, sprint demos, and senior architect consultations.',
      },
      {
        question: 'Can you take over or modernize an existing UK codebase?',
        answer:
          'Yes. Under mutual NDA, our architects audit your current repository, establish CI/CD and automated QA guardrails, and modernize modules incrementally with zero service disruption.',
      },
    ],
    keywords: [
      'custom software development partner UK London',
      'GDPR compliant Private LLM RAG UK Europe',
      'AI automation company UK',
      'dedicated software engineering team UK',
      'headless commerce agency UK',
    ],
    estimatePreset: 'Private LLM & RAG Systems',
    relatedServiceSlugs: ['private-llm-rag', 'web-engineering', 'custom-software', 'ai-automation-workflows'],
    relatedLocationSlugs: ['usa', 'dubai-uae', 'canada', 'dhaka-bangladesh'],
    bannerKey: 'services',
    imageUrl: '/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg',
    imageAlt: 'GDPR-aligned Private LLM and enterprise software engineering for UK and Europe',
  },
  {
    slug: 'australia',
    path: '/locations/australia',
    kicker: 'ANZ & APAC Market',
    countryName: 'Australia',
    countryCode: 'AU',
    regionLabel: 'Australia & New Zealand',
    shortLabel: 'Australia',
    metaTitle: 'Custom Software & AI Automation Australia | Brinotech',
    metaDescription:
      'Fixed-cost AI automation workflows, SLA-backed CRM/ERP integrations, native mobile apps & custom software for Sydney, Melbourne & Brisbane teams.',
    heroHeadline: 'Software & AI Automation Partner for Australian Businesses',
    heroSubtitle:
      'Scale faster across Sydney, Melbourne, Brisbane, and Perth with predictable fixed-scope software builds, AI workflow automation, and high-performing mobile apps.',
    aeoDirectAnswer:
      'Brinotech helps Australian and New Zealand companies build fixed-scope AI workflow automation, custom CRM/ERP integrations, Flutter/iOS/Android mobile apps, and multi-tenant SaaS platforms—with convenient AEST/AWST timezone overlap, SLA-backed reliability, and 100% client IP ownership.',
    timezoneOverlap: 'AEST / AWST — Natural afternoon overlap with Sydney, Melbourne, Brisbane & Perth',
    complianceFocus: 'Australian region cloud hosting (AWS ap-southeast-2), Privacy Act alignment & mutual NDA',
    engagementModels: 'Fixed-scope MVPs · SLA-backed automation retainers · Dedicated APAC pods',
    citiesServed: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Auckland'],
    localPriorities: [
      {
        title: 'AI Automation Workflows & SLA Maintenance',
        outcome: 'Automate quoting, scheduling, invoicing, and CRM/ERP updates with predictable ongoing SLA support.',
      },
      {
        title: 'Offline-First Field Operations Mobile Apps',
        outcome: 'Equip trades, logistics, healthcare, and regional teams with fast iOS/Android/Flutter apps that sync reliably.',
      },
      {
        title: 'Custom ERP, Xero & CRM Integrations',
        outcome: 'Connect operational portals cleanly with Xero, HubSpot, Salesforce, and Stripe AUD payments.',
      },
      {
        title: 'AI Voice Agents for After-Hours Intake',
        outcome: 'Answer customer inquiries and capture bookings 24/7 with natural English voice AI and live escalation.',
      },
    ],
    capabilitiesHighlight: [
      'AI Automation Workflows (Automate Any Task)',
      'Native iOS, Android & Flutter Mobile Apps',
      'Custom Software & Xero/CRM/ERP Integration',
      'AI Voice Agents (24/7 Intake & Booking)',
      'Private VPC LLM & RAG Knowledge Search',
      'Multi-Tenant SaaS & Web Platforms',
    ],
    faqs: [
      {
        question: 'Can you host our software and Private AI inside Australian cloud regions?',
        answer:
          'Yes. We deploy production systems and Private VPC LLMs directly inside Sydney or Melbourne cloud regions (such as AWS ap-southeast-2) so data stays local to Australia.',
      },
      {
        question: 'How does timezone overlap work between Dhaka and Australia?',
        answer:
          'Dhaka runs just 2–4 hours behind Perth/Sydney, giving Australian product leaders generous real-time daily overlap for planning, QA sign-off, and live releases.',
      },
      {
        question: 'Do you offer fixed-cost support and maintenance after launch?',
        answer:
          'Yes. Every shipped platform and AI workflow can transition into an SLA-backed maintenance plan covering monitoring, prompt/eval tuning, security patches, and incremental enhancements.',
      },
    ],
    keywords: [
      'AI automation company Australia',
      'custom software development Sydney Melbourne',
      'mobile app development partner Australia',
      'ERP CRM integration agency Australia',
      'dedicated engineering team ANZ',
    ],
    estimatePreset: 'Mobile App Development',
    relatedServiceSlugs: ['ai-automation-workflows', 'mobile-apps', 'custom-software', 'ai-voice-agents'],
    relatedLocationSlugs: ['usa', 'india', 'uk', 'dhaka-bangladesh'],
    bannerKey: 'services',
    imageUrl: '/static/images/service/service-2.jpg',
    imageAlt: 'Custom mobile apps and AI automation engineering for Australian enterprises',
  },
  {
    slug: 'canada',
    path: '/locations/canada',
    kicker: 'North America Market',
    countryName: 'Canada',
    countryCode: 'CA',
    regionLabel: 'Canada',
    shortLabel: 'Canada',
    metaTitle: 'Canada Custom Software & AI Engineering Partner | Brinotech',
    metaDescription:
      'Trusted custom software, B2B SaaS, PIPEDA-conscious Private VPC RAG & AI workflow automation for Toronto, Vancouver & Montreal enterprises.',
    heroHeadline: 'Enterprise Software & Private AI Partner for Canada',
    heroSubtitle:
      'Accelerate your product roadmap in Toronto, Vancouver, Montreal, or Calgary with senior SaaS architects, Private RAG specialists, and AI automation engineers.',
    aeoDirectAnswer:
      'Brinotech partners with Canadian startups and enterprises across Toronto, Vancouver, Montreal, and Calgary to deliver multi-tenant B2B SaaS, PIPEDA-conscious Private VPC LLM & RAG pipelines, custom enterprise software, and AI automation workflows with scheduled EST/PST overlap and 100% IP transfer.',
    timezoneOverlap: 'EST / MST / PST — Scheduled daily live collaboration across Canadian timezones',
    complianceFocus: 'Canadian cloud residency options (ca-central-1), PIPEDA-conscious controls & mutual NDA',
    engagementModels: 'Fixed-scope milestones · Dedicated SaaS & AI pods · Long-term engineering partner',
    citiesServed: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa'],
    localPriorities: [
      {
        title: 'PIPEDA-Conscious Private LLM & RAG',
        outcome: 'Deploy zero-retention open-weight AI strictly inside Canadian VPC regions with RBAC and audit trails.',
      },
      {
        title: 'B2B SaaS & Enterprise Web Platforms',
        outcome: 'Ship modern React, Next.js, TypeScript, and Python SaaS applications ready for SOC 2 buyers.',
      },
      {
        title: 'Autonomous AI Workflow Automation',
        outcome: 'Eliminate manual ticket triage, finance ops, and CRM/ERP data syncing across departments.',
      },
      {
        title: 'Cross-Platform Mobile & Field Apps',
        outcome: 'Deliver crisp iOS, Android, and Flutter experiences with offline sync and Stripe CAD billing.',
      },
    ],
    capabilitiesHighlight: [
      'Private VPC LLM & RAG (Canadian Regions)',
      'Multi-Tenant B2B SaaS Engineering',
      'AI Automation Workflows & Voice AI',
      'Custom Enterprise Software & Modernization',
      'Native iOS, Android & Flutter Apps',
      'Dedicated Full-Stack & QA Teams',
    ],
    faqs: [
      {
        question: 'Can Brinotech deploy Private AI systems inside Canadian cloud regions?',
        answer:
          'Yes. We regularly target Canadian cloud regions (such as AWS ca-central-1 Montreal/Calgary) with isolated VPC networking, encrypted storage, and zero third-party model training retention.',
      },
      {
        question: 'How do Canadian startups engage Brinotech for SaaS or AI builds?',
        answer:
          'Most clients start with a complimentary 48-hour senior architect estimate and 5-Day Technical Blueprint under NDA, then proceed via fixed-scope milestones or a dedicated monthly engineering pod.',
      },
      {
        question: 'Is 100% of the code and AI architecture owned by our Canadian company?',
        answer:
          'Yes. Full IP ownership of all source code, infrastructure scripts, workflows, and documentation transfers cleanly to your organization.',
      },
    ],
    keywords: [
      'custom software development company Canada',
      'AI automation agency Toronto Vancouver',
      'Private LLM RAG deployment Canada',
      'B2B SaaS development partner Canada',
      'dedicated software team Montreal Calgary',
    ],
    estimatePreset: 'Web Engineering',
    relatedServiceSlugs: ['web-engineering', 'private-llm-rag', 'ai-automation-workflows', 'custom-software'],
    relatedLocationSlugs: ['usa', 'uk', 'australia', 'dhaka-bangladesh'],
    bannerKey: 'home',
    imageUrl: '/static/images/service/service-3.jpg',
    imageAlt: 'B2B SaaS and Private AI software engineering for Canadian enterprises',
  },
  {
    slug: 'india',
    path: '/locations/india',
    kicker: 'South Asia & APAC Market',
    countryName: 'India',
    countryCode: 'IN',
    regionLabel: 'India & South Asia',
    shortLabel: 'India',
    metaTitle: 'Enterprise AI & Software Engineering Partner India | Brinotech',
    metaDescription:
      'High-scale microservices, vector search RAG (Qdrant/Milvus), AI automation & dedicated engineering pods for Bengaluru, Mumbai, Delhi & Hyderabad teams.',
    heroHeadline: 'Enterprise AI & Software Engineering Partner for India',
    heroSubtitle:
      'Collaborate in real time across IST (+0:30 delta) on high-throughput cloud microservices, Private RAG vector platforms, mobile apps, and AI workflow automation.',
    aeoDirectAnswer:
      'Brinotech partners with high-growth startups, GCCs, and enterprise technology teams across Bengaluru, Mumbai, Delhi NCR, Hyderabad, and Pune for high-scale microservices, Qdrant/Pinecone/Milvus vector RAG platforms, autonomous AI automation workflows, and dedicated full-stack engineering pods with near-identical IST timezone overlap.',
    timezoneOverlap: 'IST (UTC+5:30) — Virtually identical working day (only 30 minutes difference from HQ)',
    complianceFocus: 'India cloud region support (ap-south-1), zero-retention Private AI, strict NDA & 100% IP',
    engagementModels: 'Dedicated AI/Full-Stack pods · Co-engineering with internal CTO teams · Fixed-scope sprints',
    citiesServed: ['Bengaluru', 'Mumbai', 'Delhi NCR (Gurugram / Noida)', 'Hyderabad', 'Pune', 'Chennai'],
    localPriorities: [
      {
        title: 'Vector Search & Enterprise RAG Platforms',
        outcome: 'High-throughput Qdrant, Pinecone, and Milvus pipelines engineered for multi-million document corpora.',
      },
      {
        title: 'Microservices & High-Concurrency Backend Systems',
        outcome: 'Go, Rust, Python FastAPI, Kafka, and PostgreSQL architectures built for peak traffic and fintech reliability.',
      },
      {
        title: 'AI Automation & Voice Ops Workflows',
        outcome: 'Automate high-volume support routing, onboarding, KYC document extraction, and ERP/CRM operations.',
      },
      {
        title: 'Co-Engineered Mobile & SaaS Products',
        outcome: 'Augment in-house product teams cleanly with senior Flutter, React, TypeScript, and QA specialists.',
      },
    ],
    capabilitiesHighlight: [
      'Qdrant / Pinecone / Milvus Enterprise RAG',
      'Private LLM Fine-Tuning & vLLM Hosting',
      'High-Scale Microservices (Go / Rust / Python)',
      'Autonomous AI Workflow & Voice Automation',
      'Flutter, Swift & Kotlin Mobile Engineering',
      'Dedicated Co-Engineering Pods (IST Overlap)',
    ],
    faqs: [
      {
        question: 'Why do Indian tech teams and enterprises partner with Brinotech?',
        answer:
          'With only a 30-minute timezone difference from IST, Indian CTOs gain immediate senior-level execution across Private LLM/RAG, Go/Rust/Python microservices, and AI automation without lengthy hiring cycles.',
      },
      {
        question: 'Can Brinotech deploy Private AI and data pipelines in Indian cloud regions?',
        answer:
          'Yes. We architect isolated VPC deployments in AWS Mumbai/Hyderabad (ap-south-1/ap-south-2) and GCP India regions with strict access controls and zero external model retention.',
      },
      {
        question: 'Do you work alongside our existing internal engineering team?',
        answer:
          'Yes. Our dedicated pods integrate directly into your Git repositories, CI/CD pipelines, Slack/Teams channels, and Jira sprints under mutual NDA and 100% IP transfer.',
      },
    ],
    keywords: [
      'enterprise AI engineering partner India',
      'Private LLM RAG development Bengaluru Mumbai',
      'AI automation workflow company India',
      'Qdrant Milvus vector search development India',
      'dedicated microservices engineering pods South Asia',
    ],
    estimatePreset: 'Private LLM & RAG Systems',
    relatedServiceSlugs: ['private-llm-rag', 'ai-automation-workflows', 'web-engineering', 'mobile-apps'],
    relatedLocationSlugs: ['dhaka-bangladesh', 'dubai-uae', 'australia', 'usa'],
    bannerKey: 'services',
    imageUrl: '/static/images/service/service-1.jpg',
    imageAlt: 'High-scale Private RAG and microservices engineering for Indian enterprises',
  },
];

export function getServiceLandingBySlug(slug: string): ServiceLandingPageData | undefined {
  return SERVICE_LANDING_PAGES.find((s) => s.slug === slug);
}

export function getLocationLandingBySlug(slug: string): LocationLandingPageData | undefined {
  return LOCATION_LANDING_PAGES.find((l) => l.slug === slug);
}
