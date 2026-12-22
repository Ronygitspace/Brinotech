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
    heroHeadline: 'Custom Software Development Built for Real Operations',
    heroSubtitle:
      'Replace fragile spreadsheets and rigid legacy systems with secure, scalable software architected around your exact workflows and compliance needs.',
    aeoDirectAnswer:
      'Brinotech delivers custom enterprise software development—including legacy monolith modernization, ERP/SAP and CRM integrations, and internal operations platforms—with fixed-scope MVP delivery in 6–9 weeks starting from $14,000–$25,000 and 100% client source code ownership.',
    serviceType: 'Enterprise & Bespoke Software Engineering',
    priceRange: '$14,000 – $60,000+',
    lowPrice: 14000,
    highPrice: 60000,
    timeline: '6–18+ Weeks',
    idealFor: 'Enterprise operations leaders, CTOs, and mid-market companies replacing manual or legacy software.',
    complianceSummary: 'SOC 2 & GDPR-aligned architecture, mutual NDA upfront, 100% client IP transfer.',
    deliverables: [
      'Workflow-specific backend, database schema & admin portal architecture',
      'Legacy monolith modernization into clean REST/GraphQL microservices',
      'Bi-directional SAP, Salesforce, HubSpot, Stripe & custom API integrations',
      'Automated QA suites, CI/CD pipelines & Terraform cloud infrastructure',
    ],
    techStack: ['Python', 'FastAPI', 'Django', 'TypeScript', 'Node.js', 'Go', 'Rust', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS / GCP'],
    compliancePoints: [
      'Mutual NDA executed before repository or process discovery',
      'Role-based access control (RBAC), SSO & immutable audit logging',
      'Encrypted secrets management & OWASP API hardening',
      '100% source code, database & infrastructure-as-code IP ownership',
    ],
    useCases: [
      {
        title: 'Legacy Monolith Modernization',
        outcome: 'Decompose aging ERPs into modular cloud services with zero operational downtime and faster release cycles.',
      },
      {
        title: 'Unified Internal Operations Portals',
        outcome: 'Consolidate finance, inventory, dispatch, and approval workflows into a single auditable platform.',
      },
      {
        title: 'Custom ERP, CRM & Billing Integration',
        outcome: 'Eliminate duplicate data entry by synchronizing SAP, Salesforce, HubSpot, and multi-currency ledgers automatically.',
      },
      {
        title: 'Compliance-Ready Industry Systems',
        outcome: 'Build healthcare, logistics, legal, and fintech back-offices aligned with GDPR, HIPAA, and ISO controls.',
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
    imageUrl: '/static/images/service/service-1.jpg',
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
    heroHeadline: 'Private LLM & Enterprise RAG Inside Your Own VPC',
    heroSubtitle:
      'Unlock accurate, citation-backed intelligence over confidential contracts, SOPs, and SQL databases—without sending a single byte to public model APIs.',
    aeoDirectAnswer:
      'Brinotech deploys air-gapped and Private VPC Large Language Models (such as Llama 3 via vLLM) paired with hybrid semantic + BM25 Retrieval-Augmented Generation (RAG) using Qdrant, delivering clickable source citations, RBAC document permissions, and zero third-party model retention inside your cloud or on-premise servers.',
    serviceType: 'Private Large Language Model & Vector Search Architecture',
    priceRange: '$14,000 – $50,000+',
    lowPrice: 14000,
    highPrice: 50000,
    timeline: '5–14+ Weeks',
    idealFor: 'Legal, finance, healthcare, defense, GCC/EU enterprises, and data-sensitive organizations.',
    complianceSummary: 'Zero external model retention, GDPR/HIPAA-aligned VPC isolation, full query audit logs.',
    deliverables: [
      'Air-gapped & Private VPC open-weight LLM deployment (vLLM / Llama 3 / Mistral)',
      'Hybrid semantic + BM25 retrieval pipelines over PDFs, contracts, wikis & SQL',
      'Inline clickable source citations, hallucination guardrails & eval harnesses',
      'Active Directory / RBAC document-level permissions & immutable audit logs',
    ],
    techStack: ['Python', 'vLLM', 'Llama 3', 'Qdrant', 'Pinecone', 'Milvus', 'FastAPI', 'PostgreSQL', 'LangGraph', 'AWS Private VPC', 'On-Prem GPU'],
    compliancePoints: [
      'Zero data sent to public third-party LLM training endpoints',
      'Full data residency inside your chosen US, EU, UK, UAE, or on-prem region',
      'Document-level RBAC mirroring existing Active Directory / SSO roles',
      'Deterministic grounding checks and evaluation metrics for accuracy auditing',
    ],
    useCases: [
      {
        title: 'Legal & Compliance Contract Intelligence',
        outcome: 'Query thousands of MSAs, NDAs, and regulatory filings with clause-level citations and strict confidentiality.',
      },
      {
        title: 'Enterprise Internal Knowledge Engine',
        outcome: 'Give engineers and operations staff instant, permission-scoped answers across SOPs, tickets, and SQL warehouses.',
      },
      {
        title: 'Financial & Audit Research Copilots',
        outcome: 'Cross-reference quarterly filings, ledger exports, and internal risk policies inside an isolated VPC.',
      },
      {
        title: 'Data-Sovereign Healthcare & GCC AI',
        outcome: 'Meet strict HIPAA, GDPR, and Middle East data-sovereignty mandates using self-hosted open-weight models.',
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
          'A focused Private VPC RAG deployment typically launches in 5–8 weeks ($14,000–$26,000), while multi-department systems with SQL tool-calling, custom fine-tuning, and strict governance range from $28,000–$50,000+.',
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
    imageUrl: '/src/assets/images/stock_frankfurt_legal_boardroom_1796981654142.jpg',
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
    metaTitle: 'AI Automation Workflow Agency — Automate Any Task | Brinotech',
    metaDescription:
      'Automate any task across CRM, ERP, email & internal apps with agentic AI workflows, LangGraph orchestration & HITL approvals. Book a 48h scope.',
    heroHeadline: 'AI Automation Workflows — Automate Any Task End to End',
    heroSubtitle:
      'Connect your CRM, ERP, email, spreadsheets, and internal tools into reliable multi-step AI workflows with human approvals, guardrails, and full audit trails.',
    aeoDirectAnswer:
      'Brinotech designs production AI automation workflows that automate any repetitive business task across CRM, ERP, email, spreadsheets, and internal APIs using LangGraph, CrewAI, Python/FastAPI, and enterprise iPaaS hooks (n8n, Make, Workato)—complete with human-in-the-loop approvals and SLA monitoring, starting from $9,000–$18,000.',
    serviceType: 'Autonomous AI Workflow Automation & Multi-Agent Orchestration',
    priceRange: '$9,000 – $38,000+',
    lowPrice: 9000,
    highPrice: 38000,
    timeline: '4–11+ Weeks',
    idealFor: 'COOs, RevOps, finance teams, agencies, logistics firms, and enterprises eliminating manual back-office work.',
    complianceSummary: 'Human-in-the-loop approval gates, deterministic retry queues, PII redaction & audit logging.',
    deliverables: [
      'Multi-agent orchestration via LangGraph, CrewAI & custom Python/TypeScript SDKs',
      'Automated CRM, ERP, email, invoice, spreadsheet & internal app synchronization',
      'Human-in-the-loop (HITL) approval gates for high-value or sensitive actions',
      'SLA-backed retry queues, error alerting & full execution audit dashboards',
    ],
    techStack: ['Python', 'FastAPI', 'LangGraph', 'CrewAI', 'Temporal', 'n8n', 'Make', 'Workato APIs', 'Redis', 'PostgreSQL', 'OpenAI / Private LLMs'],
    compliancePoints: [
      'Deterministic guardrails prevent unauthorized financial or data mutations',
      'Zero-data-retention API setups or self-hosted Private LLM routing',
      'Full step-by-step execution trace logs for compliance review',
      'Granular API credential scoping & role-based approval controls',
    ],
    useCases: [
      {
        title: 'Revenue Ops & Lead-to-Quote Automation',
        outcome: 'Qualify inbound leads, enrich CRM records, draft tailored proposals, and route follow-ups automatically.',
      },
      {
        title: 'Finance, Invoice & Reconciliation Pipelines',
        outcome: 'Extract PDF invoices, match purchase orders against ERP tables, flag discrepancies, and trigger approvals.',
      },
      {
        title: 'Document Processing & Back-Office Routing',
        outcome: 'Classify emails, contracts, and tickets, execute downstream database updates, and notify owners instantly.',
      },
      {
        title: 'Cross-System Sync & Reporting',
        outcome: 'Automate any task spanning Slack, email, spreadsheets, SAP, HubSpot, Salesforce, and executive dashboards.',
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
    imageUrl: '/src/assets/images/stock_zurich_voice_studio_1796981654159.jpg',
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
    metaTitle: 'Enterprise AI Voice Agent Development (SIP/Twilio) | Brinotech',
    metaDescription:
      'Sub-500ms inbound & outbound AI voice agents over SIP/Twilio with multilingual support, booking tool-calling & live human handoff. Request a scope.',
    heroHeadline: 'Enterprise AI Voice Agents With Sub-500ms Latency',
    heroSubtitle:
      'Deploy natural, multilingual inbound and outbound phone agents connected directly to your SIP trunks, Twilio lines, CRM, calendars, and order systems.',
    aeoDirectAnswer:
      'Brinotech engineers production inbound and outbound AI voice agents over SIP, Twilio, and WebRTC with sub-500ms conversational latency, multilingual support (including English and Arabic), real-time CRM/booking tool-calling, PII redaction, and seamless warm transfer to live staff—starting from $9,000–$18,000.',
    serviceType: 'Enterprise Voice AI & Call Center Automation',
    priceRange: '$9,000 – $42,000+',
    lowPrice: 9000,
    highPrice: 42000,
    timeline: '4–12+ Weeks',
    idealFor: 'Healthcare clinics, logistics dispatch, hospitality, real estate, telecom, and enterprise contact centers.',
    complianceSummary: 'Call recording consent controls, PII redaction, escalation guardrails & full transcripts.',
    deliverables: [
      'Inbound & outbound AI voice agents over SIP, Twilio & LiveKit WebRTC',
      'Sub-500ms natural turn-taking, barge-in handling & multilingual voices',
      'Real-time tool-calling for appointments, order status, refunds & qualification',
      'Structured call summaries, CRM logging & warm human transfer fallback',
    ],
    techStack: ['Python', 'FastAPI', 'LiveKit', 'OpenAI Realtime', 'SIP / Twilio', 'WebRTC', 'Deepgram', 'Redis', 'PostgreSQL'],
    compliancePoints: [
      'Configurable recording announcements and consent enforcement',
      'Automatic PII masking on stored transcripts and summaries',
      'Deterministic escalation rules for complex or sensitive calls',
      'Zero silent loops with instant warm transfer to human agents',
    ],
    useCases: [
      {
        title: '24/7 Appointment & Clinic Scheduling',
        outcome: 'Book, reschedule, and confirm appointments directly in your calendar or EHR without hold times.',
      },
      {
        title: 'Multilingual Customer Call Handling (EN / AR)',
        outcome: 'Resolve high-volume order, warranty, and billing inquiries naturally across GCC, UK, US, and APAC markets.',
      },
      {
        title: 'Outbound Lead Qualification & Reminders',
        outcome: 'Confirm deliveries, follow up on inbound inquiries, and log structured CRM notes at scale.',
      },
      {
        title: 'Logistics & Dispatch Intake',
        outcome: 'Capture shipment numbers, route urgent exceptions, and update TMS records mid-call.',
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
    imageUrl: '/src/assets/images/stock_zurich_voice_studio_1796981654159.jpg',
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
    metaTitle: 'iOS, Android & Flutter Mobile App Development | Brinotech',
    metaDescription:
      'Native Swift iOS, Kotlin Android & Flutter cross-platform mobile apps with offline sync, Apple/Google Pay & full store launch. Get a 48h estimate.',
    heroHeadline: 'Native iOS, Android & Flutter Mobile Apps Built to Scale',
    heroSubtitle:
      'Ship polished consumer commerce, fintech wallet, telehealth, and offline-first field operations apps from product architecture to App Store and Play Store launch.',
    aeoDirectAnswer:
      'Brinotech builds native iOS (Swift), native Android (Kotlin), and Flutter cross-platform mobile applications featuring offline-first encrypted caching, Apple Pay/Google Pay/Stripe Mobile SDK payments, biometric auth, and full App Store & Google Play release management—typically starting at $15,000–$26,000 (7–10 weeks).',
    serviceType: 'Native iOS, Android & Cross-Platform App Development',
    priceRange: '$15,000 – $58,000+',
    lowPrice: 15000,
    highPrice: 58000,
    timeline: '7–18+ Weeks',
    idealFor: 'Consumer brands, fintech startups, healthcare providers, and logistics/field-ops organizations.',
    complianceSummary: 'Biometric auth, encrypted local storage, App Store & Google Play review compliance.',
    deliverables: [
      'Native Swift (iOS), Kotlin (Android), or Flutter cross-platform applications',
      'Offline-first encrypted SQLite caching & conflict-safe background sync',
      'Apple Pay, Google Pay, Stripe Mobile SDK & local gateway checkouts',
      'Biometric auth, push notifications & automated Fastlane store releases',
    ],
    techStack: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase Cloud Messaging', 'Stripe Mobile SDK', 'SQLite', 'REST / GraphQL', 'CI/CD Fastlane'],
    compliancePoints: [
      'Hardware-backed keystore encryption & biometric Face ID / Touch ID auth',
      'Secure token refresh, certificate pinning & OWASP Mobile hardening',
      'Full Apple App Store & Google Play privacy nutrition compliance',
      'Crash telemetry & staged rollout monitoring included at launch',
    ],
    useCases: [
      {
        title: 'Mobile Commerce & Loyalty Apps',
        outcome: 'High-converting iOS and Android storefronts with 1-tap Apple Pay/Google Pay checkout and push retention.',
      },
      {
        title: 'FinTech Wallets & Payment Apps',
        outcome: 'Secure multi-currency transfers, KYC onboarding, biometric sign-in, and real-time transaction feeds.',
      },
      {
        title: 'Offline-First Field Operations Suites',
        outcome: 'Enable delivery, inspection, and sales teams to work smoothly without connectivity and sync automatically.',
      },
      {
        title: 'Telehealth & Patient Portals',
        outcome: 'Encrypted messaging, video consultations, prescription reminders, and appointment scheduling.',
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
    imageUrl: '/static/images/service/service-2.jpg',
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
    heroHeadline: 'Advanced Web Engineering for SaaS & Headless Commerce',
    heroSubtitle:
      'Build fast, resilient multi-tenant B2B SaaS products, bespoke headless storefronts, and real-time enterprise portals engineered for global scale and Core Web Vitals.',
    aeoDirectAnswer:
      'Brinotech engineers complex web platforms including multi-tenant B2B SaaS, headless e-commerce storefronts, real-time WebSocket portals, and multi-currency financial ledgers using TypeScript, React, Next.js, Node.js, Python, Go, and PostgreSQL on AWS/GCP—typically starting at $12,000 for MVPs (6–8 weeks).',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    priceRange: '$12,000 – $55,000+',
    lowPrice: 12000,
    highPrice: 55000,
    timeline: '6–16+ Weeks',
    idealFor: 'B2B SaaS founders, fintech teams, marketplaces, and high-volume global retail brands.',
    complianceSummary: 'Role-based tenant isolation, OWASP-hardened APIs, PCI-ready payments & SOC 2 alignment.',
    deliverables: [
      'Multi-tenant B2B SaaS architecture with SSO, RBAC & subscription billing',
      'Headless commerce storefronts with multi-currency & ERP/SAP inventory sync',
      'Real-time WebSocket dashboards, collaboration tools & audit ledgers',
      'Edge caching, Core Web Vitals optimization & technical SEO foundations',
    ],
    techStack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'Kafka', 'Redis', 'AWS', 'GCP', 'Stripe'],
    compliancePoints: [
      'Strict database-level multi-tenant data isolation',
      'Idempotent payment webhooks & audit-ready financial ledgers',
      'Enterprise SSO (SAML/OIDC) and granular RBAC permissions',
      'Global CDN caching, autoscaling & observability monitoring',
    ],
    useCases: [
      {
        title: 'Multi-Tenant B2B SaaS Platforms',
        outcome: 'Launch fast with Stripe subscription billing, workspace RBAC, usage metering, and enterprise SSO.',
      },
      {
        title: 'Bespoke Headless eCommerce',
        outcome: 'Outperform sluggish templates with sub-second page loads, multi-currency checkout, and live ERP stock sync.',
      },
      {
        title: 'Real-Time Client & Analytics Portals',
        outcome: 'Stream live operational metrics, alerts, and collaborative workflows via WebSockets and Redis.',
      },
      {
        title: 'High-Throughput API & Marketplace Platforms',
        outcome: 'Scale two-sided marketplaces and public API ecosystems cleanly across AWS or GCP regions.',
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
    imageUrl: '/static/images/service/service-3.jpg',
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
