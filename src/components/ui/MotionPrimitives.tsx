import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#fbac3b] via-[#f59e0b] to-[#fbac3b] origin-left z-[100] pointer-events-none"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({ children, className = '', y = 6 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.16,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const duration = 500;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
  fetchPriority = 'auto',
  decoding = 'async',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'sync' | 'async' | 'auto';
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-[#fbac3b] font-[var(--font-display)] font-bold text-center p-6 ${className}`}
      >
        <span>{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface PageBannerProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
  bannerUrl: string;
}

export function PageBanner({ kicker, title, subtitle, breadcrumbLabel, bannerUrl }: PageBannerProps) {
  const { navigate } = useSite();
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#0b1120] pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-16 text-center text-white"
    >
      <motion.img
        src={bannerUrl}
        alt=""
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        style={{ y: bgY }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/84 via-[#0b1120]/76 to-[#0b1120]/90"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        {kicker && (
          <span className="inline-block text-xs font-bold tracking-[0.12em] uppercase text-[#fbac3b] mb-2">
            {kicker}
          </span>
        )}
        <h1 className="text-[28px] sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.15] mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-5">
            {subtitle}
          </p>
        )}
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-sm text-slate-300"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="text-white hover:text-[#fbac3b] transition-colors font-medium"
          >
            Home
          </a>
          <ChevronRight className="w-4 h-4 text-[#fbac3b]" aria-hidden="true" />
          <span className="text-slate-300">{breadcrumbLabel}</span>
        </nav>
      </div>
    </section>
  );
}
