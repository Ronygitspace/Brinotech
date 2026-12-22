// Shared lazy route loaders so Header hover/tap prefetches the exact chunk
// Vite splits for each secondary page, making navigation feel instant (0ms wait)
// while keeping the initial Google landing bundle ultra-lean.

export const loadServicesPage = () =>
  import('../pages/ServicesPage').then((m) => ({ default: m.ServicesPage }));
export const loadPortfolioPage = () =>
  import('../pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }));
export const loadProjectDetailPage = () =>
  import('../pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }));
export const loadAboutPage = () =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }));
export const loadCareersPage = () =>
  import('../pages/CareersPage').then((m) => ({ default: m.CareersPage }));
export const loadContactPage = () =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }));
export const loadPrivacyPage = () =>
  import('../pages/LegalPages').then((m) => ({ default: m.PrivacyPage }));
export const loadTermsPage = () =>
  import('../pages/LegalPages').then((m) => ({ default: m.TermsPage }));
export const loadServiceLandingPage = () =>
  import('../pages/ServiceLandingPage').then((m) => ({ default: m.ServiceLandingPage }));
export const loadLocationLandingPage = () =>
  import('../pages/LocationLandingPage').then((m) => ({ default: m.LocationLandingPage }));
export const loadAdminPage = () =>
  import('../pages/AdminPage').then((m) => ({ default: m.AdminPage }));

const prefetched = new Set<string>();

export function prefetchRoute(rawPath?: string) {
  if (!rawPath) return;
  const cleanPath = rawPath.split('#')[0].split('?')[0] || '/';
  if (prefetched.has(cleanPath)) return;
  prefetched.add(cleanPath);

  if (cleanPath === '/services') void loadServicesPage();
  else if (cleanPath.startsWith('/services/')) void loadServiceLandingPage();
  else if (cleanPath.startsWith('/locations/')) void loadLocationLandingPage();
  else if (cleanPath === '/portfolio') void loadPortfolioPage();
  else if (cleanPath.startsWith('/projects/')) void loadProjectDetailPage();
  else if (cleanPath === '/about') void loadAboutPage();
  else if (cleanPath === '/careers') void loadCareersPage();
  else if (cleanPath === '/contact') void loadContactPage();
  else if (cleanPath === '/privacy' || cleanPath === '/privacy-policy') void loadPrivacyPage();
  else if (cleanPath === '/terms-and-conditions') void loadTermsPage();
}
