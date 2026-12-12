import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BannersMap, BootstrapData, Project, SiteSettings } from '../types';
import { normalizePathname } from '../types';

declare global {
  interface Window {
    __BRINO_BOOTSTRAP__?: BootstrapData;
  }
}

const FALLBACK_SETTINGS: SiteSettings = {
  phone: '+880 1787-706302',
  email: 'info@brinotech.net',
  address: 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh',
  hours: 'Mon–Fri · 48h Scoping SLA for All New Inquiries',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61550863757847',
  linkedinUrl: 'https://www.linkedin.com/company/brino-tech/',
};

const FALLBACK_BANNERS: BannersMap = {
  home: '/src/assets/images/banner_home_hero_1796941753927.jpg',
  about: '/src/assets/images/banner_about_studio_1796941754871.jpg',
  services: '/src/assets/images/banner_services_tech_1796941754858.jpg',
  portfolio: '/src/assets/images/banner_portfolio_work_1796941753889.jpg',
  contact: '/src/assets/images/banner_contact_office_1796941755247.jpg',
  careers: '/src/assets/images/banner_careers_team_1796941755927.jpg',
  legal: '/src/assets/images/banner_contact_office_1796941755247.jpg',
};

interface SiteContextValue {
  projects: Project[];
  banners: BannersMap;
  siteSettings: SiteSettings;
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setBanners: React.Dispatch<React.SetStateAction<BannersMap>>;
  setSiteSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  refreshBootstrap: () => Promise<void>;
  currentPath: string;
  currentHash: string;
  navigate: (to: string) => void;
  estimateOpen: boolean;
  estimatePreset: string;
  openEstimateModal: (presetTrack?: string) => void;
  closeEstimateModal: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const initial = typeof window !== 'undefined' ? window.__BRINO_BOOTSTRAP__ : undefined;

  const [projects, setProjects] = useState<Project[]>(initial?.projects || []);
  const [banners, setBanners] = useState<BannersMap>(initial?.banners || FALLBACK_BANNERS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initial?.siteSettings || FALLBACK_SETTINGS);

  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [currentHash, setCurrentHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [estimateOpen, setEstimateOpen] = useState(false);
  const [estimatePreset, setEstimatePreset] = useState('Web Engineering');

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap', { credentials: 'same-origin' });
      if (!res.ok) return;
      const data = (await res.json()) as BootstrapData;
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (data.banners) setBanners(data.banners);
      if (data.siteSettings) setSiteSettings(data.siteSettings);
    } catch {
      // keep existing state on transient error
    }
  }, []);

  useEffect(() => {
    if (!initial) {
      refreshBootstrap();
    }
  }, [initial, refreshBootstrap]);

  // Speculatively pre-decode all page banners & featured project thumbnails for 0ms route switches
  useEffect(() => {
    const urls = new Set<string>();
    Object.values(banners).forEach((u) => {
      if (u) urls.add(u);
    });
    projects.slice(0, 12).forEach((p) => {
      if (p.project_thumbnail) {
        urls.add(/^(https?:\/\/|\/)/i.test(p.project_thumbnail) ? p.project_thumbnail : `/media/${p.project_thumbnail}`);
      }
    });
    const timer = window.setTimeout(() => {
      urls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [banners, projects]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      setCurrentHash(window.location.hash || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (!to) return;
    if (/^(https?:\/\/|mailto:|tel:)/i.test(to)) {
      window.location.href = to;
      return;
    }
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePathname(url.pathname);
    const nextHash = url.hash || '';
    const fullTarget = url.pathname + url.search + nextHash;

    if (nextPath !== currentPath || nextHash !== currentHash || url.search) {
      window.history.pushState({}, '', fullTarget);
      setCurrentPath(nextPath);
      setCurrentHash(nextHash);
    }

    if (nextHash) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(nextHash.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPath, currentHash]);

  const openEstimateModal = useCallback((presetTrack = 'Web Engineering') => {
    setEstimatePreset(presetTrack);
    setEstimateOpen(true);
  }, []);

  const closeEstimateModal = useCallback(() => {
    setEstimateOpen(false);
  }, []);

  useEffect(() => {
    if (estimateOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [estimateOpen]);

  return (
    <SiteContext.Provider
      value={{
        projects,
        banners,
        siteSettings,
        setProjects,
        setBanners,
        setSiteSettings,
        refreshBootstrap,
        currentPath,
        currentHash,
        navigate,
        estimateOpen,
        estimatePreset,
        openEstimateModal,
        closeEstimateModal,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
