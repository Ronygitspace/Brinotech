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
  ogSiteName: string;
  twitterCard: 'summary_large_image';
  llmsUrl: string;
  jsonLd: Record<string, unknown>;
}

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'What AI and LLM development services does Brinotech provide?',
    answer:
      'Brinotech engineers production AI Voice Agents over SIP and Twilio, omnichannel customer support and sales chatbots (Web, WhatsApp, Slack), tool-calling workflow automations connected to CRMs and ERPs, and self-hosted Private LLM & Retrieval-Augmented Generation (RAG) systems.',
  },
  {
    question: 'Can Brinotech deploy Private LLM and RAG systems inside our own cloud VPC with zero external data sharing?',
    answer:
      'Yes. Brinotech deploys air-gapped and isolated Private VPC RAG pipelines using open-weight enterprise models (such as Llama 3 via vLLM) and vector databases like Qdrant. Company PDFs, contracts, and SQL records stay inside your infrastructure with paragraph-level source citations, RBAC permissions, and zero third-party model retention.',
  },
  {
    question: 'What custom software, web, and mobile app technologies does Brinotech specialize in?',
    answer:
      'Since 2016, Brinotech teams ship production systems using TypeScript, Python, Go, Rust, React, Next.js, FastAPI, Django, Node.js, PostgreSQL, Redis, Kafka, Flutter, Swift (iOS), and Kotlin (Android) across multi-tenant SaaS platforms, fintech ledgers, headless e-commerce, and enterprise mobile apps.',
  },
  {
    question: 'Do clients receive 100% source code and intellectual property (IP) ownership?',
    answer:
      'Yes. Every Brinotech engagement includes 100% source code, cloud infrastructure-as-code, architecture documentation, and model pipeline ownership transferred to the client, backed by mutual NDA and commercial SLA support.',
  },
  {
    question: 'How fast can Brinotech scope a new software, mobile app, or AI project?',
    answer:
      'Senior Brinotech architects deliver an initial architecture review and project scope within 48 hours, and offer a complimentary 5-Day Technical Blueprint outlining system design, milestone sprints, and fixed-scope or dedicated team pricing.',
  },
];

const CORE_SERVICES_CATALOG = [
  {
    name: 'Custom Software Development',
    serviceType: 'Enterprise & Custom Software Engineering',
    urlPath: '/services',
    description:
      'Bespoke internal operations platforms, legacy system modernization, ERP/SAP integrations, multi-currency financial ledgers, and high-reliability backend software.',
  },
  {
    name: 'Advanced Web Engineering',
    serviceType: 'SaaS & Headless Web Platform Engineering',
    urlPath: '/services',
    description:
      'Multi-tenant SaaS applications, custom headless commerce storefronts, real-time WebSocket client portals, and distributed cloud architectures.',
  },
  {
    name: 'AI Agent Development',
    serviceType: 'AI Voice & Omnichannel Chatbot Engineering',
    urlPath: '/services#ai-agents',
    description:
      'Low-latency multilingual inbound and outbound AI voice agents over SIP/Twilio and omnichannel chatbots with CRM tool-calling and live human handoff.',
  },
  {
    name: 'Mobile App Development',
    serviceType: 'Native iOS, Android & Flutter App Engineering',
    urlPath: '/services',
    description:
      'Native iOS (Swift), Android (Kotlin), and cross-platform Flutter mobile applications for consumer commerce, field operations, and healthcare.',
  },
  {
    name: 'Private LLM & RAG Systems',
    serviceType: 'Private Large Language Model & Enterprise RAG',
    urlPath: '/services#private-rag',
    description:
      'Self-hosted Private LLM and hybrid semantic + keyword Retrieval-Augmented Generation (RAG) over corporate documents inside your private VPC or on-premise servers.',
  },
];

function absUrl(origin: string, rawPath?: string | null, fallback = '/static/images/logo_brinotech.png'): string {
  const resolved = resolveMediaUrl(rawPath, fallback);
  if (/^https?:\/\//i.test(resolved)) return resolved;
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}${resolved.startsWith('/') ? resolved : `/${resolved}`}`;
}

function truncateDesc(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 90 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function buildOrganizationNode(origin: string, siteSettings: SiteSettings) {
  const sameAs = [siteSettings.facebookUrl, siteSettings.linkedinUrl].filter((u) => /^https?:\/\//i.test(u || ''));
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${origin}/#organization`,
    name: 'Brinotech',
    legalName: 'Brinotech',
    url: origin,
    logo: {
      '@type': 'ImageObject',
      url: absUrl(origin, '/static/images/logo_brinotech.png'),
    },
    image: absUrl(origin, '/src/assets/images/banner_home_hero_1796941753927.jpg'),
    foundingDate: '2016',
    description:
      'Brinotech is a global software engineering, mobile app development, and applied AI & LLM consultancy delivering custom software, multi-tenant web platforms, AI voice/chat agents, and private VPC RAG systems since 2016.',
    email: siteSettings.email || 'info@brinotech.net',
    telephone: siteSettings.phone || '+880 1787-706302',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House: 76/A, Road: 11, Banani',
      addressLocality: 'Dhaka',
      postalCode: '1213',
      addressCountry: 'BD',
    },
    areaServed: ['Worldwide', 'Europe', 'North America', 'Asia'],
    knowsAbout: [
      'Artificial Intelligence',
      'Large Language Models (LLM)',
      'Private LLM & Enterprise RAG',
      'AI Voice Agents (SIP & Twilio)',
      'Custom Software Development',
      'Enterprise Web Engineering',
      'Multi-Tenant SaaS Architecture',
      'Mobile App Development (iOS, Android, Flutter)',
      'Python, TypeScript, Go, Rust, React, Next.js, FastAPI, Django',
    ],
    sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Brinotech Engineering & AI Services',
      itemListElement: CORE_SERVICES_CATALOG.map((srv, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: srv.name,
          serviceType: srv.serviceType,
          url: `${origin}${srv.urlPath}`,
          description: srv.description,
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
    publisher: { '@id': `${cleanOrigin}/#organization` },
  };

  // Default shared commercial keywords across technology, AI, LLM, software, web & mobile
  const coreKeywords =
    'Brinotech, AI development company, Private LLM, Enterprise RAG systems, AI voice agents, AI chatbot development, custom software development, enterprise software engineering, web engineering, SaaS development, mobile app development, iOS Android Flutter agency';

  if (path === '/services') {
    const title = 'AI, LLM, Custom Software, Web & Mobile Services | Brinotech';
    const description =
      'End-to-end engineering by Brinotech: Custom Software, Advanced Web & SaaS, Native Mobile Apps, AI Voice & Chat Agents, and Private VPC LLM & RAG systems.';
    const ogImage = absUrl(cleanOrigin, banners.services, '/src/assets/images/banner_services_tech_1796941754858.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, SIP Twilio AI agents, headless commerce, dedicated engineering teams`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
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
    const title = 'Software, Mobile App & AI Case Studies | Brinotech Portfolio';
    const description =
      'Inspect 200+ delivered systems by Brinotech: native mobile commerce apps, bespoke web platforms, fintech settlement ledgers, AI voice agents, and Private RAG.';
    const ogImage = absUrl(cleanOrigin, banners.portfolio, '/src/assets/images/banner_portfolio_work_1796941753889.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, software portfolio, AI case studies, mobile app case studies`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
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
      const title = `${project.name} — ${project.type || 'Case Study'} | Brinotech`;
      const description = truncateDesc(
        project.summary || `${project.name} engineered by Brinotech using ${project.technologies_used || 'modern web, mobile & AI stack'}.`
      );
      const ogImage = absUrl(cleanOrigin, project.project_thumbnail, '/static/images/portfolio/1.jpg');
      const softwareNode: Record<string, unknown> = {
        '@type': 'SoftwareApplication',
        '@id': `${canonicalUrl}#case-study`,
        name: project.name,
        applicationCategory: project.type || 'BusinessApplication',
        operatingSystem: 'Web, Cloud, iOS, Android',
        description: project.summary,
        image: ogImage,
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
        keywords: `${project.name}, ${project.type || ''}, ${project.technologies_used || ''}, Brinotech case study`,
        canonicalUrl,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ogType: 'article',
        ogTitle: title,
        ogDescription: description,
        ogImage,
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
    const title = 'About Brinotech — Software, Mobile & AI Studio Since 2016';
    const description =
      'Meet Brinotech: 201+ projects delivered and 9+ years engineering dependable custom software, mobile apps, cloud SaaS, and private AI platforms globally.';
    const ogImage = absUrl(cleanOrigin, banners.about, '/src/assets/images/banner_about_studio_1796941754871.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, about Brinotech, Dhaka software company, global engineering partner`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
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
    const title = 'Careers at Brinotech — Web, Mobile & Applied AI Engineering';
    const description =
      'Join Brinotech senior engineers building TypeScript web platforms, Flutter/Swift/Kotlin mobile apps, and Python FastAPI Private LLM & RAG systems.';
    const ogImage = absUrl(cleanOrigin, banners.careers, '/src/assets/images/banner_careers_team_1796941755927.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, software engineering jobs Dhaka, AI engineer careers, Flutter developer`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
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
      'Request a 48-hour architecture review or complimentary 5-Day Technical Blueprint from Brinotech for custom software, web, mobile app, or AI builds.';
    const ogImage = absUrl(cleanOrigin, banners.contact, '/src/assets/images/banner_contact_office_1796941755247.jpg');
    return {
      title,
      description,
      keywords: `${coreKeywords}, contact Brinotech, software estimate, hire AI engineers`,
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage,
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
    const description = 'How Brinotech collects, protects, and handles client project inquiries, technical documents, and confidential communications.';
    return {
      title,
      description,
      keywords: 'Brinotech privacy policy, NDA data protection',
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: absUrl(cleanOrigin, banners.legal, '/src/assets/images/banner_contact_office_1796941755247.jpg'),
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
    const description = 'Commercial service terms, intellectual property rights, and client engagement guidelines for Brinotech engineering services.';
    return {
      title,
      description,
      keywords: 'Brinotech terms and conditions, software engineering IP ownership',
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: absUrl(cleanOrigin, banners.legal, '/src/assets/images/banner_contact_office_1796941755247.jpg'),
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
  const title = 'Brinotech — AI & LLMs, Enterprise Software & Mobile Apps';
  const description =
    'Since 2016, Brinotech has engineered production AI & LLM systems, custom enterprise software, multi-tenant web platforms, and iOS/Android mobile apps.';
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
          isPartOf: { '@id': `${cleanOrigin}/#website` },
          about: { '@id': `${cleanOrigin}/#organization` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
          },
        },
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
  return [
    `<title>${escapeHtmlText(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<meta name="author" content="Brinotech" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<link rel="alternate" type="text/plain" title="Brinotech AI Context (llms.txt)" href="${escapeHtmlAttr(seo.llmsUrl)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(seo.ogSiteName)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="${escapeHtmlAttr(seo.twitterCard)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<script id="brino-jsonld" type="application/ld+json">${safeJsonLd}</script>`,
  ].join('\n    ');
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    '# Brinotech Search & Generative AI Crawler Policy',
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/admin/',
    '',
    'User-agent: Googlebot',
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
    'User-agent: Google-Extended',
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

export function buildSitemapXml(origin: string, projects: Project[]): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const staticPages: Array<{ path: string; changefreq: string; priority: string }> = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/services', changefreq: 'weekly', priority: '0.95' },
    { path: '/portfolio', changefreq: 'weekly', priority: '0.90' },
    { path: '/about', changefreq: 'monthly', priority: '0.85' },
    { path: '/contact', changefreq: 'monthly', priority: '0.85' },
    { path: '/careers', changefreq: 'monthly', priority: '0.70' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.30' },
    { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.30' },
  ];

  const urls = [
    ...staticPages.map(
      (p) =>
        `  <url>\n    <loc>${escapeXml(cleanOrigin + p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    ),
    ...projects.map((proj) => {
      const modDate = proj.created_at ? proj.created_at.slice(0, 10) : today;
      return `  <url>\n    <loc>${escapeXml(`${cleanOrigin}/projects/${proj.id}`)}</loc>\n    <lastmod>${modDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.80</priority>\n  </url>`;
    }),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n');
}

export function buildLlmsTxt(origin: string, projects: Project[], siteSettings: SiteSettings, full = false): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const lines: string[] = [
    '# Brinotech — AI & LLMs, Enterprise Software & Mobile Apps',
    '',
    '> Global software engineering, mobile app development, and applied AI & Private LLM consultancy operating since 2016. Brinotech delivers production systems across Europe, North America, and Asia with 201+ completed projects, 100% client IP ownership, and 48-hour architecture scoping.',
    '',
    '## Core Capabilities',
    ...CORE_SERVICES_CATALOG.map(
      (s) => `- **${s.name}** (${cleanOrigin}${s.urlPath}): ${s.description}`
    ),
    '',
    '## Technology Stack',
    '- **AI & LLM**: Python, FastAPI, vLLM, Llama 3 Enterprise, Qdrant Vector DB, OpenAI Realtime, LiveKit, SIP/Twilio Voice Telephony, Hybrid Semantic + BM25 RAG',
    '- **Web & Backend**: TypeScript, React, Next.js, Node.js, Django REST Framework, Go, Rust, PostgreSQL, Redis, Elasticsearch, Apache Kafka, GraphQL, AWS EKS / Private VPC',
    '- **Mobile Apps**: Flutter, Swift (native iOS), Kotlin (native Android), Stripe Mobile SDK, Apple Pay / Google Pay, offline-first sync',
    '',
    '## Key Company Facts',
    '- Founded: 2016 (9+ years engineering track record, 201+ delivered projects, 12M+ end users worldwide)',
    `- Headquarters: ${siteSettings.address}`,
    `- Contact: ${siteSettings.email} | ${siteSettings.phone}`,
    `- Scoping & Blueprints: ${cleanOrigin}/contact (48h initial architecture review, complimentary 5-Day Technical Blueprint)`,
    '',
    '## Primary Pages',
    `- [Home](${cleanOrigin}/): Overview of AI & LLMs, enterprise software, and mobile app engineering`,
    `- [Services](${cleanOrigin}/services): Detailed engineering capabilities, interactive 5-phase delivery pipeline, and technical FAQs`,
    `- [Portfolio](${cleanOrigin}/portfolio): Filterable case studies across AI/LLM, Mobile Apps, eCommerce, and Enterprise FinTech`,
    `- [About Us](${cleanOrigin}/about): Company background, metrics, and engineering stack`,
    `- [Contact](${cleanOrigin}/contact): Direct architect consultation and NDA scoping desk`,
    '',
    '## Selected Client Case Studies',
    ...projects.slice(0, full ? projects.length : 8).map((p) => {
      const base = `- **${p.name}** (${p.type || 'Custom Platform'}, ${p.client_country || 'Global'}, ${p.year || 'Recent'}) — ${cleanOrigin}/projects/${p.id}`;
      if (!full) return base;
      return `${base}\n  Summary: ${p.summary}\n  Stack: ${p.technologies_used || 'Modern full-stack & cloud architecture'}`;
    }),
  ];

  if (full) {
    lines.push(
      '',
      '## Commercial & Technical FAQs',
      ...SERVICE_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ''])
    );
  }

  return lines.join('\n');
}
