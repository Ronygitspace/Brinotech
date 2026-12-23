import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { BannersMap, BootstrapData, Project, SiteSettings } from '../types';
import { normalizePathname } from '../types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

declare global {
  interface Window {
    __BRINO_BOOTSTRAP__?: BootstrapData;
  }
}

const OFFLINE_BOOTSTRAP_KEY = 'brino_offline_bootstrap_v1';
const OFFLINE_OUTBOX_KEY = 'brino_offline_outbox_v1';
const WHATSAPP_DRAFT_KEY = 'brino_wa_draft_v1';

export interface OutboxInquiryPayload {
  topic: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  queuedAt?: string;
}

export function formatWhatsAppInquiryMessage(payload: {
  topic?: string;
  subject?: string;
  name?: string;
  email?: string;
  message?: string;
}): string {
  const lines = ['Hi Brinotech, here are my project requirements:'];
  if (payload.topic?.trim()) lines.push(`Track: ${payload.topic.trim()}`);
  if (payload.subject?.trim()) lines.push(`Scope: ${payload.subject.trim()}`);
  if (payload.name?.trim()) lines.push(`Name: ${payload.name.trim()}`);
  if (payload.email?.trim()) lines.push(`Email: ${payload.email.trim()}`);
  if (payload.message?.trim()) lines.push('', payload.message.trim());
  return lines.join('\n').slice(0, 1400);
}

function readWhatsappDraft(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.sessionStorage.getItem(WHATSAPP_DRAFT_KEY) || '';
  } catch {
    return '';
  }
}

function writeWhatsappDraft(msg: string): void {
  if (typeof window === 'undefined') return;
  try {
    const clean = msg.trim().slice(0, 1400);
    if (!clean) {
      window.sessionStorage.removeItem(WHATSAPP_DRAFT_KEY);
    } else {
      window.sessionStorage.setItem(WHATSAPP_DRAFT_KEY, clean);
    }
  } catch {
    // ignore storage errors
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

function readCachedBootstrap(): BootstrapData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(OFFLINE_BOOTSTRAP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BootstrapData>;
    if (Array.isArray(parsed.projects)) {
      return {
        projects: parsed.projects,
        banners: { ...FALLBACK_BANNERS, ...(parsed.banners || {}) },
        siteSettings: { ...FALLBACK_SETTINGS, ...(parsed.siteSettings || {}) },
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedBootstrap(data: BootstrapData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OFFLINE_BOOTSTRAP_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

function readOutbox(): OutboxInquiryPayload[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(OFFLINE_OUTBOX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOutbox(items: OutboxInquiryPayload[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(OFFLINE_OUTBOX_KEY);
    } else {
      window.localStorage.setItem(OFFLINE_OUTBOX_KEY, JSON.stringify(items));
    }
  } catch {
    // ignore storage errors
  }
}

interface SubmitInquiryResult {
  queuedOffline: boolean;
  message: string;
}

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
  isOnline: boolean;
  pendingOfflineCount: number;
  syncingOffline: boolean;
  whatsappDraft: string;
  setWhatsappDraft: (msg: string) => void;
  submitInquiryWithOfflineSupport: (payload: OutboxInquiryPayload) => Promise<SubmitInquiryResult>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const initial = typeof window !== 'undefined' ? window.__BRINO_BOOTSTRAP__ : undefined;
  const cachedFallback = !initial ? readCachedBootstrap() : null;
  const isOnline = useOnlineStatus();

  const [projects, setProjects] = useState<Project[]>(initial?.projects || cachedFallback?.projects || []);
  const [banners, setBanners] = useState<BannersMap>(initial?.banners || cachedFallback?.banners || FALLBACK_BANNERS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    initial?.siteSettings || cachedFallback?.siteSettings || FALLBACK_SETTINGS
  );

  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [currentHash, setCurrentHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [estimateOpen, setEstimateOpen] = useState(false);
  const [estimatePreset, setEstimatePreset] = useState('Web Engineering');
  const [pendingOfflineCount, setPendingOfflineCount] = useState<number>(() => readOutbox().length);
  const [syncingOffline, setSyncingOffline] = useState(false);
  const [whatsappDraft, setWhatsappDraftState] = useState<string>(() => readWhatsappDraft());
  const flushingRef = useRef(false);

  const setWhatsappDraft = useCallback((msg: string) => {
    const clean = msg.trim().slice(0, 1400);
    setWhatsappDraftState(clean);
    writeWhatsappDraft(clean);
  }, []);

  // Keep offline localStorage snapshot continuously synced with latest live data
  useEffect(() => {
    if (projects.length > 0 || initial) {
      writeCachedBootstrap({ projects, banners, siteSettings });
    }
  }, [projects, banners, siteSettings, initial]);

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap', { credentials: 'same-origin' });
      if (!res.ok) return;
      const data = (await res.json()) as BootstrapData;
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (data.banners) setBanners(data.banners);
      if (data.siteSettings) setSiteSettings(data.siteSettings);
    } catch {
      // keep existing/offline state on transient error
    }
  }, []);

  useEffect(() => {
    if (!initial) {
      refreshBootstrap();
    }
  }, [initial, refreshBootstrap]);

  // Flush any offline-queued inquiries as soon as connection restores
  const flushOfflineOutbox = useCallback(async () => {
    if (flushingRef.current || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
    const queue = readOutbox();
    if (queue.length === 0) {
      setPendingOfflineCount(0);
      return;
    }

    flushingRef.current = true;
    setSyncingOffline(true);
    const remaining: OutboxInquiryPayload[] = [];

    for (let i = 0; i < queue.length; i += 1) {
      const item = queue[i];
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: item.topic,
            subject: item.subject,
            name: item.name,
            email: item.email,
            message: item.message,
          }),
        });
        if (!res.ok) {
          remaining.push(item);
        }
      } catch {
        remaining.push(...queue.slice(i));
        break;
      }
    }

    writeOutbox(remaining);
    setPendingOfflineCount(remaining.length);
    setSyncingOffline(false);
    flushingRef.current = false;
  }, []);

  useEffect(() => {
    if (isOnline) {
      flushOfflineOutbox();
    }
  }, [isOnline, flushOfflineOutbox]);

  const submitInquiryWithOfflineSupport = useCallback(
    async (payload: OutboxInquiryPayload): Promise<SubmitInquiryResult> => {
      // Automatically keep the WhatsApp button pre-filled with the latest submitted requirement list
      setWhatsappDraft(formatWhatsAppInquiryMessage(payload));

      const queueLocally = (): SubmitInquiryResult => {
        const next = [...readOutbox(), { ...payload, queuedAt: new Date().toISOString() }];
        writeOutbox(next);
        setPendingOfflineCount(next.length);
        return {
          queuedOffline: true,
          message:
            'You appear offline. Your inquiry has been saved locally and will automatically submit as soon as you reconnect.',
        };
      };

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return queueLocally();
      }

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Could not send message.');
        }
        return {
          queuedOffline: false,
          message: data.message || 'Your message was sent successfully.',
        };
      } catch (err) {
        // Queue network failures when connection drops mid-request
        if (err instanceof TypeError || (typeof navigator !== 'undefined' && !navigator.onLine)) {
          return queueLocally();
        }
        throw err;
      }
    },
    [setWhatsappDraft]
  );

  // Gently warm only primary top-nav banners after full page load so LCP and first-load assets never compete
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return;
    }

    const idleUrls = new Set<string>(
      [banners.services, banners.portfolio, banners.about, banners.contact, banners.careers].filter(Boolean)
    );

    const preloadIdle = () => {
      idleUrls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    let idleTimer: number | undefined;
    let idleHandle: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const schedule = () => {
      if (win.requestIdleCallback) {
        idleHandle = win.requestIdleCallback(preloadIdle, { timeout: 3500 });
      } else {
        idleTimer = window.setTimeout(preloadIdle, 2500);
      }
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      window.removeEventListener('load', schedule);
      if (idleTimer !== undefined) window.clearTimeout(idleTimer);
      if (idleHandle !== undefined && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleHandle);
      }
    };
  }, [banners.services, banners.portfolio, banners.about, banners.contact, banners.careers]);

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
        isOnline,
        pendingOfflineCount,
        syncingOffline,
        whatsappDraft,
        setWhatsappDraft,
        submitInquiryWithOfflineSupport,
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
