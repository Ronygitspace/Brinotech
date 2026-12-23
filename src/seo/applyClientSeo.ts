import { getHreflangEntries, type SeoPayload } from './seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>): void {
  let selector = `link[rel="${rel}"]`;
  if (extra?.title) {
    selector += `[title="${extra.title}"]`;
  } else if (extra?.type) {
    selector += `[type="${extra.type}"]`;
  }
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => el?.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertHreflang(hreflang: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyClientSeo(seo: SeoPayload): void {
  if (typeof document === 'undefined') return;

  let llmsFullUrl = seo.llmsUrl.replace(/\/llms\.txt$/i, '/llms-full.txt');
  if (llmsFullUrl === seo.llmsUrl) llmsFullUrl = `${seo.llmsUrl.replace(/\/+$/, '')}-full.txt`;

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords);
  upsertMeta('name', 'robots', seo.robots);
  upsertMeta('name', 'author', 'Brinotech');
  upsertMeta('name', 'publisher', 'Brinotech');
  upsertMeta('name', 'distribution', 'global');
  upsertMeta('name', 'rating', 'general');
  upsertMeta('name', 'geo.region', 'BD-13');
  upsertMeta('name', 'geo.placename', 'Dhaka, Bangladesh');
  upsertMeta('name', 'geo.position', '23.7937;90.4066');
  upsertMeta('name', 'ICBM', '23.7937, 90.4066');

  upsertLink('canonical', seo.canonicalUrl);
  const desiredHreflangs = getHreflangEntries(seo.canonicalUrl);
  const keepSet = new Set(desiredHreflangs.map((item) => item.hreflang));
  document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((el) => {
    const lang = el.getAttribute('hreflang');
    if (!lang || !keepSet.has(lang)) el.remove();
  });
  desiredHreflangs.forEach(({ hreflang, href }) => upsertHreflang(hreflang, href));
  upsertLink('alternate', seo.llmsUrl, {
    type: 'text/plain',
    title: 'Brinotech AI Context (llms.txt)',
  });
  upsertLink('alternate', llmsFullUrl, {
    type: 'text/plain',
    title: 'Brinotech Full Technical & Procurement Dossier',
  });

  upsertMeta('property', 'og:locale', 'en_US');
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:site_name', seo.ogSiteName);
  upsertMeta('property', 'og:title', seo.ogTitle);
  upsertMeta('property', 'og:description', seo.ogDescription);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt);
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:type', 'image/jpeg');

  upsertMeta('name', 'twitter:card', seo.twitterCard);
  try {
    upsertMeta('name', 'twitter:domain', new URL(seo.canonicalUrl).hostname);
  } catch {
    // ignore invalid url
  }
  upsertMeta('name', 'twitter:url', seo.canonicalUrl);
  upsertMeta('name', 'twitter:title', seo.ogTitle);
  upsertMeta('name', 'twitter:description', seo.ogDescription);
  upsertMeta('name', 'twitter:image', seo.ogImage);
  upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

  let ldScript = document.getElementById('brino-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'brino-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(seo.jsonLd);
}
