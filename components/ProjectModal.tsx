'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, Code2, X } from 'lucide-react';
import type { ProjectEntry } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onRequestDemo: (projectTitle: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onRequestDemo,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-dim/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-surface-container-low border border-outline-variant/60 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-outline-variant/40 bg-surface-container">
          <h3
            id="project-modal-title"
            className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface"
          >
            {project.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/50 hover:border-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-surface-container border-b border-outline-variant/40">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h4 className="font-mono text-[12px] leading-[16px] uppercase tracking-widest text-primary">
              Overview
            </h4>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-mono text-[12px] leading-[16px] uppercase tracking-widest text-primary">
              Architecture & Delivery
            </h4>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
              {project.architectureSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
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

          {project.type === 'Personnal' &&
            <div className="pt-2 flex flex-wrap items-center gap-4 border-t border-outline-variant/30">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary-container text-on-primary-container font-label text-[14px] leading-[20px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Live Demo</span>
                <ArrowRight className="w-[17px] h-[17px]" aria-hidden="true" />
              </a>

              {/* <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-container-high text-on-surface border border-outline-variant font-label text-[14px] leading-[20px] font-semibold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Code2 className="w-[17px] h-[17px]" aria-hidden="true" />
                <span>View on GitHub</span>
              </a> */}
            </div>
          }
        </div>
      </div>
    </div>
  );
}
