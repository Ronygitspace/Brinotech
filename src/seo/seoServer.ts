import { normalizePathname, type BannersMap, type Project, type SiteSettings } from '../types';
import {
  DELIVERY_PHASES,
  LOCATION_LANDING_PAGES,
  SERVICE_LANDING_PAGES,
  getLocationLandingBySlug,
  getServiceLandingBySlug,
} from './landingPagesData';
import {
  AI_ARCHITECTURE_FAQS,
  AI_ARCHITECTURE_STEPS,
  CONTACT_FAQS,
  CORE_SERVICES_CATALOG,
  DEDICATED_TEAMS_CATALOG,
  HOME_CAPABILITY_ORDER,
  SERVICE_FAQS,
  absUrl,
  escapeHtmlAttr,
  escapeHtmlText,
  getHreflangEntries,
  truncateText,
  type CoreServiceEntry,
  type SeoPayload,
} from './seoConfig';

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
  const isHome = path === '/' || path === '/index.html';

  const headerNavItems: Array<{ label: string; href: string; active: boolean }> = [
    { label: 'Home', href: '/', active: isHome },
    { label: 'Services', href: '/services', active: path === '/services' || path.startsWith('/services/') },
    { label: 'Portfolio', href: '/portfolio', active: path === '/portfolio' || path.startsWith('/projects/') },
    { label: 'About', href: '/about', active: path === '/about' || path === '/careers' },
    {
      label: 'Contact',
      href: '/contact',
      active: path === '/contact' || path === '/privacy' || path === '/terms-and-conditions',
    },
  ];
  const navHtml = headerNavItems
    .map(
      (n) =>
        `<a href="${escapeHtmlAttr(n.href)}"${n.active ? ' class="brino-ssr-nav-active"' : ''}>${escapeHtmlText(n.label)}</a>`
    )
    .join('');

  const solidHeader = path === '/admin' || path.startsWith('/projects/');
  const headerHtml = `<header class="brino-ssr-header${solidHeader ? ' brino-ssr-header-solid' : ''}"><div class="brino-ssr-header-inner"><a href="/" aria-label="Brinotech Home"><img src="/static/images/logo.png" alt="Brinotech" class="brino-ssr-logo" /></a><nav class="brino-ssr-nav" aria-label="Primary navigation">${navHtml}</nav><div class="brino-ssr-header-actions"><a href="/contact" class="brino-ssr-cta-sm">Get an Estimate <span aria-hidden="true">&rarr;</span></a><span class="brino-ssr-burger" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg></span></div></div></header>`;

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

  if (path.startsWith('/admin')) {
    return `<div class="brino-ssr">${headerHtml}<section class="brino-ssr-banner"><div class="brino-ssr-banner-scrim" aria-hidden="true"></div><div class="brino-ssr-banner-inner"><span class="brino-ssr-banner-kicker">Content &amp; Operations Management</span><h1>Brinotech Admin Portal</h1><nav class="brino-ssr-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="brino-ssr-sep">&rsaquo;</span><span>Admin Portal</span></nav></div></section></div>`;
  }

  const footerServices = SERVICE_LANDING_PAGES.map(
    (s) => `<li><a href="${escapeHtmlAttr(s.path)}">${escapeHtmlText(s.name)}</a></li>`
  ).join('');
  const footerLocations = LOCATION_LANDING_PAGES.map(
    (l) => `<li><a href="${escapeHtmlAttr(l.path)}">${escapeHtmlText(l.regionLabel)}</a></li>`
  ).join('');

  if (isHome) {
    const heroImgHtml = heroImgSrc
      ? `<img src="${escapeHtmlAttr(heroImgSrc)}" alt="" class="brino-ssr-hero-img" fetchpriority="high" decoding="sync" aria-hidden="true" /><div class="brino-ssr-hero-scrim" aria-hidden="true"></div>`
      : `<div class="brino-ssr-hero-scrim" aria-hidden="true"></div>`;

    const homeDetailsHtml = [
      `<h2>Engineering Capabilities</h2><ul>${HOME_CAPABILITY_ORDER.map((anchor) => CORE_SERVICES_CATALOG.find((s) => s.anchor === anchor)).filter((s): s is CoreServiceEntry => Boolean(s)).map((s) => `<li><a href="${escapeHtmlAttr(s.urlPath)}"><strong>${escapeHtmlText(s.name)}</strong></a>: ${escapeHtmlText(s.aeoAnswer)}</li>`).join('')}</ul>`,
      `<h2>Applied AI Automation Workflow</h2><p>Automate any task across your CRM, email, spreadsheets, ERP, and internal apps—with smart AI routing, human approvals, and full audit trails.</p>`,
      `<h2>Selected Case Studies</h2><ul>${projects.slice(0, 8).map((p) => `<li><a href="/projects/${p.id}">${escapeHtmlText(p.name)}</a> — ${escapeHtmlText(p.type || 'Custom Platform')}</li>`).join('')}</ul>`,
      `<h2>Frequently Asked Questions</h2>${SERVICE_FAQS.slice(0, 6).map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');

    return `<div class="brino-ssr">${headerHtml}<main><section class="brino-ssr-home-hero">${heroImgHtml}<div class="brino-ssr-home-hero-inner"><div class="brino-ssr-home-hero-copy"><span class="brino-ssr-home-kicker">AI &amp; LLMs &middot; Enterprise Software &middot; Mobile Apps</span><h1>Platforms &mdash; Engineered Across AI &amp; LLMs, <span class="brino-ssr-accent">Enterprise Software, and Mobile Apps.</span></h1><p class="brino-ssr-home-lead" data-speakable="true">Since 2016, Brinotech has partnered with businesses across Europe, North America, and Asia to deliver dependable AI &amp; LLM platforms, enterprise software, and mobile applications.</p><div class="brino-ssr-home-ctas"><a href="/contact" class="brino-ssr-btn-primary">Start a Project <span aria-hidden="true">&rarr;</span></a><a href="/portfolio" class="brino-ssr-btn-outline">Our Client Work</a></div></div></div></section><div class="brino-ssr-white-lead" aria-hidden="true"></div><div class="brino-ssr-body">${homeDetailsHtml}</div></main><footer class="brino-ssr-footer"><div class="brino-ssr-footer-inner"><h2>Services</h2><ul>${footerServices}</ul><h2>Global Markets</h2><ul>${footerLocations}</ul><p>${escapeHtmlText(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')} &middot; ${escapeHtmlText(siteSettings.email || 'info@brinotech.net')}</p></div></footer></div>`;
  }

  let heroKicker = 'Brinotech';
  let heroTitle = 'Enterprise Software & AI';
  let heroSubtitle = '';
  let breadcrumbLabel = 'Page';
  let detailsHtml = '';

  if (path.startsWith('/services/')) {
    const srv = getServiceLandingBySlug(path.split('/')[2] || '');
    if (srv) {
      heroKicker = srv.kicker;
      heroTitle = srv.heroHeadline;
      heroSubtitle = srv.heroSubtitle;
      breadcrumbLabel = srv.shortName;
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
      heroSubtitle = loc.heroSubtitle;
      breadcrumbLabel = loc.shortLabel;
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
      heroKicker = 'Client Case Study';
      heroTitle = proj.name;
      breadcrumbLabel = proj.name;
      detailsHtml = [
        proj.summary ? `<p>${escapeHtmlText(proj.summary)}</p>` : '',
        proj.technologies_used ? `<p>Technologies: ${escapeHtmlText(proj.technologies_used)}</p>` : '',
        `<p><a href="/portfolio">Back to Portfolio</a> · <a href="/contact">Request Similar Scope</a></p>`,
      ].join('');
    }
  } else if (path === '/services') {
    heroKicker = 'Our Services';
    heroTitle = 'What We Do';
    heroSubtitle = 'End-to-end engineering services to help your organization launch, automate, and scale.';
    breadcrumbLabel = 'Our Services';
    detailsHtml = [
      `<h2>Core Engineering Services</h2><ul>${SERVICE_LANDING_PAGES.map((s) => `<li><a href="${escapeHtmlAttr(s.path)}"><strong>${escapeHtmlText(s.name)}</strong></a> — ${escapeHtmlText(s.aeoDirectAnswer)}</li>`).join('')}</ul>`,
      `<section id="services-ai-architecture"><h2>How We Build AI Systems &amp; Fine-Tune Existing Models</h2><p data-speakable="true">Brinotech engineers production AI systems and fine-tunes existing open-weight LLMs (Llama 3, Qwen 2.5, Mistral) using LoRA/QLoRA inside isolated AWS, GCP, or Azure Private VPCs—with automated golden-set trials, zero-egress RAG citations, and strict Zod/Pydantic tool validation. Typical investment: $45,000–$350,000+ USD with mutual NDA and 100% client IP ownership.</p><ol>${AI_ARCHITECTURE_STEPS.map((st) => `<li><strong>${escapeHtmlText(st.name)}</strong>: ${escapeHtmlText(st.text)}</li>`).join('')}</ol>${AI_ARCHITECTURE_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}</section>`,
      `<h2>5-Phase Delivery Process</h2><ol>${DELIVERY_PHASES.map((ph) => `<li><strong>${escapeHtmlText(ph.name)}</strong>: ${escapeHtmlText(ph.text)}</li>`).join('')}</ol>`,
      `<h2>Frequently Asked Questions</h2>${SERVICE_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');
  } else if (path === '/portfolio') {
    heroKicker = 'Portfolio';
    heroTitle = 'Delivered Client Work';
    heroSubtitle = 'Explore custom web platforms, mobile commerce applications, financial systems, and AI tools delivered by Brinotech.';
    breadcrumbLabel = 'Portfolio';
    detailsHtml = `<h2>Delivered Client Case Studies</h2><ul>${projects.slice(0, 24).map((p) => `<li><a href="/projects/${p.id}"><strong>${escapeHtmlText(p.name)}</strong></a> (${escapeHtmlText(p.type || 'Platform')}, ${escapeHtmlText(p.client_country || 'Global')}) — ${escapeHtmlText(truncateText(p.summary || '', 150))}</li>`).join('')}</ul>`;
  } else if (path === '/about') {
    heroKicker = 'About Us';
    heroTitle = 'Our Company';
    heroSubtitle = 'Engineering dependable custom software, web platforms, and applied AI systems since 2016.';
    breadcrumbLabel = 'About Us';
    detailsHtml = `<h2>Engineering Mission</h2><p>Since 2016, Brinotech has delivered 201+ production systems serving 12M+ end users worldwide across Dhaka, USA, UK, Canada, Australia, Dubai/UAE, Europe, and India—with 100% client IP ownership and mutual NDA protection.</p>`;
  } else if (path === '/contact') {
    heroKicker = 'Contact Us';
    heroTitle = 'Get in Touch';
    heroSubtitle = 'Discuss your architecture, engineering staffing, or fixed-scope build directly with our team.';
    breadcrumbLabel = 'Contact Us';
    detailsHtml = [
      `<p>Email: ${escapeHtmlText(siteSettings.email || 'info@brinotech.net')} · Phone: ${escapeHtmlText(siteSettings.phone || '+880 1787-706302')} · HQ: ${escapeHtmlText(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')}</p>`,
      `<h2>Scoping FAQs</h2>${CONTACT_FAQS.map((f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`).join('')}`,
    ].join('');
  } else if (path === '/careers') {
    heroKicker = 'Careers';
    heroTitle = 'Build With Our Engineering Team';
    heroSubtitle = 'Join senior engineers and designers shipping reliable software, mobile apps, and production AI.';
    breadcrumbLabel = 'Careers';
    detailsHtml = `<ul><li>Web Engineering (TypeScript / React / Node.js)</li><li>Mobile Engineering (Flutter / Swift / Kotlin)</li><li>Applied AI, Automation Workflows &amp; Private LLM (Python / FastAPI / RAG)</li><li>UI/UX Product Design</li><li>QA Automation &amp; DevOps</li></ul>`;
  } else if (path === '/privacy') {
    heroKicker = 'Legal';
    heroTitle = 'Privacy Policy';
    breadcrumbLabel = 'Privacy Policy';
  } else if (path === '/terms-and-conditions') {
    heroKicker = 'Legal';
    heroTitle = 'Terms & Conditions';
    breadcrumbLabel = 'Terms and Conditions';
  }

  const bannerImgHtml = heroImgSrc
    ? `<img src="${escapeHtmlAttr(heroImgSrc)}" alt="" class="brino-ssr-hero-img" fetchpriority="high" decoding="sync" aria-hidden="true" /><div class="brino-ssr-banner-scrim" aria-hidden="true"></div>`
    : `<div class="brino-ssr-banner-scrim" aria-hidden="true"></div>`;

  return `<div class="brino-ssr">${headerHtml}<main><section class="brino-ssr-banner">${bannerImgHtml}<div class="brino-ssr-banner-inner"><span class="brino-ssr-banner-kicker">${escapeHtmlText(heroKicker)}</span><h1>${escapeHtmlText(heroTitle)}</h1>${heroSubtitle ? `<p class="brino-ssr-banner-sub">${escapeHtmlText(heroSubtitle)}</p>` : ''}<nav class="brino-ssr-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="brino-ssr-sep">&rsaquo;</span><span>${escapeHtmlText(breadcrumbLabel)}</span></nav></div></section><div class="brino-ssr-white-lead" aria-hidden="true"></div>${detailsHtml ? `<div class="brino-ssr-body">${detailsHtml}</div>` : ''}</main><footer class="brino-ssr-footer"><div class="brino-ssr-footer-inner"><h2>Services</h2><ul>${footerServices}</ul><h2>Global Markets</h2><ul>${footerLocations}</ul><p>${escapeHtmlText(siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh')} &middot; ${escapeHtmlText(siteSettings.email || 'info@brinotech.net')}</p></div></footer></div>`;
}
