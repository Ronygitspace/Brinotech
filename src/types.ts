export type BannerPageKey = 'home' | 'about' | 'services' | 'portfolio' | 'contact' | 'careers' | 'legal';

export type BannersMap = Record<BannerPageKey, string>;

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  hours: string;
  facebookUrl: string;
  linkedinUrl: string;
}

export interface Project {
  id: number;
  name: string;
  type: string | null;
  client_country?: string | null;
  summary: string;
  project_thumbnail: string | null;
  year: number | null;
  technologies_used: string | null;
  project_features: string | null;
  project_screenshot_1: string | null;
  project_screenshot_2: string | null;
  project_screenshot_3: string | null;
  project_screenshot_4: string | null;
  project_screenshot_5: string | null;
  project_screenshot_6: string | null;
  project_screenshot_7: string | null;
  project_screenshot_8: string | null;
  project_screenshot_9: string | null;
  project_reviewer_name: string | null;
  project_reviewer_occupation: string | null;
  project_reviewer_testimonial: string | null;
  created_at: string;
}

export interface Inquiry {
  id: number;
  topic: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export interface BootstrapData {
  projects: Project[];
  banners: BannersMap;
  siteSettings: SiteSettings;
}

export function resolveMediaUrl(raw?: string | null, fallback = '/static/images/portfolio/1.jpg'): string {
  const val = (raw || '').trim();
  if (!val) return fallback;
  if (/^(https?:\/\/|\/)/i.test(val)) return val;
  return `/media/${val}`;
}

export function normalizePathname(pathStr: string): string {
  if (!pathStr) return '/';
  if (pathStr === '/') return '/';
  return pathStr.replace(/\/+$/, '') || '/';
}

export function buildWhatsAppUrl(
  phone?: string | null,
  message = 'Hi Brinotech, I would like to discuss a software, mobile app, or AI project.'
): string {
  const digits = String(phone || '+880 1787-706302').replace(/[^\d]/g, '') || '8801787706302';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

