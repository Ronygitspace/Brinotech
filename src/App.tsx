import React, { Suspense, lazy, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { SiteProvider, useSite } from './context/SiteContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScopeEstimateModal } from './components/ScopeEstimateModal';
import { FloatingEstimateControls } from './components/FloatingEstimateControls';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { LocationLandingPage } from './pages/LocationLandingPage';
import { getRouteSeo } from './seo/seoConfig';
import { applyClientSeo } from './seo/applyClientSeo';

const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function AppRoutes() {
  const { currentPath, estimateOpen, projects, siteSettings, banners } = useSite();

  // Dynamic per-route SEO, OpenGraph, canonical & Schema.org JSON-LD sync
  useEffect(() => {
    const seo = getRouteSeo({
      pathname: currentPath,
      origin: window.location.origin,
      projects,
      siteSettings,
      banners,
    });
    applyClientSeo(seo);
  }, [currentPath, projects, siteSettings, banners]);

  // Privacy-friendly pageview & click analytics (skips /admin)
  useEffect(() => {
    const cleanPath = (currentPath || '/').split('?')[0].split('#')[0] || '/';
    if (cleanPath.startsWith('/admin')) return;
    const payload = JSON.stringify({ type: 'pageview', path: cleanPath, label: cleanPath });
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/track/event', blob);
      } else {
        void fetch('/api/track/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        });
      }
    } catch {
      // ignore tracking errors
    }
  }, [currentPath]);

  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      const curr = (window.location.pathname || '/').split('?')[0];
      if (curr.startsWith('/admin')) return;
      const target = (ev.target as HTMLElement | null)?.closest?.('a, button');
      if (!target) return;
      if (target.getAttribute('aria-hidden') === 'true' || target.getAttribute('data-no-track') === 'true') return;
      const textLabel = (
        target.getAttribute('data-track') ||
        target.getAttribute('aria-label') ||
        target.textContent ||
        ''
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);
      const href = target instanceof HTMLAnchorElement ? target.getAttribute('href') || '' : '';
      const label = textLabel || href;
      if (!label) return;
      const payload = JSON.stringify({ type: 'click', path: curr, label });
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon('/api/track/event', new Blob([payload], { type: 'application/json' }));
        } else {
          void fetch('/api/track/event', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true,
          });
        }
      } catch {
        // ignore tracking errors
      }
    };
    document.addEventListener('click', onClick, { capture: true, passive: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  const lenisRef = React.useRef<Lenis | null>(null);

  // Smooth inertial scrolling via Lenis (disabled automatically when reduced-motion or modal open)
  useEffect(() => {
    if (estimateOpen) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let lenis: Lenis | null = null;
    let rafId = 0;
    try {
      lenis = new Lenis({
        duration: 0.95,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    } catch {
      lenis = null;
    }
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis?.destroy();
    };
  }, [estimateOpen]);

  // Immediate 0ms scroll reset on route change
  useEffect(() => {
    if (!window.location.hash && lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [currentPath]);

  let content: React.ReactNode;
  if (currentPath === '/' || currentPath === '/index.html') {
    content = <HomePage />;
  } else if (currentPath === '/services') {
    content = <ServicesPage />;
  } else if (currentPath.startsWith('/services/')) {
    const slug = currentPath.split('/')[2] || '';
    content = <ServiceLandingPage slug={slug} />;
  } else if (currentPath.startsWith('/locations/')) {
    const slug = currentPath.split('/')[2] || '';
    content = <LocationLandingPage slug={slug} />;
  } else if (currentPath === '/portfolio') {
    content = <PortfolioPage />;
  } else if (currentPath.startsWith('/projects/')) {
    const idNum = Number(currentPath.split('/')[2]);
    content = <ProjectDetailPage projectId={Number.isFinite(idNum) ? idNum : 0} />;
  } else if (currentPath === '/about') {
    content = <AboutPage />;
  } else if (currentPath === '/careers') {
    content = <CareersPage />;
  } else if (currentPath === '/contact') {
    content = <ContactPage />;
  } else if (currentPath === '/privacy') {
    content = <PrivacyPage />;
  } else if (currentPath === '/terms-and-conditions') {
    content = <TermsPage />;
  } else if (currentPath === '/admin') {
    content = (
      <Suspense fallback={<div className="min-h-[65vh] bg-white" />}>
        <AdminPage />
      </Suspense>
    );
  } else {
    content = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <div key={currentPath}>{content}</div>
      </main>
      <Footer />
      <OfflineIndicator />
      <FloatingEstimateControls />
      <ScopeEstimateModal />
    </div>
  );
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="text-2xl font-extrabold tracking-tight">Brinotech</h1>
            <p className="text-sm text-slate-300">
              Something interrupted page loading. Tap below to reload the latest version.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#fbac3b] text-[#0f172a] font-bold text-sm cursor-pointer"
            >
              Reload Brinotech
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        <SiteProvider>
          <AppRoutes />
        </SiteProvider>
      </MotionConfig>
    </AppErrorBoundary>
  );
}
