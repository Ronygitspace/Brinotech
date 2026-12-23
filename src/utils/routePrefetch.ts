// Public marketing pages are eagerly bundled in App.tsx for instant 0ms navigation.
// Only the internal Admin portal stays lazy-loaded.
export const loadAdminPage = () =>
  import('../pages/AdminPage').then((m) => ({ default: m.AdminPage }));

const prefetchedImages = new Set<string>();

export function prefetchImage(src?: string) {
  if (!src || typeof window === 'undefined' || prefetchedImages.has(src)) return;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') return;
  prefetchedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

const ROUTE_BANNER_MAP: Record<string, string> = {
  '/': '/src/assets/images/banner_home_hero_1796941753927.jpg',
  '/services': '/src/assets/images/banner_services_tech_1796941754858.jpg',
  '/portfolio': '/src/assets/images/banner_portfolio_work_1796941753889.jpg',
  '/about': '/src/assets/images/banner_about_studio_1796941754871.jpg',
  '/contact': '/src/assets/images/banner_contact_office_1796941755247.jpg',
  '/careers': '/src/assets/images/banner_careers_team_1796941755927.jpg',
  '/services/custom-software': '/src/assets/images/srv_custom_software_arch_1797974655747.jpg',
  '/services/web-engineering': '/src/assets/images/srv_web_saas_workspace_1797974658640.jpg',
  '/services/mobile-apps': '/src/assets/images/srv_mobile_apps_showcase_1797974657655.jpg',
  '/services/ai-automation-workflows': '/src/assets/images/srv_ai_automation_ops_1797974657455.jpg',
  '/services/ai-voice-agents': '/src/assets/images/srv_ai_voice_studio_1797974657456.jpg',
  '/services/private-llm-rag': '/src/assets/images/srv_private_llm_datacenter_1797974656239.jpg',
};

export function prefetchRoute(rawPath?: string) {
  if (!rawPath) return;
  const clean = rawPath.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
  const banner = ROUTE_BANNER_MAP[clean];
  if (banner) prefetchImage(banner);
}

