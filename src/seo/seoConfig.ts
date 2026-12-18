import { resolveMediaUrl, normalizePathname, type BannersMap, type Project, type SiteSettings } from '../types';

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
  { name: 'Germany', code: 'DE' },
  { name: 'Switzerland', code: 'CH' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'Saudi Arabia', code: 'SA' },
  { name: 'Singapore', code: 'SG' },
  { name: 'Canada', code: 'CA' },
  { name: 'Australia', code: 'AU' },
  { name: 'Bangladesh', code: 'BD' },
];

export const GLOBAL_HUBS = [
  { region: 'North America (USA & Canada)', focus: 'Enterprise SaaS, FinTech & HIPAA-Ready AI Platforms' },
  { region: 'UK & Europe (DE · CH · NL)', focus: 'GDPR-Compliant Private RAG, Voice AI & Headless Commerce' },
  { region: 'Middle East (UAE & Saudi Arabia)', focus: 'Bilingual AI Voice Agents, Gov/Enterprise Digital Systems' },
  { region: 'APAC & Global (Singapore · AU)', focus: 'High-Throughput Cloud Software & Native Mobile Apps' },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'What enterprise AI voice agent and chatbot services does Brinotech build?',
    answer:
      'Brinotech builds production inbound and outbound AI Voice Agents over SIP and Twilio with sub-500ms conversational latency, plus omnichannel support and sales chatbots across Web, WhatsApp, and Slack—deeply integrated with your CRM, booking calendars, order management, and live human warm transfers.',
  },
  {
    question: 'Can Brinotech deploy Private LLM and Enterprise RAG inside our own cloud VPC?',
    answer:
      'Yes. Brinotech deploys air-gapped and isolated Private VPC Retrieval-Augmented Generation (RAG) pipelines using open-weight models (such as Llama 3 via vLLM) and Qdrant vector search. Sensitive contracts, SOPs, healthcare records, and SQL data stay strictly inside your infrastructure with inline citations, RBAC access controls, and zero third-party model retention.',
  },
  {
    question: 'What custom software, web SaaS, and mobile app stacks does Brinotech specialize in?',
    answer:
      'Since 2016, Brinotech teams deliver production software using TypeScript, React, Next.js, Python, FastAPI, Django, Go, Rust, Node.js, PostgreSQL, Redis, Kafka, Flutter, Swift (native iOS), and Kotlin (native Android) for multi-tenant SaaS, fintech ledgers, headless commerce, and enterprise mobile apps.',
  },
  {
    question: 'Which countries and enterprise timezones does Brinotech serve?',
    answer:
      'Headquartered in Dhaka with global delivery since 2016, Brinotech serves high-growth startups and enterprises across the United States, United Kingdom, Germany, Switzerland, Netherlands, UAE (Dubai & Abu Dhabi), Saudi Arabia, Singapore, Canada, and Australia—with dedicated sprint overlap and SLA-backed communication.',
  },
  {
    question: 'Do you offer both fixed-scope builds and dedicated software engineering teams?',
    answer:
      'Yes. Clients choose either fixed-scope turnkey engineering (ideal for defined MVPs, AI voice agents, RAG deployments, or mobile app launches) or dedicated engineering pods with senior backend, frontend, mobile, AI, and QA engineers embedded into your daily Slack/Jira sprint cadence.',
  },
  {
    question: 'Can Brinotech modernize legacy software or integrate with ERP, SAP, Stripe, and Twilio?',
    answer:
      'Yes. Our architects routinely modernize legacy monoliths into clean APIs and microservices while integrating SAP, Salesforce, HubSpot, Stripe, multi-currency payment gateways, FHIR healthcare systems, and custom SIP telephony trunks.',
  },
  {
    question: 'Do clients receive 100% source code and intellectual property (IP) ownership?',
    answer:
      'Yes. Every Brinotech engagement transfers 100% source code, cloud Terraform/IaC templates, system documentation, and custom AI pipeline ownership directly to the client, protected upfront by mutual NDA and commercial SLA.',
  },
  {
    question: 'How fast can Brinotech scope a custom software, mobile app, or AI project?',
    answer:
      'Senior Brinotech architects deliver an initial architecture review and budget range within 48 hours, and provide a complimentary 5-Day Technical Blueprint outlining system architecture, milestone sprints, and fixed-scope or dedicated team pricing.',
  },
];

const CORE_SERVICES_CATALOG = [
  {
    name: 'Custom Software Development',
    serviceType: 'Enterprise & Bespoke Software Engineering',
    urlPath: '/services',
    description:
      'Custom enterprise software platforms, legacy system modernization, ERP/SAP & CRM integrations, multi-currency financial ledgers, and SOC2/GDPR-aligned backend architecture.',
  },
  {
    name: 'Advanced Web & Multi-Tenant SaaS Engineering',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    urlPath: '/services',
    description:
      'Multi-tenant B2B SaaS products, bespoke headless e-commerce storefronts, real-time WebSocket client portals, and scalable cloud microservices on AWS/GCP.',
  },
  {
    name: 'AI Agent Development (Voice & Omnichannel Chatbots)',
    serviceType: 'Enterprise Conversational Voice AI & Chatbot Engineering',
    urlPath: '/services#ai-agents',
    description:
      'Sub-500ms multilingual inbound and outbound AI voice agents over SIP/Twilio plus Web and WhatsApp sales/support chatbots with CRM tool-calling and live agent handoff.',
  },
  {
    name: 'Mobile App Development (iOS, Android & Flutter)',
    serviceType: 'Native iOS, Android & Cross-Platform App Development',
    urlPath: '/services',
    description:
      'Native iOS (Swift), Android (Kotlin), and Flutter cross-platform mobile apps for consumer commerce, fintech wallets, telehealth, and offline-first field operations.',
  },
  {
    name: 'Private LLM & Enterprise RAG Systems',
    serviceType: 'Private Large Language Model & Vector Search Architecture',
    urlPath: '/services#private-rag',
    description:
      'Self-hosted air-gapped Private LLM and hybrid semantic + BM25 Retrieval-Augmented Generation (RAG) over corporate documents inside your private VPC or on-premise servers.',
  },
  {
    name: 'Dedicated Software & AI Engineering Teams',
    serviceType: 'Managed Engineering Pods & Staff Augmentation',
    urlPath: '/services',
    description:
      'Dedicated full-stack, mobile, AI/ML, and automated QA engineers integrated directly into US, UK, EU, UAE, and APAC product roadmaps with 100% IP ownership.',
  },
];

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
      'Brinotech is a global custom software development, iOS/Android mobile app, and applied AI & Private LLM engineering consultancy delivering enterprise SaaS, AI voice/chat agents, and Private VPC RAG systems across USA, UK, Europe, UAE, Singapore, and worldwide since 2016.',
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
      'Custom Software Development Company',
      'Enterprise Software Engineering Partner',
      'Multi-Tenant SaaS Application Development',
      'Legacy System Modernization & ERP Integration',
      'AI Agent Development (SIP, Twilio, Multilingual Voice AI)',
      'Enterprise Conversational Voice & WhatsApp Chatbots',
      'Private LLM Deployment & Air-Gapped VPC Hosting',
      'Enterprise Retrieval-Augmented Generation (RAG) & Qdrant Vector Search',
      'Native iOS (Swift), Android (Kotlin) & Flutter Mobile App Development',
      'AI-Native Mobile Applications & Headless eCommerce',
      'FinTech Multi-Currency Settlement & Banking Ledgers',
      'Healthcare Telehealth & GDPR / HIPAA-Ready Software Architecture',
      'Progressive Web Apps (PWA) & Offline-First Sync Systems',
      'Python, TypeScript, Go, Rust, React, Next.js, FastAPI, Django',
    ],
    sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Brinotech Global Software, Mobile & Enterprise AI Services',
      itemListElement: CORE_SERVICES_CATALOG.map((srv, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: srv.name,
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

function buildFaqNode(origin: string, pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: SERVICE_FAQS.map((f) => ({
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

  // High-intent global commercial keywords benchmarked against leading custom software, AI, and mobile agencies
  const coreKeywords = [
    'Brinotech',
    'enterprise custom software development company',
    'AI agent development company',
    'enterprise RAG pipeline development services',
    'Private LLM deployment for enterprises',
    'custom AI voice agent development',
    'SIP Twilio conversational voice AI',
    'iOS and Android mobile app development company',
    'Flutter cross-platform app agency',
    'multi-tenant SaaS development agency',
    'legacy system modernization services',
    'headless commerce & fintech ledger engineering',
    'hire dedicated software engineers',
    'offshore software development USA UK Europe UAE Singapore',
  ].join(', ');

  if (path === '/services') {
    const title = 'Custom Software, Mobile Apps & AI Services | Brinotech';
    const description =
      'Hire dedicated teams or fixed-scope builds for custom SaaS software, Flutter/iOS/Android apps, sub-500ms AI voice agents & Private VPC RAG. Request a scope.';
    const ogImage = absUrl(cleanOrigin, banners.services, '/src/assets/images/banner_services_tech_1796941754858.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, air-gapped LLM hosting, Qdrant vector search, custom ERP CRM integration, dedicated engineering pods`,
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
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            about: { '@id': `${cleanOrigin}/#organization` },
          },
          buildBreadcrumbNode(cleanOrigin, [
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          buildFaqNode(cleanOrigin, canonicalUrl),
        ],
      },
    };
  }

  if (path === '/portfolio') {
    const title = 'Enterprise Software, Mobile App & AI Portfolio | Brinotech';
    const description =
      'Explore 201+ production builds across US, Europe, UAE & Asia: custom fintech ledgers, headless eCommerce apps, AI voicebots & Private RAG systems. View work.';
    const ogImage = absUrl(cleanOrigin, banners.portfolio, '/src/assets/images/banner_portfolio_work_1796941753889.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, software engineering case studies, enterprise AI portfolio, fintech & mobile app showcase`,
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
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: projects.length,
              itemListElement: projects.slice(0, 20).map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.name,
                url: `${cleanOrigin}/projects/${p.id}`,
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
    const title = 'About Brinotech — Global Software & AI Partner Since 2016';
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
            inLanguage: 'en',
            mainEntity: { '@id': `${cleanOrigin}/#organization` },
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
    const title = 'Engineering Careers — Web, Mobile & AI Roles | Brinotech';
    const description =
      'Join Brinotech senior engineers building TypeScript SaaS platforms, Flutter/Swift/Kotlin mobile apps, and Python FastAPI Private LLM & RAG systems. Apply today.';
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
            inLanguage: 'en',
            isPartOf: { '@id': `${cleanOrigin}/#website` },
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
    const title = 'Contact Brinotech — Free 48h Architecture & Scope Estimate';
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
            inLanguage: 'en',
            mainEntity: { '@id': `${cleanOrigin}/#organization` },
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
    const title = 'Privacy Policy | Brinotech';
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
        '@graph': [orgNode, websiteNode],
      },
    };
  }

  if (path === '/terms-and-conditions') {
    const title = 'Terms & Conditions | Brinotech';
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
        '@graph': [orgNode, websiteNode],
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
  const title = 'Brinotech — Enterprise Software, Mobile App & AI Agency';
  const description =
    'Global custom software, iOS/Android mobile app, AI voice agent & Private LLM RAG engineering partner for US, UK, EU, UAE & APAC teams. Request a 48h scope.';
  const ogImage = absUrl(cleanOrigin, banners.home, '/src/assets/images/banner_home_hero_1796941753927.jpg');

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
    ogImageAlt: 'Brinotech — Custom Software, Mobile Apps, AI Voice Agents & Private LLM Systems',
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
          inLanguage: 'en',
          isPartOf: { '@id': `${cleanOrigin}/#website` },
          about: { '@id': `${cleanOrigin}/#organization` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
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

export function renderSeoHeadHtml(seo: SeoPayload): string {
  const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  let domainHost = '';
  try {
    domainHost = new URL(seo.canonicalUrl).hostname;
  } catch {
    domainHost = '';
  }

  return [
    `<title>${escapeHtmlText(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<meta name="author" content="Brinotech" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<link rel="alternate" type="text/plain" title="Brinotech AI Context (llms.txt)" href="${escapeHtmlAttr(seo.llmsUrl)}" />`,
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
    `<meta name="twitter:card" content="${escapeHtmlAttr(seo.twitterCard)}" />`,
    ...(domainHost ? [`<meta name="twitter:domain" content="${escapeHtmlAttr(domainHost)}" />`] : []),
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
    { path: '/careers', changefreq: 'monthly', priority: '0.70' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.30' },
    { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.30' },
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
    '# Brinotech — Enterprise Software, Mobile Apps & Applied AI Agency',
    '',
    '> Global custom software development, iOS/Android/Flutter mobile engineering, AI Voice Agent, and Private VPC LLM & RAG consultancy operating since 2016. Brinotech serves high-growth startups and enterprise teams across the USA, UK, Germany, Switzerland, Netherlands, UAE, Saudi Arabia, Singapore, Canada, Australia, and worldwide with 201+ delivered projects, 12M+ end users, 100% client IP ownership, and 48-hour architecture scoping.',
    '',
    '## Core Commercial Services',
    ...CORE_SERVICES_CATALOG.map(
      (s) => `- **${s.name}** (${cleanOrigin}${s.urlPath}): ${s.description}`
    ),
    '',
    '## Global Markets & Enterprise Verticals',
    '- **Target Regions**: United States, United Kingdom, Germany, Switzerland, Netherlands, United Arab Emirates (Dubai & Abu Dhabi), Saudi Arabia, Singapore, Canada, Australia, Bangladesh.',
    '- **Industries**: FinTech & Multi-Currency Banking Ledgers, Healthcare & Telehealth Compliance Systems, Headless eCommerce & Retail Automation, Legal & Enterprise Knowledge Management (Private RAG), Logistics & Maritime Booking Platforms.',
    '- **Engagement Models**: Fixed-scope turnkey builds with milestone pricing OR Dedicated Engineering Pods (TypeScript/Python/Mobile/AI/QA) with US/EU/UAE/APAC timezone overlap.',
    '',
    '## Production Technology Stack',
    '- **AI, Voice & Private LLM / RAG**: Python, FastAPI, vLLM, Llama 3 Enterprise, Qdrant Vector DB, OpenAI Realtime, LiveKit, SIP/Twilio Voice Telephony (<500ms latency), Hybrid Semantic + BM25 RAG with RBAC & inline citations.',
    '- **Web & Enterprise Backend**: TypeScript, React, Next.js, Node.js, Django REST Framework, Go, Rust, PostgreSQL, Redis, Elasticsearch, Apache Kafka, GraphQL, Docker/Kubernetes, AWS Private VPC.',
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
    `- [Home](${cleanOrigin}/): Overview of enterprise software, mobile apps, and applied AI engineering`,
    `- [Services](${cleanOrigin}/services): Full capability matrix, 5-phase delivery process, global delivery hubs, and procurement FAQs`,
    `- [Portfolio](${cleanOrigin}/portfolio): Filterable case studies across AI Agents, Private RAG, Mobile Apps, eCommerce, and FinTech`,
    `- [About Us](${cleanOrigin}/about): Company background, metrics, and production tools`,
    `- [Contact](${cleanOrigin}/contact): Direct architect consultation, WhatsApp desk, and NDA scoping`,
    '',
    '## Delivered Client Case Studies',
    ...projects.slice(0, full ? projects.length : 10).map((p) => {
      const base = `- **${p.name}** (${p.type || 'Custom Platform'}, ${p.client_country || 'Global'}, ${p.year || 'Recent'}) — ${cleanOrigin}/projects/${p.id}`;
      if (!full) return base;
      return `${base}\n  Summary: ${p.summary}\n  Stack: ${p.technologies_used || 'Modern full-stack & cloud architecture'}`;
    }),
  ];

  if (full) {
    lines.push(
      '',
      '## Commercial, Security & Procurement FAQs',
      ...SERVICE_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ''])
    );
  }

  return lines.join('\n');
}
