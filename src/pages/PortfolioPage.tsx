import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import type { Project } from '../types';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, Reveal } from '../components/ui/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';

type FilterKey = 'all' | 'commerce' | 'ai' | 'enterprise';

const FILTER_OPTIONS: Array<{ key: FilterKey; label: string; mobileLabel: string }> = [
  { key: 'all', label: 'All Projects', mobileLabel: 'All Projects' },
  { key: 'commerce', label: 'eCommerce & Mobile', mobileLabel: 'Commerce & Apps' },
  { key: 'ai', label: 'AI Agents & Private LLM', mobileLabel: 'AI & Private LLM' },
  { key: 'enterprise', label: 'Enterprise & FinTech', mobileLabel: 'Enterprise' },
];

function classifyProject(project: Project): FilterKey {
  const t = (project.type || '').toLowerCase();
  if (t.includes('ai ') || t.includes('voice') || t.includes('rag') || t.includes('llm')) {
    return 'ai';
  }
  if (
    t.includes('commerce') ||
    t.includes('ecommerce') ||
    t.includes('booking') ||
    t.includes('learning') ||
    t.includes('medical health app')
  ) {
    return 'commerce';
  }
  return 'enterprise';
}

export function PortfolioPage() {
  const { banners, projects, openEstimateModal, currentPath } = useSite();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const queryTerm = useMemo(() => {
    if (typeof window === 'undefined') return '';
    try {
      return new URLSearchParams(window.location.search).get('q')?.trim().toLowerCase() || '';
    } catch {
      return '';
    }
  }, [currentPath]);

  const filteredProjects = useMemo(() => {
    const byCategory = activeFilter === 'all' ? projects : projects.filter((p) => classifyProject(p) === activeFilter);
    if (!queryTerm) return byCategory;
    return byCategory.filter((p) => {
      const haystack = `${p.name} ${p.type || ''} ${p.client_country || ''} ${p.summary || ''} ${p.technologies_used || ''}`.toLowerCase();
      return haystack.includes(queryTerm);
    });
  }, [projects, activeFilter, queryTerm]);

  return (
    <div>
      <PageBanner
        kicker="Portfolio"
        title="Delivered Client Work"
        subtitle="Explore custom web platforms, mobile commerce applications, financial systems, and AI tools delivered by Brinotech."
        breadcrumbLabel="Portfolio"
        bannerUrl={banners.portfolio}
      />

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">Our Recent Projects</h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6 sm:mb-8">
              Explore custom web platforms, mobile commerce applications, financial systems, and AI tools delivered by Brinotech for clients worldwide.
            </p>

            {/* Shared-Layout Animated Filter Bar */}
            <div
              className="grid grid-cols-2 sm:inline-flex sm:flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200/80 w-full sm:w-auto"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(opt.key)}
                    className={`relative min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap truncate ${
                      active ? 'text-[#fbac3b]' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolio-filter-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0f172a] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 sm:hidden">{opt.mobileLabel}</span>
                    <span className="relative z-10 hidden sm:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-14 sm:py-16 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-600 mb-4">No projects match this filter yet.</p>
              <ActionButton variant="outline-dark" size="sm" onClick={() => setActiveFilter('all')}>
                Show All Projects
              </ActionButton>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {filteredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#d97706] mb-1.5">
                  Custom Project Scoping
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 mb-0">
                  Planning a similar web, mobile, or AI platform?
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => openEstimateModal('Web Engineering')}
                >
                  Estimate Your Build
                </ActionButton>
                <ActionButton variant="outline-dark" size="md" href="/services">
                  View Services
                </ActionButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
