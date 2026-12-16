'use client';

import Image from 'next/image';
import { Code2, ExternalLink } from 'lucide-react';
import type { ProjectEntry } from '@/types/portfolio';
import { cn } from '@/lib/utils';
import { Circle } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectEntry;
  onSelectProject: (project: ProjectEntry) => void;
}

export default function ProjectCard({
  project,
  onSelectProject,
}: ProjectCardProps) {
  const isWide = Boolean(project.featuredWide);

  const renderTechTags = () => (
    <div className="flex flex-wrap gap-1.5">
      {project.technologies.map((tech) => (
        <span
          key={tech.label}
          className={cn(
            'px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/50 font-mono text-[12px] leading-[16px] font-medium',
            tech.accent === 'secondary' ? 'text-secondary' : 'text-primary'
          )}
        >
          {tech.label}
        </span>
      ))}
    </div>
  );

  const renderFooter = (withMarginTopAuto: boolean) => (
    <footer
      className={cn(
        'px-6 pb-6 pt-3 flex items-center gap-6 border-t border-outline-variant/30',
        withMarginTopAuto && 'mt-auto'
      )}
    >
      <span>{project.type} Project</span>

      {project.type === 'Personnal' &&
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] font-semibold text-primary hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <ExternalLink className="w-[17px] h-[17px]" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      }

      {/* {(project.type === 'Personnal' && project.id!=='looky-tap') &&
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <Code2 className="w-[17px] h-[17px]" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      } */}
    </footer>
  );

  if (isWide) {
    return (
      <article className="h-full md:col-span-2 rounded-lg bg-surface-container-low border border-outline-variant/50 overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-primary/60 hover:-translate-y-1 transition-all duration-200 ease-out">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Inspect ${project.title} preview`}
          className="lg:col-span-5 relative aspect-video lg:aspect-auto w-full h-full min-h-[240px] overflow-hidden bg-surface-container border-b lg:border-b-0 lg:border-r border-outline-variant/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary group"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="p-6 flex flex-col gap-4">
            <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-on-surface">
              {project.title}
            </h3>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
              {project.description}
            </p>
            {renderTechTags()}
          </div>
          {renderFooter(false)}
        </div>
      </article>
    );
  }

  return (
    <article className="h-full rounded-lg bg-surface-container-low border border-outline-variant/50 overflow-hidden flex flex-col justify-between hover:border-primary/60 hover:-translate-y-1 transition-all duration-200 ease-out">
      <div className="flex flex-col">
        <button
          type="button"
          aria-label={`Inspect ${project.title} preview`}
          className="relative aspect-video w-full overflow-hidden bg-surface-container border-b border-outline-variant/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary group"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            onClick={() => onSelectProject(project)}
            sizes="(max-width: 768px) 100vw, 560px"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        <div className="p-6 flex flex-col gap-4">
          <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-on-surface">
            {project.title}
          </h3>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            {project.description}
          </p>
          {renderTechTags()}

          {project.status === 'pending' &&
            <h1 className='text-white text-[12px] font-semibold flex items-center gap-2'>
              <Circle
                size={9}
                className="fill-green-500 text-green-500"
              />
              Actively in Development
            </h1>}
        </div>
      </div>

      {renderFooter(true)}
    </article>
  );
}
