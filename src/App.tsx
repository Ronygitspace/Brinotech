import React, { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { SiteProvider, useSite } from './context/SiteContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScopeEstimateModal } from './components/ScopeEstimateModal';
import { FloatingEstimateControls } from './components/FloatingEstimateControls';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { AdminPage } from './pages/AdminPage';

function AppRoutes() {
  const { currentPath, estimateOpen } = useSite();

  // Dynamic document title per route
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Brinotech — Software, Web, Mobile & AI Engineering',
      '/services': 'Services | Brinotech',
      '/portfolio': 'Portfolio | Brinotech',
      '/about': 'About Us | Brinotech',
      '/careers': 'Careers | Brinotech',
      '/contact': 'Contact Us | Brinotech',
      '/admin': 'Admin Portal | Brinotech',
      '/privacy': 'Privacy Policy | Brinotech',
      '/terms-and-conditions': 'Terms & Conditions | Brinotech',
    };
    if (titles[currentPath]) {
      document.title = titles[currentPath];
    } else if (currentPath.startsWith('/projects/')) {
      document.title = 'Case Study | Brinotech';
    }
  }, [currentPath]);

  const lenisRef = React.useRef<Lenis | null>(null);

  // Smooth inertial scrolling via Lenis (disabled automatically when reduced-motion or modal open)
  useEffect(() => {
    if (estimateOpen) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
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
    content = <AdminPage />;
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
      <FloatingEstimateControls />
      <ScopeEstimateModal />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <AppRoutes />
      </SiteProvider>
    </MotionConfig>
  );
}
