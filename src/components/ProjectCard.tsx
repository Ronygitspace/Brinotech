import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../types';
import { resolveMediaUrl } from '../types';
import { useSite } from '../context/SiteContext';
import { SmartImage } from './ui/MotionPrimitives';

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { navigate } = useSite();
  const thumbSrc = resolveMediaUrl(project.project_thumbnail, '/static/images/portfolio/1.jpg');

  return (
    <article
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_44px_rgba(15,23,42,0.1)] hover:border-[#fbac3b]/60 transition-all duration-300 h-full flex flex-col"
    >
      <a
        href={`/projects/${project.id}/`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/projects/${project.id}/`);
        }}
        className="flex flex-col h-full text-inherit no-underline"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
          <SmartImage
            src={thumbSrc}
            alt={`${project.name}${project.client_country ? ` — ${project.client_country}` : ''}`}
            fallbackTitle={project.name}
            loading={index < 3 ? 'eager' : 'lazy'}
            fetchPriority={index < 3 ? 'high' : 'auto'}
            decoding={index < 3 ? 'sync' : 'async'}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="px-5 py-4 flex items-center justify-between gap-3 mt-auto">
          <div className="min-w-0">
            <h3 className="text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-[#d97706] transition-colors leading-snug mb-0.5">
              {project.name}
            </h3>
            {project.type && (
              <p className="text-xs text-slate-500 font-medium truncate mb-0">
                {project.type}
                {project.client_country ? ` · ${project.client_country}` : ''}
              </p>
            )}
          </div>
          <span
            className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-900 inline-flex items-center justify-center shrink-0 group-hover:bg-[#fbac3b] group-hover:border-[#fbac3b] group-hover:translate-x-1 transition-all duration-200"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </a>
    </article>
  );
}
